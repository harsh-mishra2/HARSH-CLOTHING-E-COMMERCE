package com.auth_nov.config;

import com.auth_nov.service.CustomerUserDetailsService;
import com.auth_nov.service.JWTFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;


@Configuration
public class UserConfig {


    private CustomerUserDetailsService customerUserDetailsService;
    private JWTFilter filter;

    public UserConfig(CustomerUserDetailsService customerUserDetailsService, JWTFilter filter) {
        this.customerUserDetailsService = customerUserDetailsService;
        this.filter = filter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http.csrf(csrf->csrf.disable()).

                authorizeHttpRequests(
                req-> {
                    req.requestMatchers("/api/v1/auth/**").permitAll()
                            .requestMatchers("/actuator/health",
                                    "/actuator/info",
                                    "/actuator/metrics/**").permitAll()
                            .requestMatchers("/api/v1/message/welcome/").hasRole("ADMIN")
                            .requestMatchers("/api/v1/message/hello").hasRole("USER")
                   .anyRequest().authenticated();


                }

        )
                .addFilterBefore(filter, UsernamePasswordAuthenticationFilter.class);
        return http.build();

    }

    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationProvider authenticationProvider(

            CustomerUserDetailsService customerUserDetailsService,
            PasswordEncoder passwordEncoder
    ){

        DaoAuthenticationProvider daoAuthenticationProvider = new DaoAuthenticationProvider(customerUserDetailsService);
         daoAuthenticationProvider.setPasswordEncoder(passwordEncoder);
         return daoAuthenticationProvider;

    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration  config) throws Exception {

return config.getAuthenticationManager();
    }


}
