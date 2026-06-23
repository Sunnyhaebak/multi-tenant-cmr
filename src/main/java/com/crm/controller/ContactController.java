package com.crm.controller;

import com.crm.dto.ContactDTO;
import com.crm.entity.Contact;
import com.crm.service.ContactService;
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
@RequestMapping("/contacts")
@RequiredArgsConstructor
@Tag(name = "Contacts", description = "Contact/Lead management endpoints")
public class ContactController {

    private final ContactService contactService;

    @GetMapping
    @Operation(summary = "List contacts", description = "Get paginated list of contacts with sorting")
    public ResponseEntity<Page<ContactDTO>> getAllContacts(
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(contactService.getAllContacts(pageable));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get contact", description = "Get contact by ID")
    public ResponseEntity<ContactDTO> getContact(@PathVariable UUID id) {
        return ResponseEntity.ok(contactService.getContactById(id));
    }

    @GetMapping("/search")
    @Operation(summary = "Search contacts", description = "Full-text search across name and email")
    public ResponseEntity<Page<ContactDTO>> searchContacts(
            @RequestParam String q,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(contactService.searchContacts(q, pageable));
    }

    @GetMapping("/status/{status}")
    @Operation(summary = "Filter by status", description = "Get contacts filtered by lead status")
    public ResponseEntity<Page<ContactDTO>> getByStatus(
            @PathVariable Contact.ContactStatus status,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(contactService.getContactsByStatus(status, pageable));
    }

    @GetMapping("/assigned/{userId}")
    @Operation(summary = "Get assigned contacts", description = "Get contacts assigned to a user")
    public ResponseEntity<Page<ContactDTO>> getByAssignee(
            @PathVariable UUID userId,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(contactService.getContactsByAssignee(userId, pageable));
    }

    @PostMapping
    @Operation(summary = "Create contact", description = "Create a new contact/lead")
    public ResponseEntity<ContactDTO> createContact(@Valid @RequestBody ContactDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(contactService.createContact(dto));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update contact", description = "Update existing contact")
    public ResponseEntity<ContactDTO> updateContact(@PathVariable UUID id, @Valid @RequestBody ContactDTO dto) {
        return ResponseEntity.ok(contactService.updateContact(id, dto));
    }

    @PatchMapping("/{contactId}/assign/{userId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Assign contact", description = "Assign contact to a sales rep")
    public ResponseEntity<ContactDTO> assignContact(@PathVariable UUID contactId, @PathVariable UUID userId) {
        return ResponseEntity.ok(contactService.assignContact(contactId, userId));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Delete contact", description = "Soft-delete a contact")
    public ResponseEntity<Void> deleteContact(@PathVariable UUID id) {
        contactService.deleteContact(id);
        return ResponseEntity.noContent().build();
    }
}
