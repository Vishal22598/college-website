package com.college.admission.repository;

import com.college.admission.entity.AdmissionEnquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface AdmissionEnquiryRepository
        extends JpaRepository<AdmissionEnquiry, Long>,
        JpaSpecificationExecutor<AdmissionEnquiry> {
}

