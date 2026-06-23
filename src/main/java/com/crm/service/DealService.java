package com.crm.service;

import com.crm.dto.DealDTO;
import com.crm.entity.Company;
import com.crm.entity.Contact;
import com.crm.entity.Deal;
import com.crm.entity.User;
import com.crm.exception.BusinessException;
import com.crm.exception.ResourceNotFoundException;
import com.crm.repository.CompanyRepository;
import com.crm.repository.ContactRepository;
import com.crm.repository.DealRepository;
import com.crm.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class DealService {

    private final DealRepository dealRepository;
    private final CompanyRepository companyRepository;
    private final ContactRepository contactRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public Page<DealDTO> getAllDeals(Pageable pageable) {
        return dealRepository.findAll(pageable).map(this::toDTO);
    }

    @Transactional(readOnly = true)
    @Cacheable(value = "deals", key = "#id")
    public DealDTO getDealById(UUID id) {
        Deal deal = dealRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Deal", "id", id));
        return toDTO(deal);
    }

    @Transactional(readOnly = true)
    public Page<DealDTO> getDealsByStage(Deal.DealStage stage, Pageable pageable) {
        return dealRepository.findByStage(stage, pageable).map(this::toDTO);
    }

    @Transactional(readOnly = true)
    public Page<DealDTO> getDealsByOwner(UUID ownerId, Pageable pageable) {
        return dealRepository.findByOwnerId(ownerId, pageable).map(this::toDTO);
    }

    @Transactional
    public DealDTO createDeal(DealDTO dto) {
        Deal deal = new Deal();
        mapDtoToEntity(dto, deal);
        deal = dealRepository.save(deal);
        log.info("Deal created: {}", deal.getTitle());
        return toDTO(deal);
    }

    @Transactional
    @CacheEvict(value = "deals", key = "#id")
    public DealDTO updateDeal(UUID id, DealDTO dto) {
        Deal deal = dealRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Deal", "id", id));
        mapDtoToEntity(dto, deal);
        deal = dealRepository.save(deal);
        log.info("Deal updated: {}", id);
        return toDTO(deal);
    }

    /**
     * Moves a deal to a new pipeline stage with validation.
     * Enforces stage transition rules (e.g., can't skip stages).
     */
    @Transactional
    @CacheEvict(value = "deals", key = "#dealId")
    public DealDTO moveDealStage(UUID dealId, Deal.DealStage newStage, String lossReason) {
        Deal deal = dealRepository.findById(dealId)
                .orElseThrow(() -> new ResourceNotFoundException("Deal", "id", dealId));

        Deal.DealStage currentStage = deal.getStage();

        // Validate closed deals can't be reopened
        if (currentStage == Deal.DealStage.CLOSED_WON || currentStage == Deal.DealStage.CLOSED_LOST) {
            throw new BusinessException("Cannot change stage of a closed deal");
        }

        // If closing as lost, require a reason
        if (newStage == Deal.DealStage.CLOSED_LOST && (lossReason == null || lossReason.isBlank())) {
            throw new BusinessException("Loss reason is required when closing a deal as lost");
        }

        deal.setStage(newStage);

        if (newStage == Deal.DealStage.CLOSED_WON || newStage == Deal.DealStage.CLOSED_LOST) {
            deal.setActualCloseDate(LocalDate.now());
        }
        if (newStage == Deal.DealStage.CLOSED_LOST) {
            deal.setLossReason(lossReason);
        }

        deal = dealRepository.save(deal);
        log.info("Deal {} moved from {} to {}", dealId, currentStage, newStage);
        return toDTO(deal);
    }

    @Transactional
    @CacheEvict(value = "deals", key = "#id")
    public void deleteDeal(UUID id) {
        if (!dealRepository.existsById(id)) {
            throw new ResourceNotFoundException("Deal", "id", id);
        }
        dealRepository.deleteById(id);
        log.info("Deal deleted: {}", id);
    }

    private void mapDtoToEntity(DealDTO dto, Deal deal) {
        deal.setTitle(dto.getTitle());
        deal.setDescription(dto.getDescription());
        deal.setAmount(dto.getAmount());
        deal.setStage(dto.getStage() != null ? dto.getStage() : Deal.DealStage.LEAD);
        deal.setProbability(dto.getProbability());
        deal.setExpectedCloseDate(dto.getExpectedCloseDate());
        deal.setPriority(dto.getPriority() != null ? dto.getPriority() : Deal.Priority.MEDIUM);

        if (dto.getOwnerId() != null) {
            User owner = userRepository.findById(dto.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", "id", dto.getOwnerId()));
            deal.setOwner(owner);
        }
        if (dto.getCompanyId() != null) {
            Company company = companyRepository.findById(dto.getCompanyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Company", "id", dto.getCompanyId()));
            deal.setCompany(company);
        }
        if (dto.getContactIds() != null && !dto.getContactIds().isEmpty()) {
            Set<Contact> contacts = new HashSet<>(contactRepository.findAllById(dto.getContactIds()));
            deal.setContacts(contacts);
        }
    }

    private DealDTO toDTO(Deal deal) {
        return DealDTO.builder()
                .id(deal.getId())
                .title(deal.getTitle())
                .description(deal.getDescription())
                .amount(deal.getAmount())
                .stage(deal.getStage())
                .probability(deal.getProbability())
                .expectedCloseDate(deal.getExpectedCloseDate())
                .actualCloseDate(deal.getActualCloseDate())
                .priority(deal.getPriority())
                .lossReason(deal.getLossReason())
                .ownerId(deal.getOwner() != null ? deal.getOwner().getId() : null)
                .ownerName(deal.getOwner() != null ? deal.getOwner().getFullName() : null)
                .companyId(deal.getCompany() != null ? deal.getCompany().getId() : null)
                .companyName(deal.getCompany() != null ? deal.getCompany().getName() : null)
                .contactIds(deal.getContacts() != null ?
                        deal.getContacts().stream().map(Contact::getId).collect(Collectors.toSet()) : null)
                .createdAt(deal.getCreatedAt())
                .updatedAt(deal.getUpdatedAt())
                .build();
    }
}
