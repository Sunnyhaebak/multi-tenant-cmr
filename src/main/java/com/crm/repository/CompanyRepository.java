package com.crm.repository;

import com.crm.entity.Company;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface CompanyRepository extends JpaRepository<Company, UUID>, JpaSpecificationExecutor<Company> {

    Page<Company> findByIndustry(String industry, Pageable pageable);

    Page<Company> findByType(Company.CompanyType type, Pageable pageable);

    @Query("SELECT c FROM Company c WHERE LOWER(c.name) LIKE LOWER(CONCAT('%', :query, '%')) " +
            "OR LOWER(c.domain) LIKE LOWER(CONCAT('%', :query, '%'))")
    Page<Company> searchCompanies(@Param("query") String query, Pageable pageable);
}
