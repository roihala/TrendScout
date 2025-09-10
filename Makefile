# TrendScout Makefile
# Handles schema generation, development, testing, and deployment

PROJECT_ID=traiper
ACCOUNT=roihalamish@gmail.com
ZONE=us-central1
DOCKER_REGISTRY=us-central1-docker.pkg.dev
REPO=$(DOCKER_REGISTRY)/$(PROJECT_ID)/microservices-repo
SERVICE_ACCOUNT=491426715155-compute@developer.gserviceaccount.com
CLUSTER_NAME=pipeline-autopilot

.PHONY: help
help: ## Show this help message
	@echo "TrendScout - Social Media Monitoring Platform"
	@echo ""
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

# === SCHEMA GENERATION ===

.PHONY: generate
generate: generate-types generate-structs ## Generate all types from schemas

.PHONY: generate-types
generate-types: ## Generate TypeScript types from JSON schemas
	@echo "🔧 Generating TypeScript types..."
	@cd scripts && node generate-types.js
	@echo "✅ TypeScript types generated"

.PHONY: generate-structs
generate-structs: ## Generate Go structs from JSON schemas
	@echo "🔧 Generating Go structs..."
	@cd scripts && go run generate-structs.go
	@echo "✅ Go structs generated"

.PHONY: validate-schemas
validate-schemas: ## Validate all JSON schema files
	@echo "🔍 Validating JSON schemas..."
	@for file in schemas/*.schema.json; do \
		echo "  Checking $$file..."; \
		python3 -m json.tool "$$file" > /dev/null || exit 1; \
	done
	@echo "✅ All schemas are valid"

# === DEVELOPMENT ===

.PHONY: dev
dev: ## Run both frontend and backend in development mode
	@echo "🚀 Starting development servers..."
	@make -j2 dev-frontend dev-backend

.PHONY: dev-frontend
dev-frontend: ## Run frontend development server
	@echo "🎨 Starting frontend..."
	@cd frontend && npm run dev

.PHONY: dev-backend
dev-backend: ## Run backend development server
	@echo "⚙️  Starting backend..."
	@cd backend && go run cmd/api-gateway/main.go

# === INSTALLATION ===

.PHONY: install
install: install-frontend install-backend ## Install all dependencies

.PHONY: install-frontend
install-frontend: ## Install frontend dependencies
	@echo "📦 Installing frontend dependencies..."
	@cd frontend && npm install

.PHONY: install-backend
install-backend: ## Install backend dependencies
	@echo "📦 Installing backend dependencies..."
	@cd backend && go mod download

.PHONY: install-tools
install-tools: ## Install required development tools
	@echo "🛠️  Installing development tools..."
	@npm install -g json-schema-to-typescript
	@go install github.com/cosmtrek/air@latest
	@echo "✅ Development tools installed"

# === TESTING ===

.PHONY: test
test: test-frontend test-backend ## Run all tests

.PHONY: test-frontend
test-frontend: ## Run frontend tests
	@echo "🧪 Running frontend tests..."
	@cd frontend && npm test

.PHONY: test-backend
test-backend: ## Run backend tests
	@echo "🧪 Running backend tests..."
	@cd backend && go test ./...

.PHONY: test-coverage
test-coverage: ## Run tests with coverage
	@echo "📊 Running tests with coverage..."
	@cd backend && go test -cover ./...
	@cd frontend && npm run test:coverage

# === BUILDING ===

.PHONY: build
build: build-frontend build-backend ## Build for production

.PHONY: build-frontend
build-frontend: generate-types ## Build frontend for production
	@echo "🏗️  Building frontend..."
	@cd frontend && npm run build

.PHONY: build-backend
build-backend: generate-structs ## Build backend for production
	@echo "🏗️  Building backend..."
	@cd backend && go build -o bin/api-gateway cmd/api-gateway/main.go
	@cd backend && go build -o bin/data-ingestion cmd/data-ingestion/main.go
	@cd backend && go build -o bin/data-processing cmd/data-processing/main.go

# === DOCKER ===

.PHONY: docker-build
docker-build: ## Build Docker images
	@echo "🐳 Building Docker images..."
	@docker build -t trendscount/frontend:latest -f frontend/Dockerfile frontend/
	@docker build -t trendscount/api-gateway:latest -f backend/cmd/api-gateway/Dockerfile backend/
	@docker build -t trendscount/data-ingestion:latest -f backend/cmd/data-ingestion/Dockerfile backend/
	@docker build -t trendscount/data-processing:latest -f backend/cmd/data-processing/Dockerfile backend/

.PHONY: docker-run
docker-run: ## Run services with Docker Compose
	@echo "🐳 Starting services..."
	@docker-compose up

# === LINTING & FORMATTING ===

.PHONY: lint
lint: lint-frontend lint-backend ## Run all linters

.PHONY: lint-frontend
lint-frontend: ## Lint frontend code
	@echo "🔍 Linting frontend..."
	@cd frontend && npm run lint

.PHONY: lint-backend
lint-backend: ## Lint backend code
	@echo "🔍 Linting backend..."
	@cd backend && golangci-lint run

.PHONY: format
format: format-frontend format-backend ## Format all code

.PHONY: format-frontend
format-frontend: ## Format frontend code
	@echo "✨ Formatting frontend..."
	@cd frontend && npm run format

.PHONY: format-backend
format-backend: ## Format backend code
	@echo "✨ Formatting backend..."
	@cd backend && go fmt ./...

# === DEPLOYMENT ===

.PHONY: deploy-staging
deploy-staging: build ## Deploy to staging environment
	@echo "🚀 Deploying to staging..."
	@gcloud run deploy api-gateway-staging \
		--source backend/ \
		--region us-central1 \
		--platform managed

.PHONY: deploy-production
deploy-production: build ## Deploy to production environment
	@echo "🚀 Deploying to production..."
	@echo "⚠️  Production deployment requires confirmation"
	@read -p "Are you sure? (y/N): " confirm && [ "$$confirm" = "y" ] || exit 1
	@gcloud run deploy api-gateway \
		--source backend/ \
		--region us-central1 \
		--platform managed

# === CLEANUP ===

.PHONY: clean
clean: ## Clean build artifacts
	@echo "🧹 Cleaning build artifacts..."
	@rm -rf frontend/dist
	@rm -rf backend/bin
	@rm -rf backend/tmp
	@echo "✅ Cleaned"

.PHONY: clean-all
clean-all: clean ## Clean everything including dependencies
	@echo "🧹 Deep cleaning..."
	@rm -rf frontend/node_modules
	@rm -rf backend/vendor
	@echo "✅ All cleaned"

# === UTILITIES ===

.PHONY: setup
setup: install-tools install generate ## Initial project setup
	@echo "✅ Project setup complete!"
	@echo ""
	@echo "Next steps:"
	@echo "  1. Configure your .env files"
	@echo "  2. Run 'make dev' to start development"
	@echo "  3. Run 'make test' to verify everything works"

.PHONY: check-env
check-env: ## Check required environment variables
	@echo "🔍 Checking environment variables..."
	@test -n "$$GOOGLE_CLOUD_PROJECT" || (echo "❌ GOOGLE_CLOUD_PROJECT not set" && exit 1)
	@test -n "$$MONGODB_URI" || (echo "❌ MONGODB_URI not set" && exit 1)
	@test -n "$$FIREBASE_PROJECT_ID" || (echo "❌ FIREBASE_PROJECT_ID not set" && exit 1)
	@echo "✅ All required environment variables are set"

.PHONY: logs
logs: ## Show application logs
	@echo "📋 Showing logs..."
	@gcloud logging read "resource.type=cloud_run_revision" --limit 50 --format json

# Default target
.DEFAULT_GOAL := help