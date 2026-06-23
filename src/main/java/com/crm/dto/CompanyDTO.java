package com.crm.dto;

import com.crm.entity.Company;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CompanyDTO {

    private UUID id;

    @NotBlank(message = "Company name is required")
    private String name;

    private String domain;
    private String industry;
    private Integer employeeCount;
    private BigDecimal annualRevenue;
    private String phone;
    private String website;
    private String address;
    private String city;
    private String state;
    private String country;
    private String zipCode;
    private String description;
    private String logoUrl;
    private Company.CompanyType type;
    private int contactCount;
    private int dealCount;
    private Instant createdAt;
    private Instant updatedAt;
}
