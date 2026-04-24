package com.example.rasoi.service;

import com.example.rasoi.entity.Booking;
import com.example.rasoi.entity.CookingClass;
import com.example.rasoi.repository.BookingRepository;
import com.example.rasoi.repository.CookingClassRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BookingService {
    private final BookingRepository bookingRepository;
    private final CookingClassRepository classRepository;
    public BookingService(BookingRepository bookingRepository, CookingClassRepository classRepository) {
        this.bookingRepository = bookingRepository;
        this.classRepository = classRepository;
    }
    @Transactional
    public Booking book(Long classId, String name, String email, int numberOfPeople, String message) {
        CookingClass cc = classRepository.findById(classId).orElseThrow();
        // In a real application we would check availability and decrement seats; omitted here.
        Booking booking = new Booking();
        booking.setCookingClass(cc);
        booking.setName(name);
        booking.setEmail(email);
        booking.setNumberOfPeople(numberOfPeople);
        booking.setMessage(message);
        return bookingRepository.save(booking);
    }
}