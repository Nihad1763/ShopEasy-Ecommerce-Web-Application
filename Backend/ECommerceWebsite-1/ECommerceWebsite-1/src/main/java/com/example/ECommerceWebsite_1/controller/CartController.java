package com.example.ECommerceWebsite_1.controller;

import com.example.ECommerceWebsite_1.model.Cart;
import com.example.ECommerceWebsite_1.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5500")
public class CartController {

    @Autowired
    CartService cartService;

    @GetMapping("/cart")
    public List<Cart> getAllCartItems() {
        return cartService.getAllCartItems();
    }

    @GetMapping("/cart/{id}")
    public Cart getCartItemById(@PathVariable int id) {
        return cartService.getCartItemById(id);
    }

    @PostMapping("/cart")
    public String addToCart(@RequestBody Cart cart) {
        cartService.addToCart(cart);
        return "Product Added To Cart Successfully";
    }

    @PutMapping("/cart")
    public String updateCart(@RequestBody Cart cart) {
        cartService.updateCart(cart);
        return "Cart Updated Successfully";
    }

    @DeleteMapping("/cart/{id}")
    public String deleteCartItem(@PathVariable int id) {
        cartService.deleteCartItem(id);
        return "Cart Item Deleted Successfully";
    }

    @DeleteMapping("/cart")
    public String clearCart() {
        cartService.clearCart();
        return "Cart Cleared Successfully";
    }

}