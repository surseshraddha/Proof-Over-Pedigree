
package com.techgiants.proofoverpedigree.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.techgiants.proofoverpedigree.entity.Recruiter;
import com.techgiants.proofoverpedigree.repository.RecruiterRepository;

@Service
public class RecruiterService {

    @Autowired
    private RecruiterRepository recruiterRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Register Recruiter with Duplicate Email Check
    public Recruiter registerRecruiter(Recruiter recruiter) {

        Optional<Recruiter> existingRecruiter =
                recruiterRepository.findByEmail(recruiter.getEmail());

        if (existingRecruiter.isPresent()) {
            throw new RuntimeException("Email already registered!");
        }

        String encodedPassword =
                passwordEncoder.encode(recruiter.getPassword());

        recruiter.setPassword(encodedPassword);

        return recruiterRepository.save(recruiter);
    }

    // Get All Recruiters
    public List<Recruiter> getAllRecruiters() {
        return recruiterRepository.findAll();
    }

    // Get Recruiter By ID
    public Optional<Recruiter> getRecruiterById(Long id) {
        return recruiterRepository.findById(id);
    }

    // Delete Recruiter
    public boolean deleteRecruiter(Long id) {

        if (recruiterRepository.existsById(id)) {
            recruiterRepository.deleteById(id);
            return true;
        }

        return false;
    }
}
