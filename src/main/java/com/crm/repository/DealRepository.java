package com.crm.repository;

import com.crm.entity.Deal;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Repository
public interface DealRepository extends JpaRepository<Deal, UUID>, JpaSpecificationExecutor<Deal> {

    Page<Deal> findByStage(Deal.DealStage stage, Pageable pageable);

    Page<Deal> findByOwnerId(UUID ownerId, Pageable pageable);

    Page<Deal> findByCompanyId(UUID companyId, Pageable pageable);

    @Query("SELECT d.stage, COUNT(d), SUM(d.amount) FROM Deal d GROUP BY d.stage")
    List<Object[]> getPipelineSummary();

    @Query("SELECT SUM(d.amount) FROM Deal d WHERE d.stage = 'CLOSED_WON' " +
            "AND d.actualCloseDate BETWEEN :startDate AND :endDate")
    BigDecimal getRevenueByDateRange(@Param("startDate") LocalDate startDate,
                                     @Param("endDate") LocalDate endDate);

    @Query("SELECT d FROM Deal d WHERE d.expectedCloseDate BETWEEN :start AND :end AND d.stage NOT IN ('CLOSED_WON', 'CLOSED_LOST')")
    List<Deal> findDealsClosingSoon(@Param("start") LocalDate start, @Param("end") LocalDate end);

    long countByStage(Deal.DealStage stage);
}
