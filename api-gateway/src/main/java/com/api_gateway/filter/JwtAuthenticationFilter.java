
package com.api_gateway.filter;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;

import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.core.Ordered;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;

import reactor.core.publisher.Mono;

import java.util.List;
import java.util.Map;

@Component
public class JwtAuthenticationFilter implements GlobalFilter, Ordered {

    private static final String SECRET_KEY = "my-super-secret-key";

    // Public APIs
    private static final List<String> openApiEndpoints = List.of(
            "/api/v1/auth/login",
            "/api/v1/auth/store_signup",
            "/api/v1/auth/customer_signup",
            "/api/v1/product/list/categories",
            "/api/v1/product/list/search"
    );

    // APIs protected by roles
    private static final Map<String, List<String>> protectedEndpointsWithRoles =
            Map.of(
                    "/api/v1/product/add", List.of("STORE"),
                    "/api/v1/order/my-orders", List.of("CUSTOMER")
            );
    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {

        String requestPath = exchange.getRequest().getURI().getPath();

        // Allow public endpoints
        if (isPublicEndpoint(exchange)) {
            return chain.filter(exchange);
        }

        String authHeader = exchange.getRequest()
                .getHeaders()
                .getFirst("Authorization");

        // JWT is required for protected endpoints
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
            return exchange.getResponse().setComplete();
        }

        String token = authHeader.substring(7);

        try {

            DecodedJWT jwt = JWT.require(Algorithm.HMAC256(SECRET_KEY))
                    .build()
                    .verify(token);

            String email = jwt.getClaim("email").asString();
            String role = jwt.getClaim("role").asString();

            System.out.println("Request path: " + requestPath);
            System.out.println("Role from token: " + role);

            // Check user role
            if (!isAuthorized(requestPath, role)) {
                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }

            // Pass role to downstream services
            ServerWebExchange modifiedExchange = exchange.mutate()
                    .request(request -> request.headers(headers -> {
                        headers.set("X-User-Email", email);
                        headers.set("X-User-Role", role);
                    }))
                    .build();

            return chain.filter(modifiedExchange);



        } catch (JWTVerificationException e) {

            System.out.println("Invalid JWT: " + e.getMessage());

            exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
            return exchange.getResponse().setComplete();
        }
    }

    // Check public endpoints
    private boolean isPublicEndpoint(ServerWebExchange exchange) {

        String path = exchange.getRequest().getURI().getPath();
        HttpMethod method = exchange.getRequest().getMethod();

        // Allow all Product GET APIs without JWT
        if (HttpMethod.GET.equals(method)
                && path.startsWith("/api/v1/product/")) {
            return true;
        }

        // Allow explicitly listed public APIs
        return openApiEndpoints.stream()
                .anyMatch(path::equalsIgnoreCase);
    }

    // Check role authorization
    private boolean isAuthorized(String path, String role) {

        for (Map.Entry<String, List<String>> entry
                : protectedEndpointsWithRoles.entrySet()) {

            String protectedPath = entry.getKey();
            List<String> allowedRoles = entry.getValue();

            if (path.equalsIgnoreCase(protectedPath)
                    || path.startsWith(protectedPath + "/")) {

                System.out.println("Matched protected path: " + protectedPath);
                System.out.println("Allowed roles: " + allowedRoles);

                return role != null && allowedRoles.contains(role);
            }
        }

        // Other authenticated endpoints are allowed
        return true;
    }

    @Override
    public int getOrder() {
        return -1;
    }
}
