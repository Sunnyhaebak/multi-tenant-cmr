package com.crm.service;

import com.crm.dto.ContactDTO;
import com.crm.entity.Company;
import com.crm.entity.Contact;
import com.crm.entity.User;
import com.crm.exception.ResourceNotFoundException;
import com.crm.repository.CompanyRepository;
import com.crm.repository.ContactRepository;
import com.crm.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactRepository contactRepository;
    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public Page<ContactDTO> getAllContacts(Pageable pageable) {
        return contactRepository.findAll(pageable).map(this::toDTO);
    }

    @Transactional(readOnly = true)
    @Cacheable(value = "contacts", key = "#id")
    public ContactDTO getContactById(UUID id) {
        Contact contact = contactRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact", "id", id));
        return toDTO(contact);
    }

    @Transactional(readOnly = true)
    public Page<ContactDTO> searchContacts(String query, Pageable pageable) {
        return contactRepository.searchContacts(query, pageable).map(this::toDTO);
    }

    @Transactional(readOnly = true)
    public Page<ContactDTO> getContactsByStatus(Contact.ContactStatus status, Pageable pageable) {
        return contactRepository.findByStatus(status, pageable).map(this::toDTO);
    }

    @Transactional(readOnly = true)
    public Page<ContactDTO> getContactsByAssignee(UUID userId, Pageable pageable) {
        return contactRepository.findByAssignedToId(userId, pageable).map(this::toDTO);
    }

    @Transactional
    public ContactDTO createContact(ContactDTO dto) {
        Contact contact = new Contact();
        mapDtoToEntity(dto, contact);
        contact = contactRepository.save(contact);
        log.info("Contact created: {} {}", contact.getFirstName(), contact.getLastName());
        return toDTO(contact);
    }

    @Transactional
    @CacheEvict(value = "contacts", key = "#id")
    public ContactDTO updateContact(UUID id, ContactDTO dto) {
        Contact contact = contactRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact", "id", id));
        mapDtoToEntity(dto, contact);
        contact = contactRepository.save(contact);
        log.info("Contact updated: {}", id);
        return toDTO(contact);
    }

    @Transactional
    @CacheEvict(value = "contacts", key = "#id")
    public void deleteContact(UUID id) {
        if (!contactRepository.existsById(id)) {
            throw new ResourceNotFoundException("Contact", "id", id);
        }
        contactRepository.deleteById(id);
        log.info("Contact deleted: {}", id);
    }

    @Transactional
    @CacheEvict(value = "contacts", key = "#contactId")
    public ContactDTO assignContact(UUID contactId, UUID userId) {
        Contact contact = contactRepository.findById(contactId)
                .orElseThrow(() -> new ResourceNotFoundException("Contact", "id", contactId));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        contact.setAssignedTo(user);
        contact = contactRepository.save(contact);
        log.info("Contact {} assigned to {}", contactId, user.getEmail());
        return toDTO(contact);
    }

    private void mapDtoToEntity(ContactDTO dto, Contact contact) {
        contact.setFirstName(dto.getFirstName());
        contact.setLastName(dto.getLastName());
        contact.setEmail(dto.getEmail());
        contact.setPhone(dto.getPhone());
        contact.setMobile(dto.getMobile());
        contact.setJobTitle(dto.getJobTitle());
        contact.setDepartment(dto.getDepartment());
        contact.setStatus(dto.getStatus() != null ? dto.getStatus() : Contact.ContactStatus.NEW);
        contact.setSource(dto.getSource());
        contact.setAddress(dto.getAddress());
        contact.setCity(dto.getCity());
        contact.setState(dto.getState());
        contact.setCountry(dto.getCountry());
        contact.setZipCode(dto.getZipCode());
        contact.setLinkedinUrl(dto.getLinkedinUrl());
        contact.setNotes(dto.getNotes());
        contact.setTags(dto.getTags());

        if (dto.getCompanyId() != null) {
            Company company = companyRepository.findById(dto.getCompanyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Company", "id", dto.getCompanyId()));
            contact.setCompany(company);
        }
        if (dto.getAssignedToId() != null) {
            User user = userRepository.findById(dto.getAssignedToId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", "id", dto.getAssignedToId()));
            contact.setAssignedTo(user);
        }
    }

    private ContactDTO toDTO(Contact contact) {
        return ContactDTO.builder()
                .id(contact.getId())
                .firstName(contact.getFirstName())
                .lastName(contact.getLastName())
                .email(contact.getEmail())
                .phone(contact.getPhone())
                .mobile(contact.getMobile())
                .jobTitle(contact.getJobTitle())
                .department(contact.getDepartment())
                .status(contact.getStatus())
                .source(contact.getSource())
                .address(contact.getAddress())
                .city(contact.getCity())
                .state(contact.getState())
                .country(contact.getCountry())
                .zipCode(contact.getZipCode())
                .linkedinUrl(contact.getLinkedinUrl())
                .notes(contact.getNotes())
                .tags(contact.getTags())
                .companyId(contact.getCompany() != null ? contact.getCompany().getId() : null)
                .companyName(contact.getCompany() != null ? contact.getCompany().getName() : null)
                .assignedToId(contact.getAssignedTo() != null ? contact.getAssignedTo().getId() : null)
                .assignedToName(contact.getAssignedTo() != null ? contact.getAssignedTo().getFullName() : null)
                .createdAt(contact.getCreatedAt())
                .updatedAt(contact.getUpdatedAt())
                .build();
    }
}
