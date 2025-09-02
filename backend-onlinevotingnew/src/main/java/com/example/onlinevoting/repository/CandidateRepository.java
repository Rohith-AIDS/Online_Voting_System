
package com.example.onlinevoting.repository;

import com.example.onlinevoting.model.Candidate;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CandidateRepository extends JpaRepository<Candidate, Long> {
	List<Candidate> findByElectionId(Long electionId);
}
