package com.example.rasoi.controller;

import com.example.rasoi.entity.Booking;
import com.example.rasoi.service.BookingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {
    private final BookingService bookingService;
    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }
    @PostMapping
    public ResponseEntity<Booking> book(@RequestParam Long classId,
                                        @RequestParam String name,
                                        @RequestParam String email,
                                        @RequestParam int people,
                                        @RequestParam(required = false) String message) {
        Booking booking = bookingService.book(classId, name, email, people, message);
        return ResponseEntity.ok(booking);
    }
}