package com.crm.service;

import com.crm.exception.RateLimitExceededException;
import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.Refill;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Token-bucket based rate limiter with per-tenant isolation.
 * Each tenant gets their own bucket to prevent noisy-neighbor issues.
 */
@Slf4j
@Service
public class RateLimiterService {

    private final Map<String, Bucket> tenantBuckets = new ConcurrentHashMap<>();

    @Value("${rate-limit.requests-per-minute:60}")
    private int requestsPerMinute;

    @Value("${rate-limit.requests-per-hour:1000}")
    private int requestsPerHour;

    public void checkRateLimit(String tenantId) {
        Bucket bucket = tenantBuckets.computeIfAbsent(tenantId, this::createBucket);

        if (!bucket.tryConsume(1)) {
            log.warn("Rate limit exceeded for tenant: {}", tenantId);
            throw new RateLimitExceededException(
                    "Rate limit exceeded. Please retry after some time.");
        }
    }

    private Bucket createBucket(String tenantId) {
        Bandwidth minuteLimit = Bandwidth.classic(
                requestsPerMinute,
                Refill.greedy(requestsPerMinute, Duration.ofMinutes(1))
        );

        Bandwidth hourLimit = Bandwidth.classic(
                requestsPerHour,
                Refill.greedy(requestsPerHour, Duration.ofHours(1))
        );

        return Bucket.builder()
                .addLimit(minuteLimit)
                .addLimit(hourLimit)
                .build();
    }

    /**
     * Removes a tenant's bucket (e.g., when tenant is deactivated).
     */
    public void removeTenantBucket(String tenantId) {
        tenantBuckets.remove(tenantId);
    }
}
