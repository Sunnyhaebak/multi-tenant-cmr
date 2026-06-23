package com.crm.dto;

import com.crm.entity.Deal;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.Set;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DealDTO {

    private UUID id;

    @NotBlank(message = "Deal title is required")
    private String title;

    private String description;
    private BigDecimal amount;
    private Deal.DealStage stage;
    private Integer probability;
    private LocalDate expectedCloseDate;
    private LocalDate actualCloseDate;
    private Deal.Priority priority;
    private String lossReason;
    private UUID ownerId;
    private String ownerName;
    private UUID companyId;
    private String companyName;
    private Set<UUID> contactIds;
    private Instant createdAt;
    private Instant updatedAt;
}
