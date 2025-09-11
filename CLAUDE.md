# TrendScout Project Configuration for Claude Code

**Cloud-Native Social Media Monitoring Platform**  
**Architecture**: Serverless microservices on Google Cloud Platform  
**Stack**: Go backend + React frontend + MongoDB Atlas  
**Domain**: Real-time social media analytics and sentiment monitoring

## Project Documentation Context

### Documentation Structure
```
README.md                      # Main project documentation and quick start guide
docs/
├── project_architecture.md     # System design, microservices breakdown, data flow
├── project_description.md      # Business goals, technical implementation details  
├── technical_stack.md          # Technology choices and infrastructure setup
├── database.md                # Database schema management and single source of truth
├── STANDARDS-GO.md            # Go backend development patterns and best practices
├── STANDARDS-NODE.md          # React/Node frontend development standards
└── AI_WORKFLOW.md             # AI-assisted development workflows and patterns

noncode/                        # Non-technical business documentation
├── project_description.md     # Plain-language project overview for business stakeholders
└── marketing_guide.md         # Marketing strategy and go-to-market planning
```

### Documentation Reference
- **Architecture & Design**: `@docs/project_architecture.md`, `@docs/project_description.md`
- **Development Standards**: `@docs/STANDARDS-GO.md`, `@docs/STANDARDS-NODE.md`
- **Technology Stack**: `@docs/technical_stack.md`
- **Database & Schemas**: `@docs/database.md`
- **AI Workflows**: `@docs/AI_WORKFLOW.md`
- **Business Context**: `@noncode/project_description.md`, `@noncode/marketing_guide.md`

### Using the noncode/ Folder

The `noncode/` folder contains business-focused documentation that should be referenced when:

1. **Commercial Context Needed**: When developing features that impact user experience, pricing, or business value
2. **User Persona Understanding**: To understand the target audience (freelance marketers) and their needs
3. **Value Proposition Alignment**: To ensure technical decisions align with business goals
4. **Feature Prioritization**: To understand which features deliver the most value to users
5. **Marketing Integration**: When building user-facing content, onboarding flows, or pricing pages
6. **Stakeholder Communication**: For generating reports or explanations for non-technical stakeholders

Example usage scenarios:
- Designing the user onboarding flow: Reference `@noncode/project_description.md` for user personas
- Implementing pricing tiers: Check `@noncode/marketing_guide.md` for pricing strategy
- Building dashboard features: Understand value proposition from `@noncode/project_description.md`
- Creating landing pages: Use messaging from both noncode documents

## Testing Guidelines

### Integration Testing Approach

Each component (frontend, backend, etc.) includes a `test/` folder containing focused integration tests that validate core functionality. The testing strategy emphasizes:

- **Minimal Verbosity**: Tests are concise and focus on critical functionality
- **Sanity Checks**: 2-3 reasonable tests per component that verify the system works
- **Integration Focus**: Tests validate component interactions rather than unit-level details
- **Fast Feedback**: Quick-running tests that provide immediate validation

### Test Structure

```
component/
└── test/                    # Integration tests for the component
    ├── test_server_works.*  # Basic server functionality tests
    ├── build.test.*         # Build process validation
    └── routing.test.*       # Core routing/navigation tests
```

### Test Implementation

When implementing tests:
- Focus on critical user paths and core functionality
- Write 2-3 sanity tests that verify the component works
- Keep tests simple and maintainable
- Prioritize integration over unit testing
- Ensure tests can run independently

## Project Context & Architecture

### System Overview
TrendScout is a **serverless microservices platform** for social media monitoring with three core layers:

1. **Data Ingestion Layer ("The Scouts")** - Go services on Cloud Run collecting social media data
2. **Data Processing Layer ("The Brain")** - Go services with ML/NLP for sentiment analysis  
3. **Notification & Reporting Engine** - Real-time alerts and periodic reports

### Technical Stack Matrix
| Component | Technology | Deployment | Purpose |
|-----------|------------|------------|---------|
| Frontend | React + Vite + Tailwind | GCS + CDN | User dashboard and analytics |
| API Gateway | Go + Gin | Cloud Run | Request routing and auth |
| Microservices | Go | Cloud Run | Business logic services |
| Database | MongoDB Atlas | GCP | Document storage |
| Messaging | Cloud Pub/Sub | GCP | Event-driven communication |
| Scheduling | Cloud Scheduler | GCP | Automated data ingestion |
| ML/NLP | Google Natural Language API | GCP | Sentiment analysis |

### Core Architecture Patterns
- **Microservices**: Independent, loosely coupled services
- **Event-Driven**: Pub/Sub messaging for asynchronous processing  
- **Serverless**: Cloud Run for auto-scaling and cost optimization
- **Circuit Breaker**: Resilient external API integration
- **Domain-Driven Design**: Business-focused service boundaries

## Development Standards

