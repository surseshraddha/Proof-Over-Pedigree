package com.techgiants.proofoverpedigree.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.techgiants.proofoverpedigree.dto.LoginRequest;
import com.techgiants.proofoverpedigree.dto.LoginResponse;
import com.techgiants.proofoverpedigree.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    // Candidate Login
    @PostMapping("/candidate/login")
    public ResponseEntity<LoginResponse> candidateLogin(
            @RequestBody LoginRequest request) {

        return ResponseEntity.ok(
                authService.loginCandidate(request)
        );
    }

    // Recruiter Login
    @PostMapping("/recruiter/login")
    public ResponseEntity<LoginResponse> recruiterLogin(
            @RequestBody LoginRequest request) {

        return ResponseEntity.ok(
                authService.loginRecruiter(request)
        );
    }
}