package com.auth_nov.service;

import com.auth_nov.dto.Userdto;
import com.auth_nov.entity.User;
import com.auth_nov.repository.UserRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {


private PasswordEncoder passwordEncoder;
 private UserRepository userRepository;

    public UserServiceImpl(PasswordEncoder passwordEncoder, UserRepository userRepository) {
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
    }

    @Override
    public Userdto addUser(Userdto userdto) {

        User user=new User();
        BeanUtils.copyProperties(userdto,user);
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        User saved = userRepository.save(user);

        Userdto userdto1=new Userdto();
        BeanUtils.copyProperties(saved,userdto1);
        return userdto1;
    }

    @Override
    public void changePassword(
            String username,
            String currentPassword,
            String newPassword,
            String confirmNewPassword) {

        User user = userRepository.findByUsername(username);

        if (user == null) {
            throw new IllegalArgumentException("User not found.");
        }

        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new IllegalArgumentException("Current password is incorrect.");
        }

        if (newPassword == null || newPassword.trim().isEmpty()) {
            throw new IllegalArgumentException("New password cannot be empty.");
        }

        if (newPassword.equals(currentPassword)) {
            throw new IllegalArgumentException(
                    "New password must be different from current password."
            );
        }

        if (!newPassword.equals(confirmNewPassword)) {
            throw new IllegalArgumentException(
                    "New password and confirm password do not match."
            );
        }

        user.setPassword(passwordEncoder.encode(newPassword));

        userRepository.save(user);
    }
}
