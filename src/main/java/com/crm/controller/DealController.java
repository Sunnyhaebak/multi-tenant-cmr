package com.crm.controller;

import com.crm.dto.DealDTO;
import com.crm.entity.Deal;
import com.crm.service.DealService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/deals")
@RequiredArgsConstructor
@Tag(name = "Deals", description = "Sales pipeline and deal management")
public class DealController {

    private final DealService dealService;

    @GetMapping
    @Operation(summary = "List deals", description = "Get paginated list of all deals")
    public ResponseEntity<Page<DealDTO>> getAllDeals(
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(dealService.getAllDeals(pageable));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get deal", description = "Get deal by ID")
    public ResponseEntity<DealDTO> getDeal(@PathVariable UUID id) {
        return ResponseEntity.ok(dealService.getDealById(id));
    }

    @GetMapping("/stage/{stage}")
    @Operation(summary = "Filter by stage", description = "Get deals by pipeline stage")
    public ResponseEntity<Page<DealDTO>> getDealsByStage(
            @PathVariable Deal.DealStage stage,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(dealService.getDealsByStage(stage, pageable));
    }

    @GetMapping("/owner/{ownerId}")
    @Operation(summary = "Get deals by owner", description = "Get deals owned by a specific user")
    public ResponseEntity<Page<DealDTO>> getDealsByOwner(
            @PathVariable UUID ownerId,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(dealService.getDealsByOwner(ownerId, pageable));
    }

    @PostMapping
    @Operation(summary = "Create deal", description = "Create a new deal/opportunity")
    public ResponseEntity<DealDTO> createDeal(@Valid @RequestBody DealDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(dealService.createDeal(dto));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update deal", description = "Update existing deal")
    public ResponseEntity<DealDTO> updateDeal(@PathVariable UUID id, @Valid @RequestBody DealDTO dto) {
        return ResponseEntity.ok(dealService.updateDeal(id, dto));
    }

    @PatchMapping("/{id}/stage")
    @Operation(summary = "Move deal stage", description = "Move deal to a different pipeline stage")
    public ResponseEntity<DealDTO> moveDealStage(
            @PathVariable UUID id,
            @RequestParam Deal.DealStage stage,
            @RequestParam(required = false) String lossReason) {
        return ResponseEntity.ok(dealService.moveDealStage(id, stage, lossReason));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Delete deal", description = "Delete a deal")
    public ResponseEntity<Void> deleteDeal(@PathVariable UUID id) {
        dealService.deleteDeal(id);
        return ResponseEntity.noContent().build();
    }
}
