package com.crm.service;

import com.crm.dto.auth.*;
import com.crm.entity.Tenant;
import com.crm.entity.User;
import com.crm.exception.BusinessException;
import com.crm.exception.ResourceNotFoundException;
import com.crm.multitenancy.TenantContext;
import com.crm.multitenancy.TenantSchemaService;
import com.crm.repository.TenantRepository;
import com.crm.repository.UserRepository;
import com.crm.security.CrmUserDetails;
import com.crm.security.JwtService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

/**
 * Handles authentication flows: login, registration, token refresh,
 * and tenant onboarding with schema provisioning.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final TenantRepository tenantRepository;
    private final TenantSchemaService tenantSchemaService;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    @Value("${jwt.expiration}")
    private long tokenExpiration;

    /**
     * Authenticates a user and returns JWT tokens.
     */
    @Transactional
    public AuthResponse login(LoginRequest request) {
        // Set tenant context for the authentication
        TenantContext.setCurrentTenant(request.getTenantId());

        // Verify tenant exists and is active
        Tenant tenant = tenantRepository.findByTenantId(request.getTenantId())
                .orElseThrow(() -> new ResourceNotFoundException("Tenant not found"));

        if (tenant.getStatus() != Tenant.TenantStatus.ACTIVE) {
            throw new BusinessException("Tenant account is not active. Status: " + tenant.getStatus());
        }

        // Authenticate
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Update last login
        user.setLastLoginAt(Instant.now());
        userRepository.save(user);

        return buildAuthResponse(user, request.getTenantId());
    }

    /**
     * Registers a new user within an existing tenant.
     */
    @Transactional
    public AuthResponse registerUser(RegisterRequest request) {
        TenantContext.setCurrentTenant(request.getTenantId());

        // Verify tenant
        tenantRepository.findByTenantId(request.getTenantId())
                .orElseThrow(() -> new ResourceNotFoundException("Tenant not found"));

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BusinessException("Email already registered");
        }

        User user = User.builder()
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .role(User.Role.SALES_REP)
                .isActive(true)
                .build();

        user = userRepository.save(user);
        log.info("User registered: {} in tenant: {}", user.getEmail(), request.getTenantId());

        return buildAuthResponse(user, request.getTenantId());
    }

    /**
     * Onboards a new tenant: creates tenant record, provisions schema,
     * and creates the admin user.
     */
    @Transactional
    public AuthResponse registerTenant(TenantRegistrationRequest request) {
        // Validate uniqueness
        String tenantId = generateTenantId(request.getSubdomain());

        if (tenantRepository.existsByTenantId(tenantId)) {
            throw new BusinessException("Tenant ID already exists");
        }
        if (tenantRepository.existsBySubdomain(request.getSubdomain())) {
            throw new BusinessException("Subdomain already taken");
        }

        // Create tenant record in public schema
        Tenant tenant = Tenant.builder()
                .tenantId(tenantId)
                .companyName(request.getCompanyName())
                .subdomain(request.getSubdomain())
                .plan(Tenant.Plan.FREE)
                .status(Tenant.TenantStatus.ACTIVE)
                .maxUsers(5)
                .adminEmail(request.getAdminEmail())
                .phone(request.getPhone())
                .industry(request.getIndustry())
                .build();

        tenantRepository.save(tenant);
        log.info("Tenant created: {} ({})", tenant.getCompanyName(), tenantId);

        // Provision tenant schema with Flyway migrations
        tenantSchemaService.createTenantSchema(tenantId);

        // Create admin user in tenant schema
        TenantContext.setCurrentTenant(tenantId);

        User adminUser = User.builder()
                .email(request.getAdminEmail())
                .passwordHash(passwordEncoder.encode(request.getAdminPassword()))
                .firstName(request.getAdminFirstName())
                .lastName(request.getAdminLastName())
                .role(User.Role.ADMIN)
                .isActive(true)
                .build();

        adminUser = userRepository.save(adminUser);
        log.info("Admin user created for tenant: {}", tenantId);

        return buildAuthResponse(adminUser, tenantId);
    }

    /**
     * Refreshes an access token using a valid refresh token.
     */
    public AuthResponse refreshToken(String refreshToken) {
        String email = jwtService.extractUsername(refreshToken);
        String tenantId = jwtService.extractTenantId(refreshToken);

        TenantContext.setCurrentTenant(tenantId);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        CrmUserDetails userDetails = new CrmUserDetails(user);

        if (!jwtService.isTokenValid(refreshToken, userDetails)) {
            throw new BusinessException("Invalid refresh token");
        }

        return buildAuthResponse(user, tenantId);
    }

    private AuthResponse buildAuthResponse(User user, String tenantId) {
        CrmUserDetails userDetails = new CrmUserDetails(user);

        String accessToken = jwtService.generateToken(userDetails, tenantId, user.getRole().name());
        String refreshToken = jwtService.generateRefreshToken(userDetails, tenantId);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn(tokenExpiration / 1000)
                .user(AuthResponse.UserInfo.builder()
                        .id(user.getId().toString())
                        .email(user.getEmail())
                        .firstName(user.getFirstName())
                        .lastName(user.getLastName())
                        .role(user.getRole().name())
                        .tenantId(tenantId)
                        .build())
                .build();
    }

    private String generateTenantId(String subdomain) {
        return "tenant_" + subdomain.toLowerCase().replaceAll("[^a-z0-9]", "_");
    }
}
