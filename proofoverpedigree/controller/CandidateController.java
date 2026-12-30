
package com.techgiants.proofoverpedigree.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.techgiants.proofoverpedigree.entity.Candidate;
import com.techgiants.proofoverpedigree.service.CandidateService;

@RestController
@RequestMapping("/api/candidate")
public class CandidateController {

    @Autowired
    private CandidateService candidateService;

    // Welcome
    @GetMapping
    public String getCandidate() {
        return "Welcome to Proof Over Pedigree - Candidate Portal!";
    }

    // Register Candidate with Duplicate Email Handling
    @PostMapping("/register")
    public ResponseEntity<?> registerCandidate(@RequestBody Candidate candidate) {

        try {
            Candidate savedCandidate =
                    candidateService.registerCandidate(candidate);

            return ResponseEntity.ok(savedCandidate);

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }

    // Get All Candidates
    @GetMapping("/all")
    public List<Candidate> getAllCandidates() {
        return candidateService.getAllCandidates();
    }

    // Get Candidate By ID
    @GetMapping("/{id}")
    public ResponseEntity<Candidate> getCandidateById(@PathVariable Long id) {

        return candidateService.getCandidateById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update Candidate
    @PutMapping("/update/{id}")
    public ResponseEntity<Candidate> updateCandidate(
            @PathVariable Long id,
            @RequestBody Candidate candidate) {

        return candidateService.updateCandidate(id, candidate)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete Candidate
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteCandidate(@PathVariable Long id) {

        boolean deleted = candidateService.deleteCandidate(id);

        if (deleted) {
            return ResponseEntity.ok("Candidate deleted successfully!");
        }

        return ResponseEntity.notFound().build();
    }
}
