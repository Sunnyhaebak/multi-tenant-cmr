package com.crm.dto;

import com.crm.entity.Activity;
import com.crm.entity.Deal;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ActivityDTO {

    private UUID id;

    @NotNull(message = "Activity type is required")
    private Activity.ActivityType type;

    @NotBlank(message = "Subject is required")
    private String subject;

    private String description;
    private Instant dueDate;
    private Instant completedAt;
    private Boolean isCompleted;
    private Integer durationMinutes;
    private Deal.Priority priority;
    private UUID contactId;
    private String contactName;
    private UUID dealId;
    private String dealTitle;
    private UUID performedById;
    private String performedByName;
    private Instant createdAt;
}
