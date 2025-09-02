package com.example.onlinevoting.controller;

import com.example.onlinevoting.model.Candidate;
import com.example.onlinevoting.repository.VoteRepository;
import com.example.onlinevoting.service.CandidateService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/results")
@RequiredArgsConstructor
public class ResultsController {

    private final VoteRepository voteRepository;
    private final CandidateService candidateService;

    @GetMapping
    public List<Map<String, Object>> results(@RequestParam(required = false) Long electionId) {
        List<Candidate> candidates;

        if (electionId != null) {
            candidates = candidateService.listByElectionId(electionId);
        } else {
            candidates = candidateService.listAll();
        }

        return candidates.stream().map(c -> {
            int votes = voteRepository.findByCandidateId(c.getId()).size();
            Map<String, Object> m = new HashMap<>();
            m.put("candidateId", c.getId());
            m.put("candidateName", c.getName());
            m.put("votes", votes);
            return m;
        }).collect(Collectors.toList());
    
    }
}
