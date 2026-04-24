package com.example.rasoi.repository;

import com.example.rasoi.entity.CookingClass;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CookingClassRepository extends JpaRepository<CookingClass, Long> {
    List<CookingClass> findByDateTimeAfterOrderByDateTimeAsc(LocalDateTime now);
}