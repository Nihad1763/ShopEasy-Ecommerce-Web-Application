package com.example.ECommerceWebsite_1.controller;

import com.example.ECommerceWebsite_1.model.Product;
import com.example.ECommerceWebsite_1.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5500")
public class ProductController {

    @Autowired
    ProductService productService;

    @GetMapping("/products")
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/products/{id}")
    public Product getProductById(@PathVariable int id) {
        return productService.getProductById(id);
    }

    @PostMapping("/products")
    public String addProduct(@RequestBody Product product) {
        productService.addProduct(product);
        return "Product Added Successfully";
    }

    @PutMapping("/products")
    public String updateProduct(@RequestBody Product product) {
        productService.updateProduct(product);
        return "Product Updated Successfully";
    }

    @DeleteMapping("/products/{id}")
    public String deleteProduct(@PathVariable int id) {
        productService.deleteProduct(id);
        return "Product Deleted Successfully";
    }

    @DeleteMapping("/products")
    public String deleteAllProducts() {
        productService.deleteAllProducts();
        return "All Products Deleted Successfully";
    }

}
