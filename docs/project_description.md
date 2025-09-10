# TrendScout - Technical Description

**Date:** September 10, 2025  
**Location:** Israel

## Overview

TrendScout is a cloud-native, serverless social media monitoring platform built on Google Cloud Platform. The system uses a decoupled microservices architecture with Go backend, React frontend, and MongoDB database to serve freelancers with competitive pricing through minimal operational overhead.

## Core Architecture Layers

### 1. Data Ingestion Layer ("The Scouts")

Independent Go microservices on Cloud Run that collect social media data.

**Technology Stack:**
- Go services deployed as Docker containers on Cloud Run
- Cloud Scheduler for automated job triggers
- MongoDB Atlas for configuration storage

**Process Flow:**
1. Cloud Scheduler triggers ingestion services every 15 minutes
2. Each Scout fetches tracking configurations from MongoDB `projects` collection
3. Makes authenticated API calls to target platforms (X/Twitter, Reddit, news feeds)
4. Raw data streams into `raw_data` MongoDB collection

### 2. Data Processing & Analysis Layer ("The Brain")

Transforms raw posts into structured, actionable insights.

**Technology Stack:**
- Primary Go data processing service on Cloud Run
- Google Cloud Natural Language API for sentiment analysis
- MongoDB for processed data storage

**Process Flow:**
1. Listens for new entries in `raw_data` collection
2. Performs text cleaning and normalization
3. Calls Natural Language API for sentiment scoring
4. Identifies keywords, competitor mentions, and emerging topics
5. Stores enriched data in `insights` collection

### 3. Notification & Reporting Engine

Delivers daily/weekly reports and real-time opportunity alerts.

**Technology Stack:**
- Go notification service on Cloud Run
- Cloud Scheduler for report triggers
- Google Cloud Pub/Sub for event messaging
- SendGrid for email delivery

**Process Flow:**
- **Scheduled Reports:** Daily/weekly aggregated insights via email
- **Opportunity Alerts:** Real-time notifications for conversation spikes or negative sentiment
- **Event-Driven:** Pub/Sub messaging for immediate alert delivery

## Application Implementation

### Frontend (React + Vite + Tailwind)

**Key Components:**
- **Dashboard:** Trend visualization with Recharts
- **Setup Wizard:** Business category, keywords, and competitor input
- **Settings Panel:** Subscription management and notifications

**Hosting:** GCS bucket + Cloud CDN for global delivery

### Backend (Go Microservices)

**Core Services:**
- **API Gateway:** Authentication and request routing
- **Users Service:** Profile and subscription management
- **Projects Service:** CRUD operations for tracking configurations
- **Insights Service:** Data querying for dashboard population

### Database Schema (MongoDB Atlas)

**Collections:**
- `users`: Profile information, Firebase Auth UID, subscription tier
- `projects`: Keywords, competitors, tracking settings
- `raw_data`: Unstructured ingested data
- `insights`: Processed, analyzed, and enriched data

## Integration Services

- **Authentication:** Firebase Authentication for secure login flows
- **Payments:** Stripe integration with webhook endpoints
- **CI/CD:** GitHub Actions for automated testing and deployment

## User Flow Example

1. Freelance marketer signs up for $59/month plan via Google OAuth
2. Completes setup wizard with "B2B SaaS" category and competitor tracking
3. Data Scouts collect mentions every 15 minutes
4. Analysis Engine processes data and generates sentiment scores
5. Morning reports delivered via email with daily activity summary
6. User accesses real-time dashboard for trend visualization

## Scalability & Cost Efficiency

- **Serverless Architecture:** Automatic scaling with Cloud Run
- **Event-Driven Processing:** Efficient resource utilization
- **Managed Services:** Reduced operational overhead
- **Pay-per-Use:** Cost scales with actual usage, not infrastructure

## Development Considerations

### API Design
- **RESTful APIs:** Following OpenAPI 3.0 specification
- **Authentication:** JWT tokens via Firebase Auth
- **Rate Limiting:** Built-in protection against API abuse
- **Versioning:** URL-based versioning (`/api/v1/`)

### Data Flow Architecture
```
Social Media APIs → Data Ingestion → Raw Storage → 
Processing Engine → Insights Storage → API Layer → Frontend
```

### Error Handling & Resilience
- **Circuit Breakers:** Prevent cascading failures
- **Retry Logic:** Exponential backoff for API calls
- **Dead Letter Queues:** Handle failed message processing
- **Health Checks:** Kubernetes-style readiness and liveness probes

### Monitoring & Observability
- **Structured Logging:** JSON format with correlation IDs
- **Metrics:** Custom metrics for business KPIs
- **Tracing:** Distributed tracing across microservices
- **Alerting:** Proactive alerts for system health

### Security Implementation
- **Authentication:** Firebase Auth with JWT validation
- **Authorization:** Role-based access control (RBAC)
- **Data Encryption:** TLS in transit, AES-256 at rest
- **API Security:** Rate limiting, input validation, CORS
- **Secrets Management:** Google Secret Manager integration

## Performance Targets

- **API Response Time:** < 200ms for 95th percentile
- **Frontend Load Time:** < 2 seconds initial load
- **Data Processing Latency:** < 5 minutes from ingestion to insights
- **Uptime SLA:** 99.9% availability target

This architecture enables TrendScout to deliver enterprise-level social media monitoring at freelancer-friendly pricing while maintaining high performance and reliability standards.