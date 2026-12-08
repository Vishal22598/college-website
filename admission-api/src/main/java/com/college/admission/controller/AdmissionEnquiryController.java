
package com.college.admission.controller;

import com.college.admission.dto.AdmissionEnquiryRequest;
import com.college.admission.dto.UpdateEnquiryStatusRequest;
import com.college.admission.entity.AdmissionEnquiry;
import com.college.admission.service.AdmissionEnquiryService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;

@RestController
@RequestMapping("/api/admission-enquiries")
@CrossOrigin(origins = "http://localhost:3000")
public class AdmissionEnquiryController {

    private final AdmissionEnquiryService service;

    public AdmissionEnquiryController(AdmissionEnquiryService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> createEnquiry(
            @Valid @RequestBody AdmissionEnquiryRequest request) {

        service.createEnquiry(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Map.of(
                        "message",
                        "Admission enquiry submitted successfully"
                ));
    }

    @GetMapping
    public ResponseEntity<List<AdmissionEnquiry>> getAllEnquiries() {
        return ResponseEntity.ok(service.getAllEnquiries());
    }

    @GetMapping("/paged")
    public ResponseEntity<Page<AdmissionEnquiry>> getPagedEnquiries(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);

        return ResponseEntity.ok(service.getAllEnquiries(pageable));
    }

    @GetMapping("/search")
    public ResponseEntity<Page<AdmissionEnquiry>> searchEnquiries(
            @RequestParam(defaultValue = "") String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);

        return ResponseEntity.ok(
                service.searchEnquiries(keyword, pageable)
        );
    }

    @GetMapping("/filter")
    public ResponseEntity<Page<AdmissionEnquiry>> filterEnquiries(
            @RequestParam(defaultValue = "") String keyword,
            @RequestParam(defaultValue = "ALL") String status,
            @RequestParam(required = false, defaultValue = "ALL") String dateFilter,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);

        return ResponseEntity.ok(
                service.filterEnquiries(keyword, status, dateFilter, pageable)
        );
    }


    @PatchMapping("/{id}/status")
    public ResponseEntity<AdmissionEnquiry> updateEnquiryStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateEnquiryStatusRequest request) {

        AdmissionEnquiry updated =
                service.updateEnquiryStatus(id, request);

        return ResponseEntity.ok(updated);
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteEnquiry(
            @PathVariable Long id) {

        service.deleteEnquiry(id);

        return ResponseEntity.ok(
                Map.of("message", "Admission enquiry deleted successfully")
        );
    }


}
