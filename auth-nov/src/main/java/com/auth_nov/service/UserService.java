package com.auth_nov.service;

import com.auth_nov.dto.Userdto;

public interface UserService {

    public Userdto addUser(Userdto userdto);

    void changePassword(
            String username,
            String currentPassword,
            String newPassword,
            String confirmNewPassword
    );
}
