# Technical Stack

## High-Level Architecture

TrendScout follows a decoupled, microservices architecture with React frontend, Go backend, and MongoDB database on Google Cloud Platform (GCP).

## Frontend

**Framework:** React with modern hooks and functional components
- **Build Tool:** Vite for fast development with HMR
- **Styling:** Tailwind CSS for utility-first rapid UI development
- **State Management:** Zustand for simple state or Redux Toolkit for complex global state
- **Deployment:** Cloud Storage (GCS) + Cloud CDN for global static hosting

## Backend

**Language:** Go (Golang) for high-performance, concurrent services
- **API Framework:** Standard library + Gin for routing and middleware
- **API Specification:** OpenAPI (Swagger) for documentation and contracts
- **Deployment:** Cloud Run for serverless, auto-scaling containers

## Database

**Database:** MongoDB Atlas on GCP for flexible document storage
- Fully managed database-as-a-service
- Automated backups, patching, and scaling
- Secure, low-latency connection to Cloud Run backend

## GCP Services

| Service | Purpose |
|---------|---------|
| **Artifact Registry** | Private Docker container storage |
| **Cloud Storage (GCS)** | Frontend hosting and user content storage |
| **Firebase Authentication** | Complete identity and authentication solution |
| **Cloud Build / GitHub Actions** | CI/CD pipeline automation |
| **Cloud Load Balancing** | Global load balancing and SSL termination |
| **Cloud DNS** | Domain management |
| **Cloud Logging & Monitoring** | Observability and alerting |

## Development Workflow

1. **Commit:** Push code to GitHub repository
2. **Trigger:** GitHub Actions automatically starts build
3. **Build & Test:** Run tests, build Go binary, create Docker image
4. **Push:** Upload Docker image to Artifact Registry
5. **Deploy:** Deploy new revision to Cloud Run with zero downtime

## Development Environment

### Local Setup
- **Frontend:** `npm run dev` with Vite hot reload
- **Backend:** Go with live reload using `air` or `nodemon`
- **Database:** MongoDB Atlas connection or local MongoDB instance
- **Testing:** Go test suite + React Testing Library

### Development Tools
- **IDE:** VS Code with Go and React extensions
- **API Testing:** Thunder Client or Postman
- **Database GUI:** MongoDB Compass
- **Version Control:** Git with conventional commits

## Project Structure

```
TrendScout/
├── frontend/          # React application
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/           # Go microservices
│   ├── cmd/          # Application entry points
│   ├── internal/     # Private application code
│   ├── pkg/          # Public library code
│   └── go.mod
├── infrastructure/    # Deployment configs
│   ├── docker/
│   └── terraform/
├── docs/             # Documentation
└── scripts/          # Build and deployment scripts
```

## Why This Stack

- **Scalable:** Serverless architecture scales automatically
- **Cost-Effective:** Pay only for resources used
- **Developer-Friendly:** Modern tools and managed services
- **Reliable:** Built on Google's global infrastructure
- **Secure:** Enterprise-grade security by default
- **Fast Development:** Hot reload, modern tooling, managed services