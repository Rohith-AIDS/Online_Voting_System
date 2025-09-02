
package com.example.onlinevoting.repository;

import com.example.onlinevoting.model.User;
import com.example.onlinevoting.model.Vote;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface VoteRepository extends JpaRepository<Vote, Long> {
    List<Vote> findByCandidateId(Long candidateId);
    boolean existsByUser(User user);
}
