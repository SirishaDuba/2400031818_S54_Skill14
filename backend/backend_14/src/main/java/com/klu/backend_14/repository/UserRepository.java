package com.klu.backend_14.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import com.klu.backend_14.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByUsername(String username);
}