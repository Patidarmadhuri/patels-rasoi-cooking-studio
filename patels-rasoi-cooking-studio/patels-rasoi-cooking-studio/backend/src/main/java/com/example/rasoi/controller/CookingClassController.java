package com.example.rasoi.controller;

import com.example.rasoi.entity.CookingClass;
import com.example.rasoi.service.CookingClassService;
import com.example.rasoi.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.util.List;

@RestController
@RequestMapping("/api/classes")
@CrossOrigin(origins = "*")
public class CookingClassController {
    private final CookingClassService service;
    private final NotificationService notificationService;
    public CookingClassController(CookingClassService service, NotificationService notificationService) {
        this.service = service;
        this.notificationService = notificationService;
    }
    @GetMapping
    public List<CookingClass> listUpcoming() {
        return service.upcoming();
    }
    @PostMapping
    public ResponseEntity<CookingClass> create(@RequestBody CookingClass cc) {
        return ResponseEntity.ok(service.save(cc));
    }
    /**
     * Subscribe to a server‑sent events stream of new cooking classes.
     */
    @GetMapping("/stream")
    public SseEmitter stream() {
        return notificationService.subscribe();
    }
}