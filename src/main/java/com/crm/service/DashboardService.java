package com.crm.service;

import com.crm.dto.ActivityDTO;
import com.crm.dto.DashboardDTO;
import com.crm.entity.Activity;
import com.crm.entity.Deal;
import com.crm.repository.ActivityRepository;
import com.crm.repository.CompanyRepository;
import com.crm.repository.ContactRepository;
import com.crm.repository.DealRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Aggregates CRM metrics for the dashboard view.
 * Provides real-time pipeline analytics and KPIs.
 */
@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ContactRepository contactRepository;
    private final CompanyRepository companyRepository;
    private final DealRepository dealRepository;
    private final ActivityRepository activityRepository;

    @Transactional(readOnly = true)
    public DashboardDTO getDashboard() {
        long totalContacts = contactRepository.count();
        long totalCompanies = companyRepository.count();
        long totalDeals = dealRepository.count();
        long wonDeals = dealRepository.countByStage(Deal.DealStage.CLOSED_WON);
        long lostDeals = dealRepository.countByStage(Deal.DealStage.CLOSED_LOST);
        long openDeals = totalDeals - wonDeals - lostDeals;

        // Pipeline summary
        List<Object[]> pipelineData = dealRepository.getPipelineSummary();
        List<DashboardDTO.PipelineStageDTO> pipelineStages = pipelineData.stream()
                .map(row -> DashboardDTO.PipelineStageDTO.builder()
                        .stage(((Deal.DealStage) row[0]).name())
                        .count((Long) row[1])
                        .totalValue(row[2] != null ? (BigDecimal) row[2] : BigDecimal.ZERO)
                        .build())
                .collect(Collectors.toList());

        // Calculate total pipeline value (excluding closed deals)
        BigDecimal totalPipelineValue = pipelineStages.stream()
                .filter(s -> !s.getStage().startsWith("CLOSED"))
                .map(DashboardDTO.PipelineStageDTO::getTotalValue)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Revenue this month
        LocalDate startOfMonth = LocalDate.now().withDayOfMonth(1);
        BigDecimal wonRevenue = dealRepository.getRevenueByDateRange(startOfMonth, LocalDate.now());

        // Win rate
        double winRate = (wonDeals + lostDeals) > 0
                ? (double) wonDeals / (wonDeals + lostDeals) * 100
                : 0.0;

        // Contacts by status
        List<Object[]> statusData = contactRepository.countByStatus();
        Map<String, Long> contactsByStatus = new HashMap<>();
        for (Object[] row : statusData) {
            contactsByStatus.put(row[0].toString(), (Long) row[1]);
        }

        // Upcoming activities (next 7 days)
        Instant now = Instant.now();
        Instant nextWeek = now.plus(7, ChronoUnit.DAYS);
        List<Activity> upcoming = activityRepository.findUpcomingActivities(now, nextWeek);
        List<ActivityDTO> upcomingActivities = upcoming.stream()
                .limit(10)
                .map(this::toActivityDTO)
                .collect(Collectors.toList());

        return DashboardDTO.builder()
                .totalContacts(totalContacts)
                .totalCompanies(totalCompanies)
                .totalDeals(totalDeals)
                .openDeals(openDeals)
                .totalPipelineValue(totalPipelineValue)
                .wonRevenue(wonRevenue != null ? wonRevenue : BigDecimal.ZERO)
                .winRate(BigDecimal.valueOf(winRate).setScale(1, RoundingMode.HALF_UP).doubleValue())
                .pipelineStages(pipelineStages)
                .contactsByStatus(contactsByStatus)
                .upcomingActivities(upcomingActivities)
                .build();
    }

    private ActivityDTO toActivityDTO(Activity activity) {
        return ActivityDTO.builder()
                .id(activity.getId())
                .type(activity.getType())
                .subject(activity.getSubject())
                .dueDate(activity.getDueDate())
                .isCompleted(activity.getIsCompleted())
                .priority(activity.getPriority())
                .contactName(activity.getContact() != null ? activity.getContact().getFullName() : null)
                .dealTitle(activity.getDeal() != null ? activity.getDeal().getTitle() : null)
                .build();
    }
}
