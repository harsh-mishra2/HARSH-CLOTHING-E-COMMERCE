# HARSH CLOTHING – E-Commerce Platform

A full-stack e-commerce application built using Angular and Spring Boot Microservices.

## Project Overview

HARSH CLOTHING is an online shopping platform that allows customers to browse products, manage shopping carts, place orders, and make secure payments. It also provides an admin dashboard to manage products, categories, brands, inventory, and orders.

📸 Application Screenshots

Screenshots of the HARSH CLOTHING e-commerce application.

Homepage	Product Listing
	
Product Details	Shopping Cart
	
Checkout	Admin Dashboard
	
## Technology Stack

### Frontend
- Angular
- TypeScript
- HTML5
- CSS3
- Bootstrap / Angular Material (where used)

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- REST APIs
- JWT Authentication
- Spring Cloud Gateway
- Netflix Eureka
- OpenFeign

### Database
- MySQL

### Cloud and Storage
- AWS S3

### Messaging and Payments
- Apache Kafka
- Stripe
- Twilio WhatsApp integration

### Development Tools
- IntelliJ IDEA
- Visual Studio Code
- Maven
- Git
- Postman

## Microservices Architecture

- API Gateway
- Eureka Discovery Server
- Authentication Service
- Product Service
- Cart Service
- Order Service
- Payment Service
- Inventory Service
- Notification Service (if included in the repository)

## Key Features

- User registration and login
- JWT-based authentication and authorization
- Product and category management
- Brand management
- Product image upload using AWS S3
- Shopping cart management
- Order placement and tracking
- Payment integration using Stripe
- Inventory management
- Asynchronous communication using Kafka
- WhatsApp notifications

## Project Structure

```text
Harsh-Clothing(E-Commerce)/
├── frontend/
├── api-gateway/
├── eureka-server/
├── auth-service/
├── product-service/
├── cart-service/
├── order-service/
├── payment-service/
├── inventory-service/
├── .gitignore
└── README.md
```

## Local Setup

1. Install Java, Maven, Node.js, Angular CLI, MySQL and Kafka.
2. Configure the required database credentials using environment variables.
3. Configure AWS S3 and Stripe credentials if using those integrations.
4. Start the Eureka Server.
5. Start the backend microservices.
6. Start the API Gateway.
7. Start Kafka and the required consumers.
8. Navigate to the frontend folder and run:

```bash
npm install
ng serve
```

9. Open `http://localhost:4200`.

## Security

Credentials, API keys and passwords are not included in this repository. Configure your own environment variables before running the application.

## Author

HARSH CLOTHING – Full-Stack E-Commerce Project
