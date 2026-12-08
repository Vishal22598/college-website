
package com.college.admission.service;

import com.college.admission.dto.AdmissionEnquiryRequest;
import com.college.admission.dto.UpdateEnquiryStatusRequest;
import com.college.admission.entity.AdmissionEnquiry;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface AdmissionEnquiryService {

    AdmissionEnquiry createEnquiry(AdmissionEnquiryRequest request);

    // Existing method — keeps the current frontend working
    List<AdmissionEnquiry> getAllEnquiries();

    // New method — for backend pagination
    Page<AdmissionEnquiry> getAllEnquiries(Pageable pageable);

    // New method — for backend search and pagination
    Page<AdmissionEnquiry> searchEnquiries(String keyword, Pageable pageable);

    Page<AdmissionEnquiry> filterEnquiries(
            String keyword,
            String status,
            String dateFilter,
            Pageable pageable
    );

    AdmissionEnquiry updateEnquiryStatus(
            Long id,
            UpdateEnquiryStatusRequest request
    );
    void deleteEnquiry(Long id);
}
