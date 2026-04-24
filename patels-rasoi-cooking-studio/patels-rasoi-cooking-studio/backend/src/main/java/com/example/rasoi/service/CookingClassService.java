package com.example.rasoi.service;

import com.example.rasoi.entity.CookingClass;
import com.example.rasoi.repository.CookingClassRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CookingClassService {
    private final CookingClassRepository repository;
    private final NotificationService notificationService;
    public CookingClassService(CookingClassRepository repository, NotificationService notificationService) {
        this.repository = repository;
        this.notificationService = notificationService;
    }
    public List<CookingClass> upcoming() {
        return repository.findByDateTimeAfterOrderByDateTimeAsc(LocalDateTime.now());
    }
    public CookingClass save(CookingClass cc) {
        CookingClass saved = repository.save(cc);
        notificationService.notifyNewClass(saved);
        return saved;
    }
}