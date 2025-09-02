
package com.example.onlinevoting.controller;

import com.example.onlinevoting.dto.AuthRequest;
import com.example.onlinevoting.dto.AuthResponse;
import com.example.onlinevoting.dto.RegisterRequest;
import com.example.onlinevoting.model.User;
import com.example.onlinevoting.service.UserService;
import com.example.onlinevoting.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
@CrossOrigin(origins="http://localhost:5173")
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final UserService userService;
    private final JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req){
        try{
            User u = userService.register(req.getName(), req.getEmail(), req.getPassword());
            return ResponseEntity.ok(u);
        }catch(IllegalArgumentException ex){
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest req){
        return userService.findByEmail(req.getEmail())
                .map(user -> {
                    if(userService.checkPassword(user, req.getPassword())){
                        String token = jwtUtil.generateToken(user.getId(), user.getEmail());
                        return ResponseEntity.ok(new AuthResponse(token, user));
                    }else{
                        return ResponseEntity.status(401).body("Invalid credentials");
                    }
                }).orElse(ResponseEntity.status(401).body("Invalid credentials"));
    }
}
