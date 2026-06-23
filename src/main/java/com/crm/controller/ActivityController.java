package com.crm.controller;

import com.crm.dto.ActivityDTO;
import com.crm.service.ActivityService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/activities")
@RequiredArgsConstructor
@Tag(name = "Activities", description = "Activity and task tracking")
public class ActivityController {

    private final ActivityService activityService;

    @GetMapping("/contact/{contactId}")
    @Operation(summary = "Get contact activities", description = "Get activities for a contact")
    public ResponseEntity<Page<ActivityDTO>> getByContact(
            @PathVariable UUID contactId,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(activityService.getActivitiesByContact(contactId, pageable));
    }

    @GetMapping("/deal/{dealId}")
    @Operation(summary = "Get deal activities", description = "Get activities for a deal")
    public ResponseEntity<Page<ActivityDTO>> getByDeal(
            @PathVariable UUID dealId,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(activityService.getActivitiesByDeal(dealId, pageable));
    }

    @PostMapping
    @Operation(summary = "Log activity", description = "Create a new activity (call, email, meeting, etc.)")
    public ResponseEntity<ActivityDTO> createActivity(@Valid @RequestBody ActivityDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(activityService.createActivity(dto));
    }

    @PatchMapping("/{id}/complete")
    @Operation(summary = "Complete activity", description = "Mark an activity as completed")
    public ResponseEntity<ActivityDTO> completeActivity(@PathVariable UUID id) {
        return ResponseEntity.ok(activityService.completeActivity(id));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete activity", description = "Delete an activity")
    public ResponseEntity<Void> deleteActivity(@PathVariable UUID id) {
        activityService.deleteActivity(id);
        return ResponseEntity.noContent().build();
    }
}