### Code Organization
```
TrendScout/
├── schemas/           # Single source of truth for data models
│   ├── user.schema.json
│   ├── project.schema.json
│   ├── raw-data.schema.json
│   └── insight.schema.json
├── frontend/          # React + TypeScript
│   ├── src/components/ # UI components  
│   ├── src/hooks/     # Custom React hooks
│   ├── src/services/  # API clients
│   ├── src/types/     # Auto-generated TypeScript types
│   └── src/store/     # State management
├── backend/           # Go microservices
│   ├── cmd/           # Service entry points
│   ├── internal/      # Private business logic
│   │   └── models/    # Auto-generated Go structs
│   ├── pkg/           # Shared utilities
│   └── api/           # HTTP handlers
├── scripts/           # Code generation scripts
│   ├── generate-types.js  # TypeScript generator
│   └── generate-structs.go # Go struct generator
└── docs/              # Documentation
```

### Quality Standards
- **Go Standards**: Follow `@docs/STANDARDS-GO.md` patterns
- **React Standards**: Follow `@docs/STANDARDS-NODE.md` patterns  
- **Error Handling**: Environment-aware error strategies (fail fast vs degrade)
- **Testing**: Integration-focused with API mocking
- **Logging**: Structured JSON logging with correlation IDs

## Project Commands

### Social Media Monitoring Commands

**`/ingest [source] [project]`** - Data ingestion operations
```bash
# Configure and test data ingestion
/ingest twitter --project demo-project --validate
/ingest reddit --keywords "golang,ai" --dry-run
```

**`/analyze sentiment [text|project]`** - Sentiment analysis workflows  
```bash
# Analyze sentiment for project data
/analyze sentiment --project proj-123 --timeframe "24h"
/analyze sentiment "This product is amazing!" --detailed
```

**`/monitor [project]`** - Real-time monitoring setup
```bash
# Setup monitoring and alerts
/monitor project-456 --alerts sentiment --threshold 0.7
/monitor --dashboard --metrics engagement,sentiment,volume
```

**`/report [type] [project]`** - Analytics and reporting
```bash
# Generate insights and reports
/report daily --project proj-789 --format email
/report competitor-analysis --projects "proj-1,proj-2"
```

### Cloud Platform Commands

**`/deploy [service] [environment]`** - GCP deployment workflows
```bash
# Deploy services to Cloud Run
/deploy api-gateway --env production --validate
/deploy data-processing --env staging --logs
```

**`/scale [service]`** - Auto-scaling configuration
```bash
# Configure service scaling
/scale ingestion-service --min 1 --max 10 --cpu-threshold 70
```

## Development Specializations

### Backend Development
- Go microservices, Cloud Run patterns, error handling
- Keywords: "service", "api", "microservice", "cloud run"

### Frontend Development  
- React components, dashboard, real-time updates
- Keywords: "component", "dashboard", "chart", "real-time"

### Data Pipeline Work
- Ingestion, processing, sentiment analysis, MongoDB
- Keywords: "ingestion", "processing", "sentiment", "pipeline"

### Infrastructure Work
- GCP services, deployment, monitoring, scaling
- Keywords: "deploy", "infrastructure", "cloud", "scaling"

## AI-Assisted Development Workflows

### Feature Development Pattern
```bash
# 1. Planning & Design Phase
/analyze @docs/project_architecture.md --focus feature_design
/design feature --type [backend|frontend] --component [service_name]

# 2. Implementation Phase  
/implement service --type go --name [service_name]
/implement component --type react --name [ComponentName]
/implement api --type rest --resource [resource_name]

# 3. Testing & Validation Phase
/test generate --type integration --feature [service_name]
/test performance --component [pipeline_name]
```

### Data Pipeline Workflows
```bash
# Ingestion pipeline development
/implement ingestion --source twitter --type go
/analyze pipeline --component data_processing --bottlenecks

# Sentiment analysis workflows  
/implement analyzer --type sentiment --nlp google
/test sentiment --data @testdata/social_posts.json
```

### Microservices Patterns
```bash
# Service development
/implement microservice --name user_service --patterns repository,circuit-breaker
/implement api-gateway --auth firebase --routing gin

# Inter-service communication
/implement pubsub --topic insights_processed --subscriber notification_service
/implement circuit-breaker --service external_api --timeout 30s
```

## Quality Gates & Validation

### Mandatory Quality Checks
1. **Standards Compliance**: Code follows STANDARDS-GO.md and STANDARDS-NODE.md
2. **Error Handling**: Environment-aware error strategies implemented
3. **Testing Coverage**: ≥80% for critical paths, integration tests for workflows
4. **Security Validation**: Input sanitization, auth middleware, secret management
5. **Performance Targets**: API <200ms, frontend <2s load, data processing <5min
6. **Cloud Run Compliance**: Health checks, graceful shutdown, resource limits

### Project-Specific Validations
```bash
# Backend service validation
go test ./... --coverage 80
go vet ./...
staticcheck ./...

# Frontend validation  
npm run test
npm run lint
npm run type-check
npm run build

# Integration validation
/test integration --services api-gateway,user-service
/test e2e --workflow user-signup-to-insights
```

