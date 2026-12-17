package com.auth_nov.service;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import org.springframework.stereotype.Service;

import java.util.Date;

@Service
public class JWTService {

    private static final String SECRET_KEY="my-super-secret-key";
    private static final long EXPIRATION_TIME=864000000;

    public String generateToken(String username, String role, String email) {
        return JWT.create()
                .withSubject(username)
                .withClaim("role", role)
                .withClaim("email", email)
                .withIssuedAt(new Date())
                .withExpiresAt(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .sign(Algorithm.HMAC256(SECRET_KEY));
    }


    public String ValidateTokenAndRetrieveSubject(String token){

    return JWT.require(Algorithm.HMAC256(SECRET_KEY))
            .build()
            .verify(token)
            .getSubject();
    }

}
