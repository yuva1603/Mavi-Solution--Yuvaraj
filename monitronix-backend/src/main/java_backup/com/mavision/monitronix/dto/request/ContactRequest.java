package com.mavision.monitronix.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ContactRequest {
    @NotBlank private String fullName;
    @NotBlank @Email private String email;
    private String company;
    private String phone;
    private String subject;
    @NotBlank @Size(min = 10, max = 2000) private String message;
}
