
package com.example.onlinevoting.service;

import com.example.onlinevoting.model.Candidate;
import com.example.onlinevoting.repository.CandidateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CandidateService {
    private final CandidateRepository candidateRepository;
    public List<Candidate> listByElectionId(Long electionId) {
        return candidateRepository.findByElectionId(electionId);
    }

    public List<Candidate> listAll(){ return candidateRepository.findAll(); }
    public Candidate add(Candidate c){ return candidateRepository.save(c); }
    public void delete(Long id){ candidateRepository.deleteById(id); }
    public Candidate get(Long id){ return candidateRepository.findById(id).orElse(null); }
}
