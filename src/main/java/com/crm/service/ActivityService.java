package com.crm.service;

import com.crm.dto.ActivityDTO;
import com.crm.entity.Activity;
import com.crm.entity.Contact;
import com.crm.entity.Deal;
import com.crm.entity.User;
import com.crm.exception.ResourceNotFoundException;
import com.crm.repository.ActivityRepository;
import com.crm.repository.ContactRepository;
import com.crm.repository.DealRepository;
import com.crm.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ActivityService {

    private final ActivityRepository activityRepository;
    private final ContactRepository contactRepository;
    private final DealRepository dealRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public Page<ActivityDTO> getActivitiesByContact(UUID contactId, Pageable pageable) {
        return activityRepository.findByContactId(contactId, pageable).map(this::toDTO);
    }

    @Transactional(readOnly = true)
    public Page<ActivityDTO> getActivitiesByDeal(UUID dealId, Pageable pageable) {
        return activityRepository.findByDealId(dealId, pageable).map(this::toDTO);
    }

    @Transactional
    public ActivityDTO createActivity(ActivityDTO dto) {
        Activity activity = new Activity();
        mapDtoToEntity(dto, activity);
        activity = activityRepository.save(activity);
        log.info("Activity created: {} - {}", activity.getType(), activity.getSubject());
        return toDTO(activity);
    }

    @Transactional
    public ActivityDTO completeActivity(UUID id) {
        Activity activity = activityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Activity", "id", id));
        activity.setIsCompleted(true);
        activity.setCompletedAt(Instant.now());
        activity = activityRepository.save(activity);
        log.info("Activity completed: {}", id);
        return toDTO(activity);
    }

    @Transactional
    public void deleteActivity(UUID id) {
        if (!activityRepository.existsById(id)) {
            throw new ResourceNotFoundException("Activity", "id", id);
        }
        activityRepository.deleteById(id);
    }

    private void mapDtoToEntity(ActivityDTO dto, Activity activity) {
        activity.setType(dto.getType());
        activity.setSubject(dto.getSubject());
        activity.setDescription(dto.getDescription());
        activity.setDueDate(dto.getDueDate());
        activity.setDurationMinutes(dto.getDurationMinutes());
        activity.setPriority(dto.getPriority() != null ? dto.getPriority() : com.crm.entity.Deal.Priority.MEDIUM);

        if (dto.getContactId() != null) {
            Contact contact = contactRepository.findById(dto.getContactId())
                    .orElseThrow(() -> new ResourceNotFoundException("Contact", "id", dto.getContactId()));
            activity.setContact(contact);
        }
        if (dto.getDealId() != null) {
            Deal deal = dealRepository.findById(dto.getDealId())
                    .orElseThrow(() -> new ResourceNotFoundException("Deal", "id", dto.getDealId()));
            activity.setDeal(deal);
        }
        if (dto.getPerformedById() != null) {
            User user = userRepository.findById(dto.getPerformedById())
                    .orElseThrow(() -> new ResourceNotFoundException("User", "id", dto.getPerformedById()));
            activity.setPerformedBy(user);
        }
    }

    private ActivityDTO toDTO(Activity activity) {
        return ActivityDTO.builder()
                .id(activity.getId())
                .type(activity.getType())
                .subject(activity.getSubject())
                .description(activity.getDescription())
                .dueDate(activity.getDueDate())
                .completedAt(activity.getCompletedAt())
                .isCompleted(activity.getIsCompleted())
                .durationMinutes(activity.getDurationMinutes())
                .priority(activity.getPriority())
                .contactId(activity.getContact() != null ? activity.getContact().getId() : null)
                .contactName(activity.getContact() != null ? activity.getContact().getFullName() : null)
                .dealId(activity.getDeal() != null ? activity.getDeal().getId() : null)
                .dealTitle(activity.getDeal() != null ? activity.getDeal().getTitle() : null)
                .performedById(activity.getPerformedBy() != null ? activity.getPerformedBy().getId() : null)
                .performedByName(activity.getPerformedBy() != null ? activity.getPerformedBy().getFullName() : null)
                .createdAt(activity.getCreatedAt())
                .build();
    }
}
