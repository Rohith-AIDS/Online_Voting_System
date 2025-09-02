
package com.example.onlinevoting.controller;

import com.example.onlinevoting.model.Candidate;
import com.example.onlinevoting.service.CandidateService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins="http://localhost:5173")
@RestController
@RequestMapping("/api/candidates")
@RequiredArgsConstructor
public class CandidateController {
    private final CandidateService candidateService;

    
    
    @GetMapping
    public ResponseEntity<?> list(@RequestParam(required = false) Long electionId) {
        if (electionId != null) {
            return ResponseEntity.ok(candidateService.listByElectionId(electionId));
        }
        return ResponseEntity.ok(candidateService.listAll());
    }


    @PostMapping
    public ResponseEntity<?> add(@RequestBody Candidate c){
        return ResponseEntity.ok(candidateService.add(c));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> get(@PathVariable Long id){
        Candidate c = candidateService.get(id);
        if(c==null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(c);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        candidateService.delete(id);
        return ResponseEntity.ok().build();
    }
}
