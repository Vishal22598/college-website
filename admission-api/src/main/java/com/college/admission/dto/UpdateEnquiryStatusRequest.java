package com.college.admission.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class UpdateEnquiryStatusRequest {

    @NotBlank(message = "Status is required")
    @Pattern(
            regexp = "NEW|CONTACTED|ADMITTED|REJECTED",
            message = "Status must be NEW, CONTACTED, ADMITTED, or REJECTED"
    )
    private String status;

    public UpdateEnquiryStatusRequest() {
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
