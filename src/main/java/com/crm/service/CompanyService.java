package com.crm.service;

import com.crm.dto.CompanyDTO;
import com.crm.entity.Company;
import com.crm.exception.ResourceNotFoundException;
import com.crm.repository.CompanyRepository;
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
public class CompanyService {

    private final CompanyRepository companyRepository;

    @Transactional(readOnly = true)
    public Page<CompanyDTO> getAllCompanies(Pageable pageable) {
        return companyRepository.findAll(pageable).map(this::toDTO);
    }

    @Transactional(readOnly = true)
    @Cacheable(value = "companies", key = "#id")
    public CompanyDTO getCompanyById(UUID id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", id));
        return toDTO(company);
    }

    @Transactional(readOnly = true)
    public Page<CompanyDTO> searchCompanies(String query, Pageable pageable) {
        return companyRepository.searchCompanies(query, pageable).map(this::toDTO);
    }

    @Transactional
    public CompanyDTO createCompany(CompanyDTO dto) {
        Company company = new Company();
        mapDtoToEntity(dto, company);
        company = companyRepository.save(company);
        log.info("Company created: {}", company.getName());
        return toDTO(company);
    }

    @Transactional
    @CacheEvict(value = "companies", key = "#id")
    public CompanyDTO updateCompany(UUID id, CompanyDTO dto) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company", "id", id));
        mapDtoToEntity(dto, company);
        company = companyRepository.save(company);
        log.info("Company updated: {}", id);
        return toDTO(company);
    }

    @Transactional
    @CacheEvict(value = "companies", key = "#id")
    public void deleteCompany(UUID id) {
        if (!companyRepository.existsById(id)) {
            throw new ResourceNotFoundException("Company", "id", id);
        }
        companyRepository.deleteById(id);
        log.info("Company deleted: {}", id);
    }

    private void mapDtoToEntity(CompanyDTO dto, Company company) {
        company.setName(dto.getName());
        company.setDomain(dto.getDomain());
        company.setIndustry(dto.getIndustry());
        company.setEmployeeCount(dto.getEmployeeCount());
        company.setAnnualRevenue(dto.getAnnualRevenue());
        company.setPhone(dto.getPhone());
        company.setWebsite(dto.getWebsite());
        company.setAddress(dto.getAddress());
        company.setCity(dto.getCity());
        company.setState(dto.getState());
        company.setCountry(dto.getCountry());
        company.setZipCode(dto.getZipCode());
        company.setDescription(dto.getDescription());
        company.setLogoUrl(dto.getLogoUrl());
        company.setType(dto.getType() != null ? dto.getType() : Company.CompanyType.PROSPECT);
    }

    private CompanyDTO toDTO(Company company) {
        return CompanyDTO.builder()
                .id(company.getId())
                .name(company.getName())
                .domain(company.getDomain())
                .industry(company.getIndustry())
                .employeeCount(company.getEmployeeCount())
                .annualRevenue(company.getAnnualRevenue())
                .phone(company.getPhone())
                .website(company.getWebsite())
                .address(company.getAddress())
                .city(company.getCity())
                .state(company.getState())
                .country(company.getCountry())
                .zipCode(company.getZipCode())
                .description(company.getDescription())
                .logoUrl(company.getLogoUrl())
                .type(company.getType())
                .contactCount(company.getContacts() != null ? company.getContacts().size() : 0)
                .dealCount(company.getDeals() != null ? company.getDeals().size() : 0)
                .createdAt(company.getCreatedAt())
                .updatedAt(company.getUpdatedAt())
                .build();
    }
}
