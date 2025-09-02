package com.example.onlinevoting.service;

import com.example.onlinevoting.model.Vote;
import com.example.onlinevoting.model.User;
import com.example.onlinevoting.model.Candidate;
import com.example.onlinevoting.repository.VoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class VoteService {
    private final VoteRepository voteRepository;

    public Vote castVote(User user, Candidate candidate) {
        // Restriction: Only one vote per user
        if (voteRepository.existsByUser(user)) {
            throw new IllegalStateException("User has already voted");
        }

        Vote vote = Vote.builder()
                .user(user)
                .candidate(candidate)
                .createdAt(Instant.now())
                .build();
        return voteRepository.save(vote);
    }

    public List<Vote> votesForCandidate(Long candidateId) {
        return voteRepository.findByCandidateId(candidateId);
    }
}
