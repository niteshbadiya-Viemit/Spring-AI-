package com.example.demo.controller;

import com.example.demo.service.AIService;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping
@CrossOrigin(origins = "http://localhost:5173")
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @GetMapping("/ask")
    public String ask(@RequestParam String message) {
        return aiService.askAI(message);
    }
    @GetMapping("/hello")
    public String hello() {
         return "Hello Spring Boot project ";
    }

    @GetMapping("/call")
    public String call() {
        return "this is the call class";
    }
    
}