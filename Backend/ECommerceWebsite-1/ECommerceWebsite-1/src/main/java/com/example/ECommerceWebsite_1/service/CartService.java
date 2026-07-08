package com.example.ECommerceWebsite_1.service;

import com.example.ECommerceWebsite_1.model.Cart;
import com.example.ECommerceWebsite_1.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    @Autowired
    CartRepository cartRepository;

    public List<Cart> getAllCartItems() {
        return cartRepository.findAll();
    }

    public Cart getCartItemById(int id) {
        return cartRepository.findById(id).orElse(null);
    }

    public void addToCart(Cart cart) {
        cartRepository.save(cart);
    }

    public void updateCart(Cart cart) {
        cartRepository.save(cart);
    }

    public void deleteCartItem(int id) {
        cartRepository.deleteById(id);
    }

    public void clearCart() {
        cartRepository.deleteAll();
    }

}