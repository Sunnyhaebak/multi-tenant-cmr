package com.crm.repository;

import com.crm.entity.Activity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Repository
public interface ActivityRepository extends JpaRepository<Activity, UUID> {

    Page<Activity> findByContactId(UUID contactId, Pageable pageable);

    Page<Activity> findByDealId(UUID dealId, Pageable pageable);

    Page<Activity> findByPerformedById(UUID userId, Pageable pageable);

    List<Activity> findByIsCompletedFalseAndDueDateBefore(Instant date);

    @Query("SELECT a.type, COUNT(a) FROM Activity a WHERE a.performedBy.id = :userId GROUP BY a.type")
    List<Object[]> getActivitySummaryByUser(@Param("userId") UUID userId);

    @Query("SELECT a FROM Activity a WHERE a.isCompleted = false AND a.dueDate BETWEEN :start AND :end")
    List<Activity> findUpcomingActivities(@Param("start") Instant start, @Param("end") Instant end);
}
