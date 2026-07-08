package com.example.ECommerceWebsite_1.controller;

import com.example.ECommerceWebsite_1.model.User;
import com.example.ECommerceWebsite_1.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5500")
public class UserController {

    @Autowired
    UserService userService;

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/users/{id}")
    public User getUserById(@PathVariable int id) {
        return userService.getUserById(id);
    }

    @PostMapping("/users")
    public String addUser(@RequestBody User user) {
        userService.addUser(user);
        return "User Registered Successfully";
    }

    @PutMapping("/users")
    public String updateUser(@RequestBody User user) {
        userService.updateUser(user);
        return "User Updated Successfully";
    }

    @DeleteMapping("/users/{id}")
    public String deleteUser(@PathVariable int id) {
        userService.deleteUser(id);
        return "User Deleted Successfully";
    }

    @DeleteMapping("/users")
    public String deleteAllUsers() {
        userService.deleteAllUsers();
        return "All Users Deleted Successfully";
    }

}
