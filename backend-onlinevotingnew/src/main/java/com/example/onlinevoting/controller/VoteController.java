package com.example.onlinevoting.controller;

import com.example.onlinevoting.dto.VoteRequest;
import com.example.onlinevoting.model.Candidate;
import com.example.onlinevoting.model.User;
import com.example.onlinevoting.service.CandidateService;
import com.example.onlinevoting.service.UserService;
import com.example.onlinevoting.service.VoteService;
import com.example.onlinevoting.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/votes")
@RequiredArgsConstructor
public class VoteController {
    private final VoteService voteService;
    private final UserService userService;
    private final CandidateService candidateService;
    private final JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<?> castVote(@RequestHeader(value = "Authorization", required = false) String auth,
                                      @RequestBody VoteRequest request) {
        System.out.println("Authorization header: " + auth);

        Long candidateId = request.getCandidateId();
        Candidate candidate = candidateService.get(candidateId);
        if (candidate == null) {
            System.out.println("Candidate not found: " + candidateId);
            return ResponseEntity.badRequest().body("Invalid candidate");
        }

        User user = null;
        if (auth != null && auth.startsWith("Bearer ")) {
            String token = auth.substring(7);
            System.out.println("Token: " + token);
            Long userId = jwtUtil.parseUserId(token);
            System.out.println("Parsed userId: " + userId);
            if (userId != null) {
                user = userService.findById(userId).orElse(null);
                System.out.println("User found: " + (user != null));
            }
        }

        if (user == null) {
            System.out.println("User is null. Returning 401.");
            return ResponseEntity.status(401).body("Authentication required to vote");
        }

        try {
            voteService.castVote(user, candidate);
            return ResponseEntity.ok("Voted");
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
