package com.crm.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

/**
 * Represents a CRM activity (call, email, meeting, task, note) associated
 * with contacts or deals. Provides full interaction history tracking.
 */
@Entity
@Table(name = "activities", indexes = {
        @Index(name = "idx_activity_contact", columnList = "contact_id"),
        @Index(name = "idx_activity_deal", columnList = "deal_id"),
        @Index(name = "idx_activity_type", columnList = "type"),
        @Index(name = "idx_activity_due_date", columnList = "due_date")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Activity extends BaseEntity {

    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false)
    private ActivityType type;

    @Column(name = "subject", nullable = false)
    private String subject;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "due_date")
    private Instant dueDate;

    @Column(name = "completed_at")
    private Instant completedAt;

    @Column(name = "is_completed", nullable = false)
    @Builder.Default
    private Boolean isCompleted = false;

    @Column(name = "duration_minutes")
    private Integer durationMinutes;

    @Enumerated(EnumType.STRING)
    @Column(name = "priority")
    @Builder.Default
    private Deal.Priority priority = Deal.Priority.MEDIUM;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "contact_id")
    private Contact contact;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "deal_id")
    private Deal deal;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "performed_by_id")
    private User performedBy;

    public enum ActivityType {
        CALL, EMAIL, MEETING, TASK, NOTE, FOLLOW_UP, DEMO, PROPOSAL_SENT
    }
}
