package com.college.admission.specification;

import com.college.admission.entity.AdmissionEnquiry;
import org.springframework.data.jpa.domain.Specification;
import java.time.LocalDateTime;
import java.time.ZoneId;

public class AdmissionEnquirySpecification {

    public static Specification<AdmissionEnquiry> search(String keyword) {

        return (root, query, criteriaBuilder) -> {

            if (keyword == null || keyword.trim().isEmpty()) {
                return criteriaBuilder.conjunction();
            }

            String searchKeyword = "%" + keyword.trim().toLowerCase() + "%";

            return criteriaBuilder.or(
                    criteriaBuilder.like(
                            criteriaBuilder.lower(root.get("fullName")),
                            searchKeyword
                    ),
                    criteriaBuilder.like(
                            criteriaBuilder.lower(root.get("email")),
                            searchKeyword
                    ),
                    criteriaBuilder.like(
                            criteriaBuilder.lower(root.get("course")),
                            searchKeyword
                    ),
                    criteriaBuilder.like(
                            criteriaBuilder.lower(root.get("subject")),
                            searchKeyword
                    )
            );
        };
    }

    public static Specification<AdmissionEnquiry> hasStatus(String status) {

        return (root, query, criteriaBuilder) -> {

            if (status == null || status.equalsIgnoreCase("ALL")
                    || status.trim().isEmpty()) {
                return criteriaBuilder.conjunction();
            }

            return criteriaBuilder.equal(
                    criteriaBuilder.upper(root.get("status")),
                    status.trim().toUpperCase()
            );
        };
    }

    public static Specification<AdmissionEnquiry> hasDateFilter(String dateFilter) {

        return (root, query, criteriaBuilder) -> {

            if (dateFilter == null || dateFilter.equalsIgnoreCase("ALL")
                    || dateFilter.trim().isEmpty()) {
                return criteriaBuilder.conjunction();
            }

            LocalDateTime now = LocalDateTime.now(
                    ZoneId.of("Asia/Kolkata")
            );

            LocalDateTime startDate;

            switch (dateFilter.toUpperCase()) {

                case "TODAY":
                    startDate = now.toLocalDate().atStartOfDay();
                    break;

                case "7_DAYS":
                    startDate = now.minusDays(7);
                    break;

                case "30_DAYS":
                    startDate = now.minusDays(30);
                    break;

                default:
                    return criteriaBuilder.conjunction();
            }

            return criteriaBuilder.and(
                    criteriaBuilder.greaterThanOrEqualTo(
                            root.get("createdAt"), startDate
                    ),
                    criteriaBuilder.lessThanOrEqualTo(
                            root.get("createdAt"), now
                    )
            );
        };
    }
}