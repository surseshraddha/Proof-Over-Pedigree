package com.techgiants.proofoverpedigree.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.techgiants.proofoverpedigree.dto.LoginRequest;
import com.techgiants.proofoverpedigree.dto.LoginResponse;
import com.techgiants.proofoverpedigree.entity.Candidate;
import com.techgiants.proofoverpedigree.entity.Recruiter;
import com.techgiants.proofoverpedigree.repository.CandidateRepository;
import com.techgiants.proofoverpedigree.repository.RecruiterRepository;

@Service
public class AuthService {

    @Autowired
    private CandidateRepository candidateRepository;

    @Autowired
    private RecruiterRepository recruiterRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Candidate Login
    public LoginResponse loginCandidate(LoginRequest request) {

        Candidate candidate = candidateRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if (!passwordEncoder.matches(
                request.getPassword(), candidate.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        return new LoginResponse(
                "Candidate login successful!",
                candidate.getId(),
                candidate.getEmail(),
                "CANDIDATE"
        );
    }

    // Recruiter Login
    public LoginResponse loginRecruiter(LoginRequest request) {

        Recruiter recruiter = recruiterRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if (!passwordEncoder.matches(
                request.getPassword(), recruiter.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        return new LoginResponse(
                "Recruiter login successful!",
                recruiter.getId(),
                recruiter.getEmail(),
                "RECRUITER"
        );
    }
}