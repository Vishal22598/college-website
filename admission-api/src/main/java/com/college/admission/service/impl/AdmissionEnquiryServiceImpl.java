
package com.college.admission.service.impl;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import com.college.admission.specification.AdmissionEnquirySpecification;
import com.college.admission.dto.AdmissionEnquiryRequest;
import com.college.admission.dto.UpdateEnquiryStatusRequest;
import com.college.admission.entity.AdmissionEnquiry;
import com.college.admission.repository.AdmissionEnquiryRepository;
import com.college.admission.service.AdmissionEnquiryService;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class AdmissionEnquiryServiceImpl implements AdmissionEnquiryService {

    private final AdmissionEnquiryRepository repository;

    public AdmissionEnquiryServiceImpl(
            AdmissionEnquiryRepository repository) {
        this.repository = repository;
    }

    @Override
    @Transactional
    public AdmissionEnquiry createEnquiry(AdmissionEnquiryRequest request) {

        AdmissionEnquiry enquiry = new AdmissionEnquiry();

        enquiry.setFullName(request.getFullName().trim());
        enquiry.setEmail(request.getEmail().trim());

        enquiry.setPhone(
                request.getPhone() == null || request.getPhone().isBlank()
                        ? null
                        : request.getPhone().trim()
        );

        enquiry.setCourse(
                request.getCourse() == null || request.getCourse().isBlank()
                        ? null
                        : request.getCourse().trim()
        );

        enquiry.setSubject(
                request.getSubject() == null || request.getSubject().isBlank()
                        ? null
                        : request.getSubject().trim()
        );

        enquiry.setMessage(
                request.getMessage() == null || request.getMessage().isBlank()
                        ? null
                        : request.getMessage().trim()
        );

        enquiry.setStatus("NEW");

        return repository.save(enquiry);
    }

    @Override
    public List<AdmissionEnquiry> getAllEnquiries() {
        return repository.findAll(
                org.springframework.data.domain.Sort.by(
                        org.springframework.data.domain.Sort.Direction.DESC,
                        "createdAt"
                )
        );
    }

    @Override
    public Page<AdmissionEnquiry> getAllEnquiries(Pageable pageable) {

        Pageable sortedPageable = PageRequest.of(
                pageable.getPageNumber(),
                pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "createdAt")
        );

        return repository.findAll(sortedPageable);
    }

    @Override
    public Page<AdmissionEnquiry> searchEnquiries(
            String keyword,
            Pageable pageable) {

        Pageable sortedPageable = PageRequest.of(
                pageable.getPageNumber(),
                pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "createdAt")
        );

        return repository.findAll(
                AdmissionEnquirySpecification.search(keyword),
                sortedPageable
        );
    }

    @Override
    public Page<AdmissionEnquiry> filterEnquiries(
            String keyword,
            String status,
            String dateFilter,
            Pageable pageable) {

        Pageable sortedPageable = PageRequest.of(
                pageable.getPageNumber(),
                pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "createdAt")
        );

        return repository.findAll(
                AdmissionEnquirySpecification.search(keyword)
                        .and(AdmissionEnquirySpecification.hasStatus(status))
                        .and(AdmissionEnquirySpecification.hasDateFilter(dateFilter)),
                sortedPageable
        );
    }


    @Override
    public AdmissionEnquiry updateEnquiryStatus(
            Long id,
            UpdateEnquiryStatusRequest request) {

        AdmissionEnquiry enquiry = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Enquiry not found with id: " + id
                ));

        enquiry.setStatus(request.getStatus());

        return repository.save(enquiry);
    }

    @Override
    @Transactional
    public void deleteEnquiry(Long id) {
        AdmissionEnquiry enquiry = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Enquiry not found with id: " + id
                ));

        repository.delete(enquiry);
    }

}
