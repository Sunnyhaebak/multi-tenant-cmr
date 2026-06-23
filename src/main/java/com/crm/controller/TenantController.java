package com.crm.controller;

import com.crm.dto.auth.AuthResponse;
import com.crm.dto.auth.TenantRegistrationRequest;
import com.crm.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/tenants")
@RequiredArgsConstructor
@Tag(name = "Tenants", description = "Tenant management and onboarding")
public class TenantController {

    private final AuthService authService;

    @PostMapping("/register")
    @Operation(summary = "Register new tenant", description = "Onboard a new organization with schema provisioning")
    public ResponseEntity<AuthResponse> registerTenant(@Valid @RequestBody TenantRegistrationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registerTenant(request));
    }
}
