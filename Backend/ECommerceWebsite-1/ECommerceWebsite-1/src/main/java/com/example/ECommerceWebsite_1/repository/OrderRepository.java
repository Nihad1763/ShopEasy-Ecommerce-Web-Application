package com.example.ECommerceWebsite_1.repository;

import com.example.ECommerceWebsite_1.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderRepository extends JpaRepository<Order,Integer> {

}
