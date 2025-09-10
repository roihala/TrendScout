# TrendScout - Project Architecture

## System Overview

TrendScout is a cloud-native social media monitoring platform designed with a **serverless microservices architecture** on Google Cloud Platform. The system processes social media data through three core layers: ingestion, processing, and presentation.

## Architecture Diagram

```mermaid
graph TB
    subgraph "External APIs"
        TwitterAPI[Twitter/X API]
        RedditAPI[Reddit API]
        NewsAPI[News APIs]
    end
    
    subgraph "Google Cloud Platform"
        subgraph "Frontend Layer"
            CDN[Cloud CDN]
            GCS[Cloud Storage]
            React[React App]
        end
        
        subgraph "API Gateway Layer"
            LB[Load Balancer]
            Gateway[API Gateway Service]
            Auth[Firebase Auth]
        end
        
        subgraph "Microservices Layer"
            IngestSvc[Data Ingestion Service]
            ProcessSvc[Data Processing Service]
            NotifySvc[Notification Service]
            UserSvc[Users Service]
            ProjectSvc[Projects Service]
            InsightSvc[Insights Service]
        end
        
        subgraph "Data Layer"
            MongoDB[(MongoDB Atlas)]
            PubSub[Cloud Pub/Sub]
            NaturalLang[Natural Language API]
        end
        
        subgraph "Scheduling & Orchestration"
            Scheduler[Cloud Scheduler]
        end
        
        subgraph "External Services"
            Stripe[Stripe API]
            SendGrid[SendGrid]
        end
    end
    
    User --> CDN
    CDN --> GCS
    GCS --> React
    React --> LB
    LB --> Gateway
    Gateway --> Auth
    Gateway --> UserSvc
    Gateway --> ProjectSvc
    Gateway --> InsightSvc
    
    Scheduler --> IngestSvc
    IngestSvc --> TwitterAPI
    IngestSvc --> RedditAPI
    IngestSvc --> NewsAPI
    IngestSvc --> MongoDB
    
    ProcessSvc --> MongoDB
    ProcessSvc --> NaturalLang
    ProcessSvc --> PubSub
    
    NotifySvc --> PubSub
    NotifySvc --> SendGrid
    
    UserSvc --> MongoDB
    UserSvc --> Stripe
    ProjectSvc --> MongoDB
    InsightSvc --> MongoDB
```

## Component Architecture

### 1. Frontend Layer

**Technology:** React + Vite + Tailwind CSS
**Hosting:** Google Cloud Storage + Cloud CDN

#### Key Components:
- **Dashboard Component** - Main analytics interface with trend visualizations
- **Setup Wizard** - User onboarding and project configuration
- **Settings Panel** - Subscription and notification management
- **Authentication Components** - Login/signup flows via Firebase

#### State Management:
```
App State (Zustand/Redux)
├── User State
│   ├── Profile Information
│   ├── Authentication Status
│   └── Subscription Details
├── Project State
│   ├── Active Projects
│   ├── Tracking Keywords
│   └── Competitor Lists
└── Insights State
    ├── Dashboard Data
    ├── Charts and Metrics
    └── Real-time Updates
```

### 2. API Gateway Layer

**Technology:** Go + Gin Framework
**Deployment:** Cloud Run

#### Responsibilities:
- **Request Routing** - Route requests to appropriate microservices
- **Authentication** - Validate JWT tokens from Firebase Auth
- **Rate Limiting** - Protect against API abuse
- **CORS Handling** - Enable cross-origin requests from frontend
- **Request/Response Logging** - Structured logging for observability

### 3. Microservices Architecture

#### Data Ingestion Service ("The Scouts")
**Trigger:** Cloud Scheduler (every 15 minutes)
**Technology:** Go + Cloud Run

```go
// Pseudo-code structure
type IngestionService struct {
    TwitterClient *twitter.Client
    RedditClient  *reddit.Client
    NewsClient    *news.Client
    MongoDB       *mongo.Database
}

func (s *IngestionService) IngestData() {
    projects := s.getActiveProjects()
    for _, project := range projects {
        s.ingestFromTwitter(project)
        s.ingestFromReddit(project)
        s.ingestFromNews(project)
    }
}
```

#### Data Processing Service ("The Brain")
**Trigger:** MongoDB change streams or scheduled
**Technology:** Go + Cloud Run + Natural Language API

```go
type ProcessingService struct {
    NLApi     *language.Client
    MongoDB   *mongo.Database
    PubSub    *pubsub.Client
}

func (s *ProcessingService) ProcessRawData() {
    rawData := s.getRawDataBatch()
    for _, data := range rawData {
        processed := s.analyzeText(data)
        s.storeInsights(processed)
        s.checkForAlerts(processed)
    }
}
```

#### Notification Service
**Trigger:** Cloud Pub/Sub messages
**Technology:** Go + Cloud Run + SendGrid

```go
type NotificationService struct {
    SendGrid *sendgrid.Client
    MongoDB  *mongo.Database
}

func (s *NotificationService) HandleAlert(msg *pubsub.Message) {
    alert := s.parseAlert(msg.Data)
    user := s.getUser(alert.UserID)
    s.sendEmail(user.Email, alert)
}
```

#### Business Logic Services
- **Users Service** - User management, subscription handling
- **Projects Service** - CRUD operations for tracking configurations
- **Insights Service** - Query interface for processed data

### 4. Data Architecture

#### MongoDB Collections Schema

