
package com.techgiants.proofoverpedigree.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.techgiants.proofoverpedigree.repository.CandidateRepository;
import com.techgiants.proofoverpedigree.entity.Candidate;

@Service
public class CandidateService {

    @Autowired
    private CandidateRepository candidateRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Register Candidate with Duplicate Email Check
    public Candidate registerCandidate(Candidate candidate) {

        Optional<Candidate> existingCandidate =
                candidateRepository.findByEmail(candidate.getEmail());

        if (existingCandidate.isPresent()) {
            throw new RuntimeException("Email already registered!");
        }

        String encodedPassword =
                passwordEncoder.encode(candidate.getPassword());

        candidate.setPassword(encodedPassword);

        return candidateRepository.save(candidate);
    }

    // Get All Candidates
    public List<Candidate> getAllCandidates() {
        return candidateRepository.findAll();
    }

    // Get Candidate By ID
    public Optional<Candidate> getCandidateById(Long id) {
        return candidateRepository.findById(id);
    }

    // Update Candidate
    public Optional<Candidate> updateCandidate(Long id, Candidate updatedCandidate) {

        return candidateRepository.findById(id).map(candidate -> {

            candidate.setFullName(updatedCandidate.getFullName());

            candidate.setEmail(updatedCandidate.getEmail());

            if (updatedCandidate.getPassword() != null &&
                    !updatedCandidate.getPassword().isEmpty()) {

                candidate.setPassword(
                        passwordEncoder.encode(updatedCandidate.getPassword())
                );
            }

            candidate.setSkills(updatedCandidate.getSkills());

            return candidateRepository.save(candidate);
        });
    }

    // Delete Candidate
    public boolean deleteCandidate(Long id) {

        if (candidateRepository.existsById(id)) {
            candidateRepository.deleteById(id);
            return true;
        }

        return false;
    }
}
