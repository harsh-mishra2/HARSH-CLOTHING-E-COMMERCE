HARSH CLOTHING

Full-Stack E-Commerce Platform | Angular · Java · Spring Boot · Microservices

<p align="center">
  A full-stack e-commerce application engineered with Angular and Spring Boot Microservices, featuring secure authentication, product and inventory management, order processing, payment integration and cloud-based image storage.
</p>

⸻

01. Project Overview

HARSH CLOTHING is a full-stack e-commerce platform developed to provide an integrated online shopping experience for customers and a centralized management interface for administrators.

The application follows a microservices-based backend architecture, separating business responsibilities into independent services. The Angular frontend communicates with backend services through a centralized API Gateway, while Eureka provides service discovery.

The platform covers the major workflows of an e-commerce application, including customer authentication, product discovery, cart management, order processing, inventory operations and payment handling.

Project Objectives

* Develop a modular and maintainable e-commerce application.
* Implement secure authentication and role-based authorization.
* Separate business functionalities into independent microservices.
* Integrate external services for payments, image storage and notifications.
* Build customer-facing and administrative interfaces using Angular.

⸻

02. Technology Stack

Frontend Development

Technology	Implementation
Angular	Standalone component-based application
TypeScript	Application logic and type safety
HTML5 / CSS3	User interface development
RxJS	Reactive programming and asynchronous data handling
Angular Reactive Forms	Form handling and validation
Angular HttpClient	REST API communication

Backend Development

Technology	Implementation
Java	Core application development
Spring Boot	Backend microservices
Spring MVC	REST API development
Spring Data JPA	Database persistence
Hibernate	Object-relational mapping
Spring Security	Authentication and authorization
JWT	Token-based authentication
Spring Cloud Gateway	Centralized API routing
Netflix Eureka	Service discovery
OpenFeign	Inter-service communication

Database and Cloud Infrastructure

* MySQL – Relational database management.
* AWS S3 – Product image storage.
* AWS EC2 – Cloud deployment practice and infrastructure testing.
* Docker – Containerization and service deployment practice.
* Linux – Server administration and deployment environment.

Messaging and External Integrations

* Apache Kafka – Asynchronous event-driven communication.
* Stripe – Payment integration and checkout workflow.
* Twilio WhatsApp – WhatsApp notification integration.

Development Tools

IntelliJ IDEA · Visual Studio Code · Maven · Git · GitHub · Postman

⸻

03. System Architecture

The backend is structured around independent Spring Boot microservices. Each service is responsible for a specific business domain.

Architecture Components

Component	Responsibility
API Gateway	Routes frontend requests to appropriate backend services
Eureka Server	Registers and discovers available microservices
Authentication Service	Handles user registration, login and authentication
Product Service	Manages products, brands, categories and product images
Cart Service	Handles shopping cart operations
Order Service	Manages order creation and order lifecycle
Payment Service	Integrates payment processing
Inventory Service	Maintains product stock information
Notification Service	Handles application notifications

Service Communication

* The Angular frontend communicates with the backend through the API Gateway.
* Eureka provides service registration and discovery.
* OpenFeign supports communication between relevant backend services.
* Apache Kafka supports asynchronous event communication.
* MySQL stores application data.
* AWS S3 stores product images.

⸻

04. Application Features

A. Customer Module

User Registration and Authentication

* Customer registration and login.
* JWT-based authentication.
* Secure access to protected application functionality.
* Account password management.

Product Discovery

* Browse available products.
* View detailed product information.
* Access product images, brands and product variations.
* Navigate through the product catalogue.

Shopping Cart

* Add products to the shopping cart.
* Manage cart items and quantities.
* Maintain cart identification using a cart ID.
* Review cart information before checkout.

Order Management

* Place customer orders.
* Track order information and status.
* Access previous orders.
* View payment-related order information.

Payment Processing

* Stripe payment integration.
* Payment checkout workflow.
* Payment success handling.

B. Administration Module

The application provides a dedicated administrative interface with role-based access.

Dashboard and Management

* Administrative dashboard.
* Product management.
* Category management.
* Brand management.
* Inventory management.
* Customer order management.

Inventory Operations

* View inventory records.
* Monitor available product quantities.
* Identify low-stock and out-of-stock products.

Order Operations

* View customer orders.
* Manage order information.
* Work with defined order lifecycle statuses.

⸻

05. Authentication and Security

Security is implemented using Spring Security and JSON Web Tokens.

Authentication Workflow

1. A user submits registration or login information.
2. The authentication service validates the request.
3. Following successful authentication, a JWT is issued.
4. The frontend stores the authentication token.
5. Protected API requests include the token.
6. Backend security filters validate authenticated requests.
7. Role-based authorization controls access to administrative functionality.

Security Implementation

* JWT-based authentication.
* Spring Security configuration.
* Role-based authorization.
* Protected Angular routes using route guards.
* Authenticated API communication.
* Environment-based configuration for sensitive credentials.

⸻

06. Database and File Storage

