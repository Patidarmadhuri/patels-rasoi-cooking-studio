package com.example.rasoi;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * Main class for the Patel’s Rasoi backend.
 *
 * <p>Scheduling is enabled to potentially trigger periodic tasks, such as
 * sending reminder emails for upcoming classes.</p>
 */
@SpringBootApplication
@EnableScheduling
public class RasoiApplication {
    public static void main(String[] args) {
        SpringApplication.run(RasoiApplication.class, args);
    }
}