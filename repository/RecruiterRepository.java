package com.techgiants.proofoverpedigree.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.techgiants.proofoverpedigree.entity.Recruiter;

public interface RecruiterRepository extends JpaRepository<Recruiter, Long> {

    Optional<Recruiter> findByEmail(String email);

}