MySQL

MySQL is used as the primary relational database.

Spring Data JPA and Hibernate handle entity persistence and database operations.

The product domain includes relationships between products, brands, categories, images and product sizes.

AWS S3

Amazon S3 is integrated for product image storage.

The backend supports image uploads through a dedicated product upload API, allowing product images to be stored externally rather than directly in the application database.

⸻

07. Event-Driven Communication

Apache Kafka

Kafka is integrated to support asynchronous communication between relevant backend services.

The application uses the following Kafka configuration during development:

Configuration	Value
Topic	order-events
Consumer Group	notification-group
Bootstrap Server	localhost:9092

This integration supports event-based processing and notification workflows without requiring every operation to execute synchronously.

⸻

08. Payment and Notification Integrations

Stripe Payment Integration

Stripe is integrated into the checkout workflow to support online payment processing.

The application includes payment-related order handling and a payment success workflow.

Twilio WhatsApp Integration

Twilio is integrated to support WhatsApp-based notifications.

This provides an external communication channel for application notification workflows.

⸻

09. Frontend Architecture

The frontend is developed using Angular standalone components.

Application Structure

* Components: Implement individual application screens and interfaces.
* Services: Centralize API communication and application logic.
* Routing: Organizes customer and administrative navigation.
* Route Guards: Protect restricted application routes.
* Reactive Forms: Handle form input and validation.
* HttpClient: Communicates with backend REST APIs.
* RxJS: Manages asynchronous operations and reactive application state.

API Integration

The frontend uses the API Gateway as the central backend entry point.

Main API route prefixes include:

Module	API Route
Authentication	/api/v1/auth
Products	/api/v1/product

⸻

10. Order Lifecycle

The application defines the following order statuses:

PENDING · PAYMENT_PENDING · PAID · CANCELLED · SHIPPED · CONFIRMED · DELIVERED

These statuses represent the different stages used in the order management workflow.

⸻

11. Project Screenshots

The following screenshots demonstrate the customer interface, shopping workflow and administrative functionality.

Customer Application

01. Homepage

02. Product Catalogue

03. Product Details

04. User Login

05. Authenticated Homepage

Administration and Shopping Workflow

06. Admin Dashboard

07. Order Management

08. Shopping Cart

09. Stripe Checkout

10. Payment Success

⸻

12. Repository Structure

HARSH-CLOTHING-E-COMMERCE/
│
├── Frontend/
│   └── harsh-store/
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
│
├── README.md
└── .gitignore

⸻

13. Local Development Setup

Prerequisites

Install the following development tools:

* Java JDK 17 or compatible configured version.
* Apache Maven.
* Node.js and npm.
* Angular CLI.
* MySQL.
* Apache Kafka.
* Git.

Step 1. Clone the Repository

git clone https://github.com/harsh-mishra2/HARSH-CLOTHING-E-COMMERCE.git

Step 2. Configure Environment Variables

Configure the database and external integration credentials.

Example:

DB_URL=your_mysql_database_url
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
EUREKA_URL=your_eureka_server_url

Configure the required AWS S3, Stripe and Twilio credentials separately.

Step 3. Start Backend Infrastructure

Start MySQL, Kafka and the Eureka Server.

Step 4. Start Microservices

Start the authentication, product, cart, inventory, order, payment and notification services, followed by the API Gateway.

Verify the service configurations and ports before starting each service.

Step 5. Start Angular Frontend

Navigate to the frontend directory:

cd Frontend/harsh-store

Install dependencies:

npm install

Run the application:

ng serve

Open the application in your browser:

http://localhost:4200

⸻

14. Engineering Highlights

* Developed a full-stack application using Angular and Java-based backend technologies.
* Organized backend functionality using a Spring Boot microservices architecture.
* Implemented centralized request routing and service discovery.
* Integrated JWT authentication and role-based access control.
* Developed REST APIs for customer and administrative operations.
* Integrated AWS S3 for product image storage.
* Implemented Kafka-based asynchronous communication.
* Integrated Stripe payment processing and Twilio WhatsApp notifications.
* Practiced Docker-based containerization and AWS EC2 deployment workflows.

⸻

15. Future Enhancements

Potential improvements for the platform include:

* Automated CI/CD pipelines.
* Comprehensive unit and integration testing.
* Enhanced monitoring and centralized logging.
* Production deployment with container orchestration.
* Improved API documentation.
* Additional payment and notification workflows.

⸻

16. Developer Information

Harsh Mishra
Java Full Stack Developer

Technical Interests: Java · Spring Boot · Angular · Microservices · REST APIs · MySQL · AWS

* GitHub: https://github.com/harsh-mishra2
* LinkedIn: https://www.linkedin.com/in/harsh-mishra-0633a7430/
* Email: harshmishra9077@gmail.com

⸻

<p align="center">
  <strong>HARSH CLOTHING</strong><br/>
  Full-Stack E-Commerce Platform<br/>
  Built with Angular, Java and Spring Boot Microservices.
</p>
