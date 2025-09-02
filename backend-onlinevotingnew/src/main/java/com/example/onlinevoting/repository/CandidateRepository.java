
package com.example.onlinevoting.repository;

import com.example.onlinevoting.model.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CandidateRepository extends JpaRepository<Candidate, Long> {
}
