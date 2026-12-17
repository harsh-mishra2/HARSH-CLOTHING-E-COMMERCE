
package com.product_service.config;

import com.product_service.filter.JwtFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class ProductSecurityConfig {

    private final JwtFilter filter;

    public ProductSecurityConfig(JwtFilter filter) {
        this.filter = filter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http.csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(req -> req

                        .requestMatchers(HttpMethod.GET, "/api/v1/product/**").permitAll()

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/v1/product/add",
                                "/api/v1/product/upload"
                        ).hasRole("STORE")

                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/v1/product/update/**",
                                "/api/v1/product/image/replace/**"
                        ).hasRole("STORE")

                        .requestMatchers(
                                HttpMethod.DELETE,
                                "/api/v1/product/delete/**",
                                "/api/v1/product/image/delete/**"
                        ).hasRole("STORE")

                        .requestMatchers(
                                "/actuator/health",
                                "/actuator/health/**",
                                "/actuator/info",
                                "/actuator/metrics",
                                "/actuator/metrics/**"
                        ).permitAll()

                        .anyRequest().authenticated()
                )
                .addFilterBefore(filter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
