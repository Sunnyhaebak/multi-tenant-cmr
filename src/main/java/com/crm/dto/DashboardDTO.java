package com.crm.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardDTO {

    private long totalContacts;
    private long totalCompanies;
    private long totalDeals;
    private long openDeals;
    private BigDecimal totalPipelineValue;
    private BigDecimal wonRevenue;
    private double winRate;
    private List<PipelineStageDTO> pipelineStages;
    private Map<String, Long> contactsByStatus;
    private List<ActivityDTO> upcomingActivities;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PipelineStageDTO {
        private String stage;
        private long count;
        private BigDecimal totalValue;
    }
}
