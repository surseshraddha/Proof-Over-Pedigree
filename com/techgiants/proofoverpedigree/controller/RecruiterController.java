
package com.techgiants.proofoverpedigree.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.techgiants.proofoverpedigree.entity.Recruiter;
import com.techgiants.proofoverpedigree.service.RecruiterService;

@RestController
@RequestMapping("/api/recruiter")
public class RecruiterController {

    @Autowired
    private RecruiterService recruiterService;

    // Welcome
    @GetMapping
    public String getRecruiter() {
        return "Welcome to Proof Over Pedigree - Recruiter Portal!";
    }

    // Register Recruiter with Duplicate Email Handling
    @PostMapping("/register")
    public ResponseEntity<?> registerRecruiter(@RequestBody Recruiter recruiter) {

        try {
            Recruiter savedRecruiter =
                    recruiterService.registerRecruiter(recruiter);

            return ResponseEntity.ok(savedRecruiter);

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }

    // Get All Recruiters
    @GetMapping("/all")
    public List<Recruiter> getAllRecruiters() {
        return recruiterService.getAllRecruiters();
    }

    // Get Recruiter By ID
    @GetMapping("/{id}")
    public ResponseEntity<Recruiter> getRecruiterById(@PathVariable Long id) {

        return recruiterService.getRecruiterById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete Recruiter
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteRecruiter(@PathVariable Long id) {

        boolean deleted = recruiterService.deleteRecruiter(id);

        if (deleted) {
            return ResponseEntity.ok("Recruiter deleted successfully!");
        }

        return ResponseEntity.notFound().build();
    }
}
