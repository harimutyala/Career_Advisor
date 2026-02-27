package com.hari.demo.service;

import com.hari.demo.model.User;
import com.hari.demo.model.UserDTO;
import java.util.List;

public interface UserService {

    User signup(User user);

    User signupFromDTO(UserDTO userDTO);

    User login(String username, String password);

    User loginFromDTO(UserDTO userDTO);

    List<User> getAllUsers();

    User updateUser(Long id, User updatedUser);

    void deleteUser(Long id);
}
