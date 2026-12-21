# HARSH CLOTHING – Full-Stack E-Commerce Platform

**A full-stack e-commerce application built with Angular, Java, Spring Boot Microservices, MySQL, AWS S3, Apache Kafka and Stripe.**

---

## **1. Project Overview**

HARSH CLOTHING is a full-stack online shopping platform that provides customers with a seamless shopping experience. Users can browse products, view product details, manage their shopping carts, place orders and complete payments.

The platform also includes an admin dashboard for managing products, categories, brands, inventory and customer orders.

The application follows a **microservices architecture**, with independent backend services communicating through an API Gateway and service discovery.

---

## **2. Project Screenshots**

### **2.1 Homepage**
![Homepage](screenshots/homepage.jpg)

### **2.2 Products**
![Products](screenshots/products.jpg)

### **2.3 Product Details**
![Product Details](screenshots/product-details.jpg)

### **2.4 Login**
![Login](screenshots/login.jpg)

### **2.5 Signed-in Homepage**
![Signed-in Homepage](screenshots/signed-in-homepage.jpg)

### **2.6 Admin Dashboard**
![Admin Dashboard](screenshots/admin-dashboard.jpg)

### **2.7 Admin Orders**
![Admin Orders](screenshots/admin-orders.jpg)

### **2.8 Shopping Cart**
![Shopping Cart](screenshots/cart.jpg)

### **2.9 Stripe Checkout**
![Stripe Checkout](screenshots/stripe-checkout-test.jpg)

### **2.10 Payment Success**
![Payment Success](screenshots/payment-success.jpg)

---

## **3. Technology Stack**

### **3.1 Frontend Technologies**

- Angular (Standalone Components)
- TypeScript
- HTML5
- CSS3
- RxJS
- Angular Reactive Forms
- Angular HttpClient

### **3.2 Backend Technologies**

- Java
- Spring Boot
- Spring MVC
- Spring Data JPA
- Hibernate
- Spring Security
- RESTful APIs
- JWT Authentication and Authorization
- Spring Cloud Gateway
- Netflix Eureka
- OpenFeign

### **3.3 Database**

- MySQL

### **3.4 Cloud and Storage**

- Amazon Web Services (AWS)
- AWS S3 for product image storage

### **3.5 Messaging and Payment Integration**

- Apache Kafka
- Stripe Payment Integration
- Twilio WhatsApp Notifications

### **3.6 Development Tools**

- IntelliJ IDEA
- Visual Studio Code
- Maven
- Git and GitHub
- Postman

---

## **4. Microservices Architecture**

The application is organized into independent backend services:

| No. | Microservice | Responsibility |
|---|---|---|
| 1 | API Gateway | Routes incoming client requests to backend services. |
| 2 | Eureka Server | Provides service discovery and registration. |
| 3 | Authentication Service | Handles user registration, login and authentication. |
| 4 | Product Service | Manages products, categories, brands and product images. |
| 5 | Cart Service | Manages customer shopping carts. |
| 6 | Order Service | Handles order creation and order management. |
| 7 | Payment Service | Handles Stripe payment integration. |
| 8 | Inventory Service | Manages product stock and inventory. |
| 9 | Notification Service | Handles notifications, including WhatsApp integration. |

**Asynchronous Communication:** Apache Kafka is used for asynchronous communication between relevant backend services.

---

## **5. Key Features**

### **5.1 Customer Features**

- User registration and login.
- JWT-based authentication.
- Browse and view products.
- View detailed product information.
- Add and manage products in the shopping cart.
- Place orders.
- Make payments using Stripe.
- View order information.
- Change account password.

### **5.2 Admin Features**

- Admin dashboard.
- Product management.
- Category management.
- Brand management.
- Inventory and stock management.
- Order management.

### **5.3 Backend Features**

- Microservices-based architecture.
- Service discovery using Netflix Eureka.
- Centralized request routing using Spring Cloud Gateway.
- REST API development.
- Secure authentication and authorization using Spring Security and JWT.
- Inter-service communication using OpenFeign.
- Event-driven communication using Apache Kafka.
- Product image storage using AWS S3.
- WhatsApp notifications using Twilio.

---

## **6. Project Structure**

```text
HARSH-CLOTHING-E-COMMERCE/
│
├── Frontend/
│   └── harsh-store/
│       ├── src/
│       ├── angular.json
│       ├── package.json
│       └── ...
│
├── api-gateway/
├── auth-nov/
├── cart-service/
├── eureka-server/
├── inventory-service/
├── notificationService/
├── order-service/
├── payment-service/
├── product-service/
│
├── screenshots/
│   ├── homepage.jpg
│   ├── products.jpg
│   ├── product-details.jpg
│   ├── login.jpg
│   ├── signed-in-homepage.jpg
│   ├── admin-dashboard.jpg
│   ├── admin-orders.jpg
│   ├── cart.jpg
│   ├── stripe-checkout-test.jpg
│   └── payment-success.jpg
│
├── README.md
└── .gitignore
```

---

## **7. Local Setup and Installation**

### **7.1 Prerequisites**

Install the following tools:

- Java JDK
- Maven
- Node.js and npm
- Angular CLI
- MySQL
- Apache Kafka
- Git

### **7.2 Clone the Repository**

```bash
git clone https://github.com/harsh-mishra2/HARSH-CLOTHING-E-COMMERCE.git
```

### **7.3 Configure the Backend**

Configure the required environment variables for database connectivity and external integrations.

**Example Configuration:**

```properties
DB_URL=your_mysql_database_url
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
EUREKA_URL=your_eureka_server_url
```

Configure AWS S3, Stripe and Twilio credentials where required.

### **7.4 Start Backend Services**

Start the services in the appropriate order:

1. Eureka Server
2. MySQL and required infrastructure
3. Authentication Service
4. Product Service
5. Cart Service
6. Inventory Service
7. Order Service
8. Payment Service
9. Notification Service
10. API Gateway

Ensure the service configurations and ports are correct before starting each application.

### **7.5 Start the Angular Frontend**

Navigate to the frontend directory:

```bash
cd Frontend/harsh-store
```

**Install Dependencies:**

```bash
npm install
```

**Start the Angular Application:**

```bash
ng serve
```

**Open the Application:**

```text
http://localhost:4200
```

---

## **8. Security**

- JWT-based authentication and authorization.
- Protected routes and role-based access control.
- Sensitive credentials are configured through environment variables.
- Database passwords, API keys and secret credentials should not be committed to GitHub.

---

## **9. Author**

**Harsh Mishra**

- **GitHub:** [harsh-mishra2](https://github.com/harsh-mishra2)
- **LinkedIn:** [Harsh Mishra](https://www.linkedin.com/in/harsh-mishra-0633a7430/)
- **Email:** [harshmishra9077@gmail.com](mailto:harshmishra9077@gmail.com)

---

**HARSH CLOTHING – Full-Stack E-Commerce Platform**

*Built using Angular, Java, Spring Boot Microservices and modern cloud technologies.*
