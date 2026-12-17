package com.auth_nov.controller;


import com.auth_nov.dto.LoginDto;
import com.auth_nov.dto.ChangePasswordDto;
import com.auth_nov.dto.ResponseDto;
import com.auth_nov.dto.Userdto;
import com.auth_nov.entity.User;
import com.auth_nov.repository.UserRepository;
import com.auth_nov.service.JWTService;
import com.auth_nov.service.UserServiceImpl;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class authController {

    private UserServiceImpl userService;
    private UserRepository userRepository;
    private AuthenticationManager authenticationManager;
    private JWTService  jwtService;

    public authController(UserServiceImpl userService, UserRepository userRepository, AuthenticationManager authenticationManager, JWTService jwtService) {
        this.userService = userService;
        this.userRepository = userRepository;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @PostMapping("/store_signup")

    public ResponseEntity<ResponseDto<String>> patientSignup(@RequestBody Userdto userdto) {
        ResponseDto<String> responseDto = new ResponseDto();

        if (userRepository.existsByEmail(userdto.getEmail())) {
            responseDto.setMessage("Email Already Exists");
            responseDto.setStatus(500);
            responseDto.setData("error");
            return new ResponseEntity<>(responseDto, HttpStatus.INTERNAL_SERVER_ERROR);
        }


        if (userRepository.existsByUsername(userdto.getUsername())) {
            responseDto.setMessage("Username Already Exists");
            responseDto.setStatus(500);
            responseDto.setData("error");
            return new ResponseEntity<>(responseDto, HttpStatus.INTERNAL_SERVER_ERROR);
        }
         userdto.setRole("STORE");
        userService.addUser(userdto);
        responseDto.setMessage("Data saved successfully");
        responseDto.setStatus(201);
        responseDto.setData("Done");
        return new ResponseEntity<>(responseDto, HttpStatus.CREATED);
    }

    @PostMapping("/customer_signup")

    public ResponseEntity<ResponseDto<String>> doctorSignup(@RequestBody Userdto userdto) {
        ResponseDto<String> responseDto = new ResponseDto();

        if (userRepository.existsByEmail(userdto.getEmail())) {
            responseDto.setMessage("Email Already Exists");
            responseDto.setStatus(500);
            responseDto.setData("error");
            return new ResponseEntity<>(responseDto, HttpStatus.INTERNAL_SERVER_ERROR);
        }


        if (userRepository.existsByUsername(userdto.getUsername())) {
            responseDto.setMessage("Username Already Exists");
            responseDto.setStatus(500);
            responseDto.setData("error");
            return new ResponseEntity<>(responseDto, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        userdto.setRole("CUSTOMER");
        userService.addUser(userdto);
        responseDto.setMessage("Data saved successfully");
        responseDto.setStatus(201);
        responseDto.setData("Done");
        return new ResponseEntity<>(responseDto, HttpStatus.CREATED);
    }

    @PostMapping("/login")

    public ResponseEntity<ResponseDto<String>> login(@RequestBody LoginDto logindto) {

        System.out.println("Login API Called");
        ResponseDto<String> responseDto = new ResponseDto();
        UsernamePasswordAuthenticationToken     usernamePasswordAuthenticationToken = new UsernamePasswordAuthenticationToken(
                logindto.getUsername(), logindto.getPassword());

        Authentication authentication = authenticationManager.authenticate(usernamePasswordAuthenticationToken);
        if(authentication.isAuthenticated()) {
            User user = userRepository.findByUsername(logindto.getUsername());
            String token = jwtService.generateToken(
                    user.getUsername(),
                    user.getRole(),
                    user.getEmail()
            );

            responseDto.setStatus(200);
            responseDto.setData(token);
            responseDto.setMessage("Login Success");


            return new  ResponseEntity<>(responseDto, HttpStatusCode.valueOf(responseDto.getStatus()));
        }
        responseDto.setStatus(401);
        responseDto.setData("error");
        return new ResponseEntity<>(responseDto, HttpStatus.UNAUTHORIZED);

       }

    @GetMapping("/get-user")
    public User getUser(@RequestParam String username) {
        return userRepository.findByUsername(username);
    }


    @PutMapping("/change-password")
    public ResponseEntity<ResponseDto<String>> changePassword(
            @RequestBody ChangePasswordDto dto,
            Authentication authentication) {

        ResponseDto<String> responseDto = new ResponseDto<>();

        try {
            String username = authentication.getName();

            userService.changePassword(
                    username,
                    dto.getCurrentPassword(),
                    dto.getNewPassword(),
                    dto.getConfirmNewPassword()
            );

            responseDto.setStatus(200);
            responseDto.setMessage("Password changed successfully.");
            responseDto.setData("success");

            return ResponseEntity.ok(responseDto);

        } catch (IllegalArgumentException e) {

            responseDto.setStatus(400);
            responseDto.setMessage(e.getMessage());
            responseDto.setData("error");

            return ResponseEntity.badRequest().body(responseDto);
        }
    }
}