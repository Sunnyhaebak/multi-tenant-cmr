package com.crm.config;

import com.crm.multitenancy.TenantContext;
import com.crm.service.RateLimiterService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

/**
 * HTTP interceptor that enforces per-tenant rate limits.
 * Integrates with the token-bucket rate limiter service.
 */
@Component
@RequiredArgsConstructor
public class RateLimitInterceptor implements HandlerInterceptor {

    private final RateLimiterService rateLimiterService;

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        String tenantId = TenantContext.getCurrentTenant();
        if (tenantId != null) {
            rateLimiterService.checkRateLimit(tenantId);
        }
        return true;
    }
}
