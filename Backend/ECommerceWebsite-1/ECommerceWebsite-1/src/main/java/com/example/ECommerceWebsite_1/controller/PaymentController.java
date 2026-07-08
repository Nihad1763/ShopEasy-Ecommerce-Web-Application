package com.example.ECommerceWebsite_1.controller;

import com.example.ECommerceWebsite_1.model.Payment;
import com.example.ECommerceWebsite_1.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5500")
public class PaymentController {

    @Autowired
    PaymentService paymentService;

    @GetMapping("/payments")
    public List<Payment> getAllPayments() {
        return paymentService.getAllPayments();
    }

    @GetMapping("/payments/{id}")
    public Payment getPaymentById(@PathVariable int id) {
        return paymentService.getPaymentById(id);
    }

    @PostMapping("/payments")
    public String processPayment(@RequestBody Payment payment) {
        paymentService.processPayment(payment);
        return "Payment Processed Successfully";
    }

    @PutMapping("/payments")
    public String updatePayment(@RequestBody Payment payment) {
        paymentService.updatePayment(payment);
        return "Payment Updated Successfully";
    }

    @DeleteMapping("/payments/{id}")
    public String deletePayment(@PathVariable int id) {
        paymentService.deletePayment(id);
        return "Payment Deleted Successfully";
    }

    @DeleteMapping("/payments")
    public String deleteAllPayments() {
        paymentService.deleteAllPayments();
        return "All Payments Deleted Successfully";
    }

}