package com.hari.demo.service;

import com.hari.demo.model.*;
import com.hari.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public User signup(User user) {
        return userRepository.save(user);
    }

    @Override
    public User signupFromDTO(UserDTO userDTO) {
        User user;
        
        if ("MENTOR".equals(userDTO.getRole())) {
            user = new Mentor(userDTO.getUsername(), userDTO.getEmail(), userDTO.getPassword());
        } else if ("ADMIN".equals(userDTO.getRole())) {
            user = new Admin(userDTO.getUsername(), userDTO.getEmail(), userDTO.getPassword());
        } else {
            user = new Student(userDTO.getUsername(), userDTO.getEmail(), userDTO.getPassword());
        }
        
        return userRepository.save(user);
    }

    @Override
    public User login(String username, String password) {
        User user = userRepository.findByUsername(username);

        if (user != null && user.getPassword().equals(password)) {
            return user;
        }

        return null; // Login failed
    }

    @Override
    public User loginFromDTO(UserDTO userDTO) {
        // allow login using either username or email
        String identifier = userDTO.getUsername();
        User user = userRepository.findByUsername(identifier);
        if (user == null) {
            user = userRepository.findByEmail(identifier);
        }

        if (user != null && user.getPassword().equals(userDTO.getPassword())) {
            return user;
        }

        return null; // Login failed
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User updateUser(Long id, User updatedUser) {
        return userRepository.findById(id)
                .map(existingUser -> {
                    existingUser.setUsername(updatedUser.getUsername());
                    existingUser.setEmail(updatedUser.getEmail());
                    existingUser.setPassword(updatedUser.getPassword());
                    return userRepository.save(existingUser);
                })
                .orElse(null);
    }

    @Override
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
