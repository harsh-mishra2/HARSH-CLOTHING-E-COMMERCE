package com.auth_nov.service;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

@Component
public class JWTFilter extends OncePerRequestFilter {

    private JWTService jwtService;
    private CustomerUserDetailsService  customerUserDetailsService;

    public JWTFilter(JWTService jwtService, CustomerUserDetailsService customerUserDetailsService) {
        this.jwtService = jwtService;
        this.customerUserDetailsService = customerUserDetailsService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        String token = request.getHeader("Authorization");
        if(token!= null && token.startsWith("Bearer ") ){
          String  rawtoken = token.substring(7);
            String username = jwtService.ValidateTokenAndRetrieveSubject(rawtoken);
             if(username!=null  && SecurityContextHolder.getContext().getAuthentication() == null){
                 var userDetails = customerUserDetailsService.loadUserByUsername(username);
               var authToken=    new UsernamePasswordAuthenticationToken(userDetails, null,userDetails.getAuthorities());
               authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                  SecurityContextHolder.getContext().setAuthentication(authToken);

             }



        }
        filterChain.doFilter(request,response);
    }
}