```javascript
// Users Collection
{
  _id: ObjectId,
  firebaseUID: string,
  email: string,
  subscriptionTier: "basic" | "premium" | "enterprise",
  subscriptionStatus: "active" | "cancelled" | "trial",
  stripeCustomerID: string,
  createdAt: Date,
  updatedAt: Date
}

// Projects Collection
{
  _id: ObjectId,
  userID: ObjectId,
  name: string,
  category: string,
  keywords: [string],
  competitors: [string],
  settings: {
    alertThreshold: number,
    reportFrequency: "daily" | "weekly"
  },
  status: "active" | "paused",
  createdAt: Date,
  updatedAt: Date
}

// Raw Data Collection
{
  _id: ObjectId,
  projectID: ObjectId,
  source: "twitter" | "reddit" | "news",
  sourceID: string,
  content: string,
  metadata: object,
  ingestionDate: Date,
  processed: boolean
}

// Insights Collection
{
  _id: ObjectId,
  projectID: ObjectId,
  rawDataID: ObjectId,
  content: string,
  sentiment: {
    score: number,
    magnitude: number,
    label: "positive" | "negative" | "neutral"
  },
  keywords: [string],
  competitors: [string],
  topics: [string],
  metrics: {
    engagement: number,
    reach: number,
    shares: number
  },
  processedAt: Date,
  createdAt: Date
}
```

## Deployment Architecture

### Cloud Run Services Configuration

```yaml
# Data Ingestion Service
apiVersion: serving.knative.dev/v1
kind: Service
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/minScale: "1"
        autoscaling.knative.dev/maxScale: "10"
    spec:
      containerConcurrency: 10
      containers:
      - image: gcr.io/trendscount/data-ingestion:latest
        resources:
          limits:
            cpu: "1000m"
            memory: "512Mi"
```

### Infrastructure as Code (Terraform)

```hcl
# Cloud Run service for API Gateway
resource "google_cloud_run_service" "api_gateway" {
  name     = "api-gateway"
  location = var.region

  template {
    spec {
      containers {
        image = "gcr.io/${var.project_id}/api-gateway:latest"
        
        resources {
          limits = {
            cpu    = "1000m"
            memory = "512Mi"
          }
        }
        
        env {
          name  = "MONGODB_URI"
          value_from {
            secret_key_ref {
              name = "mongodb-uri"
              key  = "uri"
            }
          }
        }
      }
    }
  }
}
```

## Security Architecture

### Authentication & Authorization Flow

```
1. User logs in via Firebase Auth
2. Frontend receives JWT token
3. Token included in API requests
4. API Gateway validates token with Firebase
5. User information extracted from token
6. RBAC checks applied based on subscription tier
```

### Security Measures

- **Network Security:** VPC with private subnets for backend services
- **API Security:** Rate limiting, input validation, CORS policies
- **Data Encryption:** TLS 1.3 in transit, AES-256 at rest
- **Secret Management:** Google Secret Manager for API keys and credentials
- **Access Control:** IAM roles with principle of least privilege

## Monitoring & Observability

### Logging Strategy

```go
// Structured logging format
{
  "timestamp": "2025-09-10T10:30:00Z",
  "level": "INFO",
  "service": "data-ingestion",
  "correlationID": "req-123456",
  "userID": "user-789",
  "message": "Successfully ingested 150 tweets",
  "metadata": {
    "projectID": "proj-456",
    "source": "twitter",
    "duration": "2.3s"
  }
}
```

### Metrics & Alerts

- **Business Metrics:** User signups, subscription conversions, data processing volumes
- **Technical Metrics:** API response times, error rates, resource utilization
- **Custom Metrics:** Social media mentions per project, sentiment trends
- **SLA Monitoring:** 99.9% uptime target with automated alerting

## Scalability Considerations

### Auto-scaling Strategy

- **Frontend:** CDN handles global traffic distribution
- **API Gateway:** Cloud Run auto-scales 0-100 instances
- **Microservices:** Independent scaling based on workload
- **Database:** MongoDB Atlas auto-scaling with replica sets

### Performance Optimization

- **Caching:** Redis for frequently accessed data
- **Database Indexing:** Optimized indexes for query patterns
- **Connection Pooling:** Efficient database connection management
- **Batch Processing:** Process data in optimal batch sizes

## Development Workflow

### Local Development Environment

```bash
# Project structure
TrendScout/
├── frontend/              # React application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Route components
│   │   ├── hooks/        # Custom React hooks
│   │   ├── services/     # API client services
│   │   └── store/        # State management
│   ├── public/
│   └── package.json
├── backend/              # Go microservices
│   ├── cmd/             # Application entry points
│   │   ├── api-gateway/
│   │   ├── data-ingestion/
│   │   └── data-processing/
│   ├── internal/        # Private application code
│   │   ├── auth/        # Authentication logic
│   │   ├── database/    # Database operations
│   │   └── services/    # Business logic
│   ├── pkg/             # Public library code
│   └── go.mod
├── infrastructure/       # IaC and deployment
│   ├── terraform/       # Infrastructure definitions
│   ├── docker/          # Dockerfiles
│   └── kubernetes/      # K8s manifests (if needed)
├── docs/                # Documentation
└── scripts/             # Build and deployment scripts
```

### CI/CD Pipeline

```yaml
# GitHub Actions workflow
name: Deploy to Production
on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run tests
        run: |
          # Frontend tests
          cd frontend && npm test
          # Backend tests
          cd backend && go test ./...
  
  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Build and deploy
        run: |
          # Build Docker images
          # Push to Artifact Registry
          # Deploy to Cloud Run
```

This architecture provides TrendScout with a robust, scalable foundation that can grow from startup to enterprise scale while maintaining cost efficiency and development velocity.