### Architecture Compliance
- **Microservices**: Services are independently deployable
- **Event-Driven**: Async communication via Pub/Sub
- **Cloud-Native**: Services designed for Cloud Run
- **Security**: Firebase Auth, input validation, secure secrets
- **Observability**: Structured logging, health checks, metrics

## Performance & Scalability Targets

### Service Performance Budgets
- **API Gateway**: <200ms response time (95th percentile)
- **Data Ingestion**: Process 1000 posts/minute per service instance
- **Sentiment Analysis**: <5 seconds per batch (100 posts)
- **Frontend Dashboard**: <2 seconds initial load, <500ms updates
- **Real-time Updates**: <1 second WebSocket message delivery

### Cloud Run Configuration
```yaml
# Standard service configuration
resources:
  limits:
    cpu: "1000m"
    memory: "512Mi"
scaling:
  minReplicas: 1
  maxReplicas: 10
  concurrency: 10
```

### MongoDB Performance
- **Connection Pooling**: Max 50 connections per service
- **Query Performance**: <100ms for dashboard queries
- **Indexing Strategy**: Optimized for time-series data and user queries

## Integration Patterns

### External API Integration
- **Twitter/X API**: Rate limiting, exponential backoff, circuit breaker
- **Reddit API**: Bulk data fetching, error handling
- **Google Natural Language**: Batch processing, cost optimization
- **Firebase Auth**: JWT validation, user session management

### Event-Driven Messaging
- **Data Ingested**: Raw data available for processing
- **Processing Complete**: Insights ready for user consumption  
- **Alert Triggered**: Sentiment threshold exceeded
- **Report Generated**: Scheduled analytics ready

### Real-time Features
- **WebSocket Connections**: Real-time dashboard updates
- **Server-Sent Events**: Alert notifications
- **Progressive Updates**: Incremental data loading

## Monitoring & Observability

### Logging Strategy
- **Structured JSON**: All services use consistent log format
- **Correlation IDs**: Track requests across service boundaries
- **Context-Aware**: Include user, project, and operation context
- **Security-Conscious**: Never log sensitive data

### Metrics & Alerts  
- **Business Metrics**: User engagement, data processing volume
- **Technical Metrics**: Response times, error rates, resource usage
- **Custom Metrics**: Sentiment trends, social media mentions
- **SLA Monitoring**: 99.9% uptime with automated alerting

## Security & Compliance

### Authentication & Authorization
- **Firebase Authentication**: JWT token validation
- **Role-Based Access**: User, project-level permissions
- **API Security**: Rate limiting, input validation, CORS
- **Session Management**: Secure token handling

### Data Protection
- **Encryption**: TLS 1.3 in transit, AES-256 at rest
- **PII Handling**: Minimal collection, secure storage
- **Data Retention**: Configurable retention policies
- **Audit Logging**: Security event tracking

### Cloud Security
- **VPC**: Private subnets for backend services
- **IAM**: Principle of least privilege
- **Secrets Management**: Google Secret Manager
- **Network Security**: Firewall rules, private connectivity

## Development Environment

### Local Setup Commands
```bash
# Initial setup
make setup  # Install tools, dependencies, and generate types

# Schema management
make generate           # Generate both TypeScript and Go types
make generate-types     # Generate TypeScript types only
make generate-structs   # Generate Go structs only
make validate-schemas   # Validate JSON schemas

# Frontend development
cd frontend && npm install && npm run dev

# Backend development  
cd backend && go mod tidy && go run cmd/api/main.go

# Full stack development
make dev    # Runs both frontend and backend
make test   # Comprehensive test suite
make build  # Production build
```

### AI-Assisted Development Setup
```bash
# Configure AI tools for TrendScout
export TRENDSCOUNT_PROJECT_ROOT="/path/to/trendscount"
export AI_CONTEXT_FILES="STANDARDS-GO.md,STANDARDS-NODE.md,docs/"

# AI development aliases
alias ai-implement="claude-code implement --project trendscount"
alias ai-review="claude-code review --standards STANDARDS-GO.md,STANDARDS-NODE.md"
alias ai-test="claude-code test --coverage 80"
```

## Best Practices Summary

### Development Do's ✅
- Follow domain-driven design principles
- Use event-driven patterns for service communication
- Implement comprehensive error handling with environment awareness
- Write integration tests for critical user workflows
- Use structured logging with correlation IDs
- Follow Cloud Run best practices for containerized services
- Implement circuit breakers for external API calls

### Development Don'ts ❌
- Don't bypass authentication/authorization checks
- Don't ignore rate limiting for external APIs
- Don't store sensitive data in logs or client-side code
- Don't deploy without proper health checks
- Don't skip input validation and sanitization
- Don't hardcode configuration values
- Don't ignore performance budgets and SLA targets

### AI Assistance Guidelines
- Always provide complete context including architecture docs
- Use AI for iterative development and pattern implementation
- Validate AI-generated code against project standards
- Leverage AI for complex sentiment analysis and data processing logic
- Use AI to optimize Cloud Run service configurations
- Get AI assistance for comprehensive testing strategies

---

**Last Updated**: September 2025  
**Project Phase**: Active Development