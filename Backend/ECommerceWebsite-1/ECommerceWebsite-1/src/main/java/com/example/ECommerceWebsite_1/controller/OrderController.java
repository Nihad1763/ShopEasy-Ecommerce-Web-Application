package com.example.ECommerceWebsite_1.controller;

import com.example.ECommerceWebsite_1.model.Order;
import com.example.ECommerceWebsite_1.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5500")
public class OrderController {

    @Autowired
    OrderService orderService;

    @GetMapping("/orders")
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    @GetMapping("/orders/{id}")
    public Order getOrderById(@PathVariable int id) {
        return orderService.getOrderById(id);
    }

    @PostMapping("/orders")
    public String placeOrder(@RequestBody Order order) {
        orderService.placeOrder(order);
        return "Order Placed Successfully";
    }

    @PutMapping("/orders")
    public String updateOrder(@RequestBody Order order) {
        orderService.updateOrder(order);
        return "Order Updated Successfully";
    }

    @DeleteMapping("/orders/{id}")
    public String deleteOrder(@PathVariable int id) {
        orderService.deleteOrder(id);
        return "Order Deleted Successfully";
    }

    @DeleteMapping("/orders")
    public String deleteAllOrders() {
        orderService.deleteAllOrders();
        return "All Orders Deleted Successfully";
    }

}