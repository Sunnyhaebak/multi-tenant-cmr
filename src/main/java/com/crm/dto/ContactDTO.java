package com.crm.dto;

import com.crm.entity.Contact;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContactDTO {

    private UUID id;

    @NotBlank(message = "First name is required")
    private String firstName;

    @NotBlank(message = "Last name is required")
    private String lastName;

    @Email(message = "Invalid email format")
    private String email;

    private String phone;
    private String mobile;
    private String jobTitle;
    private String department;
    private Contact.ContactStatus status;
    private Contact.LeadSource source;
    private String address;
    private String city;
    private String state;
    private String country;
    private String zipCode;
    private String linkedinUrl;
    private String notes;
    private String tags;
    private UUID companyId;
    private String companyName;
    private UUID assignedToId;
    private String assignedToName;
    private Instant createdAt;
    private Instant updatedAt;
}
