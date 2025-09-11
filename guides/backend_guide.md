# TrendScout Backend Development Guide: Twitter Narration Platform

**Author:** Claude Code Assistant  
**Date:** September 11, 2025  
**Version:** 2.0

## Table of Contents

1. [Introduction and Architecture Overview](#introduction)
2. [Phase 1: Development Environment Setup](#phase-1)
3. [Phase 2: Core Infrastructure and Configuration](#phase-2)
4. [Phase 3: Database Layer Implementation](#phase-3)
5. [Phase 4: API Gateway Service](#phase-4)
6. [Phase 5: Authentication and Security](#phase-5)
7. [Phase 6: Twitter Integration Service](#phase-6)
8. [Phase 7: Content Curation Service](#phase-7)
9. [Phase 8: Narrative Generation Service](#phase-8)
10. [Phase 9: Audio Processing Service](#phase-9)
11. [Phase 10: Voice Command Service](#phase-10)
12. [Phase 11: User Preferences Service](#phase-11)
13. [Phase 12: Testing and Quality Assurance](#phase-12)
14. [Phase 13: Deployment and Operations](#phase-13)
15. [Phase 14: Monitoring and Observability](#phase-14)

---

## Introduction and Architecture Overview {#introduction}

TrendScout's backend represents a revolutionary cloud-native microservices architecture designed to transform Twitter consumption into personalized, narrated audio experiences. Built on Google Cloud Platform using Go as the primary language, the backend orchestrates complex data flows from Twitter API integration through AI-powered content curation to narrative generation and audio synthesis. This guide provides a systematic approach to building the TrendScout backend, specifically structured for creating an audio-first Twitter experience platform.

The backend architecture embraces serverless principles through Google Cloud Run, enabling automatic scaling from zero to thousands of concurrent requests while maintaining cost-efficiency through a pay-per-use model. The system processes Twitter timelines for millions of users, applies advanced natural language processing for content curation and narrative creation, and delivers personalized audio digests through a responsive API layer optimized for mobile and web audio players.

The microservices architecture consists of specialized services each responsible for specific domains: Twitter Integration Service for connecting to Twitter APIs and managing user accounts, Content Curation Service for filtering and organizing tweets into meaningful stories, Narrative Generation Service for creating engaging audio scripts, Audio Processing Service for text-to-speech synthesis and audio optimization, Voice Command Service for processing user voice interactions, and User Preferences Service for managing personalization settings. These services communicate through Cloud Pub/Sub for asynchronous messaging and share data through MongoDB Atlas for persistent storage.

This guide follows a phase-based implementation approach where each phase builds upon previous foundations while maintaining clear separation of concerns. Each phase includes detailed implementation steps, code examples, configuration requirements, testing procedures, and verification guidelines. The modular structure enables independent service development while ensuring overall system coherence and optimal audio experience delivery.

## Phase 1: Development Environment Setup {#phase-1}

The foundation of successful backend development begins with a properly configured development environment optimized for audio-first application development. This phase establishes the Go development ecosystem, configures Google Cloud SDK for local development with audio processing capabilities, sets up MongoDB connectivity for user and content data, and implements essential development tools including audio testing utilities.

### Step 1.1: Install Go and Essential Tools

Go installation forms the cornerstone of TrendScout backend development. The language's excellent concurrency support makes it ideal for building audio streaming services and real-time Twitter data processing.

Install Go 1.21 or later:

```bash
# Download and install Go from https://golang.org/dl/
# Or use package manager:

# macOS
brew install go

# Ubuntu/Debian
sudo apt update
sudo apt install golang-go

# Verify installation
go version
```

Configure Go environment variables in your shell profile:

```bash
# Add to ~/.bashrc, ~/.zshrc, or equivalent
export GOPATH=$HOME/go
export PATH=$PATH:$GOPATH/bin
export GO111MODULE=on
```

Install essential Go development tools for audio processing:

```bash
# Install Air for hot reloading
go install github.com/cosmtrek/air@latest

# Install golangci-lint for comprehensive linting
curl -sSfL https://raw.githubusercontent.com/golangci/golangci-lint/master/install.sh | sh -s -- -b $(go env GOPATH)/bin v1.54.2

# Install Go tools for IDE support
go install golang.org/x/tools/gopls@latest
go install golang.org/x/tools/cmd/goimports@latest
go install github.com/go-delve/delve/cmd/dlv@latest

# Install mockgen for generating test mocks
go install github.com/golang/mock/mockgen@latest

# Install migrate for database migrations
go install -tags 'mongodb' github.com/golang-migrate/migrate/v4/cmd/migrate@latest

# Install FFmpeg for audio processing (if not available via Go packages)
# macOS
brew install ffmpeg

# Ubuntu/Debian
sudo apt install ffmpeg
```

### Step 1.2: Initialize Go Module Structure for Audio Platform

The Go module system provides dependency management and versioning for TrendScout backend services. Each microservice maintains its own module for independent deployment while sharing common packages for audio processing and Twitter integration.

Create the backend project structure:

```bash
mkdir -p trendscout-backend
cd trendscout-backend

# Initialize Go module
go mod init github.com/trendscout/backend

# Create project structure optimized for audio platform
mkdir -p {cmd,internal,pkg,configs,deployments,scripts,test,assets}
mkdir -p cmd/{api-gateway,twitter-service,curation-service,narrative-service,audio-service,voice-service,preferences-service}
mkdir -p internal/{models,database,auth,middleware,utils,twitter,audio,narrative}
mkdir -p pkg/{logger,errors,validation,httpclient,audioutils,twitterclient}
mkdir -p deployments/{docker,kubernetes,terraform}
mkdir -p scripts/{migrations,seeds,audio-processing}
mkdir -p test/{integration,e2e,fixtures,audio-fixtures}
mkdir -p assets/{audio-samples,voice-profiles,narrative-templates}
```

Create the project layout documentation:

```bash
cat > PROJECT_LAYOUT.md << 'EOF'
# TrendScout Backend Project Layout

## Directory Structure

```
trendscout-backend/
├── cmd/                      # Application entry points
│   ├── api-gateway/         # API Gateway service main
│   ├── twitter-service/     # Twitter integration service main
│   ├── curation-service/    # Content curation service main
│   ├── narrative-service/   # Narrative generation service main
│   ├── audio-service/       # Audio processing service main
│   ├── voice-service/       # Voice command service main
│   └── preferences-service/ # User preferences service main
├── internal/                # Private application code
│   ├── models/             # Data models and DTOs
│   ├── database/           # Database connections and queries
│   ├── auth/               # Authentication logic
│   ├── middleware/         # HTTP middleware
│   ├── twitter/            # Twitter API integration
│   ├── audio/              # Audio processing logic
│   ├── narrative/          # Narrative generation logic
│   └── utils/              # Internal utilities
├── pkg/                     # Public library code
│   ├── logger/             # Structured logging
│   ├── errors/             # Error handling
│   ├── validation/         # Input validation
│   ├── httpclient/         # HTTP client utilities
│   ├── audioutils/         # Audio processing utilities
│   └── twitterclient/      # Twitter API client
├── configs/                # Configuration files
├── deployments/            # Deployment configurations
├── scripts/                # Build and utility scripts
├── assets/                 # Static assets
│   ├── audio-samples/      # Sample audio files
│   ├── voice-profiles/     # Voice configuration profiles
│   └── narrative-templates/# Narrative generation templates
└── test/                   # Test files and fixtures
```
EOF
```

### Step 1.3: Configure Google Cloud SDK for Audio Services

Google Cloud SDK provides local development tools for testing Cloud Run services, accessing Cloud APIs including Text-to-Speech and Natural Language APIs, and managing deployments with audio processing capabilities.

Install Google Cloud SDK with audio processing components:

```bash
# Download and install from https://cloud.google.com/sdk/docs/install
# Or use package manager:

# macOS
brew install google-cloud-sdk

# Ubuntu/Debian
echo "deb [signed-by=/usr/share/keyrings/cloud.google.gpg] https://packages.cloud.google.com/apt cloud-sdk main" | sudo tee -a /etc/apt/sources.list.d/google-cloud-sdk.list
curl https://packages.cloud.google.com/apt/doc/apt-key.gpg | sudo apt-key --keyring /usr/share/keyrings/cloud.google.gpg add -
sudo apt update && sudo apt install google-cloud-sdk

# Initialize gcloud
gcloud init

# Set default project
gcloud config set project trendscout-prod

# Authenticate application default credentials
gcloud auth application-default login

# Enable required APIs for audio platform
gcloud services enable texttospeech.googleapis.com
gcloud services enable language.googleapis.com
gcloud services enable pubsub.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable storage.googleapis.com
```

Install emulators for local development:

```bash
# Install beta components for emulators
gcloud components install beta

# Install Pub/Sub emulator for message queuing
gcloud components install pubsub-emulator

# Install Cloud Firestore emulator (for Firebase Auth)
gcloud components install cloud-firestore-emulator
```

### Step 1.4: Set Up MongoDB Connection for Audio Platform

MongoDB Atlas provides the primary data store for TrendScout, storing user preferences, Twitter data, audio digests, and narrative templates. The connection setup includes optimizations for audio metadata and streaming support.

Install MongoDB Go driver and audio processing dependencies:

```bash
go get go.mongodb.org/mongo-driver/mongo
go get go.mongodb.org/mongo-driver/bson
go get go.mongodb.org/mongo-driver/bson/primitive
```

Create MongoDB connection configuration at `internal/database/mongodb.go`:

```go
package database

import (
    "context"
    "fmt"
    "time"

    "go.mongodb.org/mongo-driver/mongo"
    "go.mongodb.org/mongo-driver/mongo/options"
    "go.mongodb.org/mongo-driver/mongo/readpref"
)

type Config struct {
    URI            string
    Database       string
    MaxPoolSize    uint64
    MinPoolSize    uint64
    MaxConnIdleTime time.Duration
    Timeout        time.Duration
}

type MongoDB struct {
    client   *mongo.Client
    database *mongo.Database
    config   Config
}

// Collections for audio platform
const (
    UsersCollection           = "users"
    TwitterAccountsCollection = "twitter_accounts"
    DigestsCollection        = "digests"
    AudioFilesCollection     = "audio_files"
    ChannelsCollection       = "channels"
    PreferencesCollection    = "preferences"
    VoiceProfilesCollection  = "voice_profiles"
    NarrativeTemplatesCollection = "narrative_templates"
)

// NewMongoDB creates a new MongoDB connection optimized for audio platform
func NewMongoDB(config Config) (*MongoDB, error) {
    ctx, cancel := context.WithTimeout(context.Background(), config.Timeout)
    defer cancel()

    clientOptions := options.Client().
        ApplyURI(config.URI).
        SetMaxPoolSize(config.MaxPoolSize).
        SetMinPoolSize(config.MinPoolSize).
        SetMaxConnIdleTime(config.MaxConnIdleTime).
        SetServerSelectionTimeout(config.Timeout).
        SetRetryWrites(true).
        SetRetryReads(true)

    client, err := mongo.Connect(ctx, clientOptions)
    if err != nil {
        return nil, fmt.Errorf("failed to connect to MongoDB: %w", err)
    }

    // Verify connection
    if err := client.Ping(ctx, readpref.Primary()); err != nil {
        return nil, fmt.Errorf("failed to ping MongoDB: %w", err)
    }

    db := &MongoDB{
        client:   client,
        database: client.Database(config.Database),
        config:   config,
    }

    // Create indexes for audio platform
    if err := db.createIndexes(ctx); err != nil {
        return nil, fmt.Errorf("failed to create indexes: %w", err)
    }

    return db, nil
}

// createIndexes creates database indexes optimized for audio platform queries
func (m *MongoDB) createIndexes(ctx context.Context) error {
    indexes := []struct {
        collection string
        index     mongo.IndexModel
    }{
        {
            collection: DigestsCollection,
            index: mongo.IndexModel{
                Keys: map[string]int{
                    "user_id":    1,
                    "created_at": -1,
                },
            },
        },
        {
            collection: DigestsCollection,
            index: mongo.IndexModel{
                Keys: map[string]int{
                    "status": 1,
                    "created_at": -1,
                },
            },
        },
        {
            collection: AudioFilesCollection,
            index: mongo.IndexModel{
                Keys: map[string]int{
                    "digest_id": 1,
                    "segment":   1,
                },
            },
        },
        {
            collection: TwitterAccountsCollection,
            index: mongo.IndexModel{
                Keys: map[string]int{
                    "user_id": 1,
                },
                Options: options.Index().SetUnique(true),
            },
        },
        {
            collection: ChannelsCollection,
            index: mongo.IndexModel{
                Keys: map[string]int{
                    "user_id": 1,
                    "name": 1,
                },
            },
        },
    }

    for _, idx := range indexes {
        collection := m.database.Collection(idx.collection)
        _, err := collection.Indexes().CreateOne(ctx, idx.index)
        if err != nil {
            return fmt.Errorf("failed to create index on %s: %w", idx.collection, err)
        }
    }

    return nil
}

// GetDatabase returns the database instance
func (m *MongoDB) GetDatabase() *mongo.Database {
    return m.database
}

// GetCollection returns a collection from the database
func (m *MongoDB) GetCollection(name string) *mongo.Collection {
    return m.database.Collection(name)
}

// Close closes the MongoDB connection
func (m *MongoDB) Close(ctx context.Context) error {
    return m.client.Disconnect(ctx)
}

// Health checks the health of the MongoDB connection
func (m *MongoDB) Health(ctx context.Context) error {
    return m.client.Ping(ctx, readpref.Primary())
}
```

### Step 1.5: Environment Configuration for Audio Platform

Environment configuration enables different settings for development, staging, and production environments, including audio processing parameters, Twitter API credentials, and Text-to-Speech configuration.

Create environment configuration at `configs/config.go`:

```go
package configs

import (
    "fmt"
    "os"
    "strconv"
    "time"

    "github.com/joho/godotenv"
)

type Config struct {
    Environment string
    Server      ServerConfig
    Database    DatabaseConfig
    Auth        AuthConfig
    GCP         GCPConfig
    External    ExternalConfig
    Audio       AudioConfig
    Twitter     TwitterConfig
}

type ServerConfig struct {
    Port         string
    Host         string
    ReadTimeout  time.Duration
    WriteTimeout time.Duration
    IdleTimeout  time.Duration
}

type DatabaseConfig struct {
    MongoDB MongoDBConfig
}

type MongoDBConfig struct {
    URI             string
    Database        string
    MaxPoolSize     uint64
    MinPoolSize     uint64
    MaxConnIdleTime time.Duration
    Timeout         time.Duration
}

type AuthConfig struct {
    FirebaseProjectID string
    JWTSecret        string
    TokenExpiry      time.Duration
}

type GCPConfig struct {
    ProjectID       string
    Region         string
    PubSubTopic    string
    StorageBucket  string
    TTSKey         string
    NaturalLangKey string
}

type ExternalConfig struct {
    StripeKey   string
    SendGridKey string
}

type AudioConfig struct {
    DefaultVoice     string
    SampleRate       int
    BitRate          int
    Format           string
    MaxDuration      time.Duration
    StoragePath      string
    StreamingEnabled bool
}

type TwitterConfig struct {
    ClientID     string
    ClientSecret string
    BearerToken  string
    CallbackURL  string
    RateLimit    TwitterRateLimit
}

type TwitterRateLimit struct {
    RequestsPerWindow int
    WindowDuration    time.Duration
}

// Load loads configuration from environment variables
func Load() (*Config, error) {
    // Load .env file if it exists
    _ = godotenv.Load()

    config := &Config{
        Environment: getEnv("ENVIRONMENT", "development"),
        Server: ServerConfig{
            Port:         getEnv("SERVER_PORT", "8080"),
            Host:         getEnv("SERVER_HOST", "0.0.0.0"),
            ReadTimeout:  getDurationEnv("SERVER_READ_TIMEOUT", 15*time.Second),
            WriteTimeout: getDurationEnv("SERVER_WRITE_TIMEOUT", 15*time.Second),
            IdleTimeout:  getDurationEnv("SERVER_IDLE_TIMEOUT", 60*time.Second),
        },
        Database: DatabaseConfig{
            MongoDB: MongoDBConfig{
                URI:             getEnv("MONGODB_URI", "mongodb://localhost:27017"),
                Database:        getEnv("MONGODB_DATABASE", "trendscout"),
                MaxPoolSize:     getUint64Env("MONGODB_MAX_POOL_SIZE", 100),
                MinPoolSize:     getUint64Env("MONGODB_MIN_POOL_SIZE", 10),
                MaxConnIdleTime: getDurationEnv("MONGODB_MAX_CONN_IDLE_TIME", 10*time.Minute),
                Timeout:         getDurationEnv("MONGODB_TIMEOUT", 10*time.Second),
            },
        },
        Auth: AuthConfig{
            FirebaseProjectID: getEnv("FIREBASE_PROJECT_ID", ""),
            JWTSecret:        getEnv("JWT_SECRET", ""),
            TokenExpiry:      getDurationEnv("TOKEN_EXPIRY", 24*time.Hour),
        },
        GCP: GCPConfig{
            ProjectID:       getEnv("GCP_PROJECT_ID", ""),
            Region:         getEnv("GCP_REGION", "us-central1"),
            PubSubTopic:    getEnv("PUBSUB_TOPIC", "digest-generation"),
            StorageBucket:  getEnv("GCP_STORAGE_BUCKET", ""),
            TTSKey:         getEnv("GCP_TTS_KEY", ""),
            NaturalLangKey: getEnv("GCP_NATURAL_LANG_KEY", ""),
        },
        External: ExternalConfig{
            StripeKey:   getEnv("STRIPE_KEY", ""),
            SendGridKey: getEnv("SENDGRID_KEY", ""),
        },
        Audio: AudioConfig{
            DefaultVoice:     getEnv("AUDIO_DEFAULT_VOICE", "en-US-Journey-D"),
            SampleRate:       getIntEnv("AUDIO_SAMPLE_RATE", 24000),
            BitRate:          getIntEnv("AUDIO_BIT_RATE", 64000),
            Format:           getEnv("AUDIO_FORMAT", "mp3"),
            MaxDuration:      getDurationEnv("AUDIO_MAX_DURATION", 45*time.Minute),
            StoragePath:      getEnv("AUDIO_STORAGE_PATH", "/tmp/audio"),
            StreamingEnabled: getBoolEnv("AUDIO_STREAMING_ENABLED", true),
        },
        Twitter: TwitterConfig{
            ClientID:     getEnv("TWITTER_CLIENT_ID", ""),
            ClientSecret: getEnv("TWITTER_CLIENT_SECRET", ""),
            BearerToken:  getEnv("TWITTER_BEARER_TOKEN", ""),
            CallbackURL:  getEnv("TWITTER_CALLBACK_URL", ""),
            RateLimit: TwitterRateLimit{
                RequestsPerWindow: getIntEnv("TWITTER_RATE_LIMIT_REQUESTS", 300),
                WindowDuration:    getDurationEnv("TWITTER_RATE_LIMIT_WINDOW", 15*time.Minute),
            },
        },
    }

    return config, nil
}

func getEnv(key, defaultValue string) string {
    if value := os.Getenv(key); value != "" {
        return value
    }
    return defaultValue
}

func getDurationEnv(key string, defaultValue time.Duration) time.Duration {
    if value := os.Getenv(key); value != "" {
        if duration, err := time.ParseDuration(value); err == nil {
            return duration
        }
    }
    return defaultValue
}

func getUint64Env(key string, defaultValue uint64) uint64 {
    if value := os.Getenv(key); value != "" {
        if intVal, err := strconv.ParseUint(value, 10, 64); err == nil {
            return intVal
        }
    }
    return defaultValue
}

func getIntEnv(key string, defaultValue int) int {
    if value := os.Getenv(key); value != "" {
        if intVal, err := strconv.Atoi(value); err == nil {
            return intVal
        }
    }
    return defaultValue
}

func getBoolEnv(key string, defaultValue bool) bool {
    if value := os.Getenv(key); value != "" {
        if boolVal, err := strconv.ParseBool(value); err == nil {
            return boolVal
        }
    }
    return defaultValue
}
```

Create development environment file `.env.development`:

```bash
# Server Configuration
ENVIRONMENT=development
SERVER_PORT=8080
SERVER_HOST=0.0.0.0

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017
MONGODB_DATABASE=trendscout_dev
MONGODB_MAX_POOL_SIZE=50
MONGODB_MIN_POOL_SIZE=5

# Firebase Configuration
FIREBASE_PROJECT_ID=trendscout-dev
JWT_SECRET=development-secret-key-change-in-production

# GCP Configuration
GCP_PROJECT_ID=trendscout-dev
GCP_REGION=us-central1
PUBSUB_TOPIC=digest-generation-dev
GCP_STORAGE_BUCKET=trendscout-audio-dev
GCP_TTS_KEY=your-tts-api-key
GCP_NATURAL_LANG_KEY=your-natural-language-api-key

# Audio Configuration
AUDIO_DEFAULT_VOICE=en-US-Journey-D
AUDIO_SAMPLE_RATE=24000
AUDIO_BIT_RATE=64000
AUDIO_FORMAT=mp3
AUDIO_MAX_DURATION=45m
AUDIO_STORAGE_PATH=/tmp/audio
AUDIO_STREAMING_ENABLED=true

# Twitter Configuration
TWITTER_CLIENT_ID=your-twitter-client-id
TWITTER_CLIENT_SECRET=your-twitter-client-secret
TWITTER_BEARER_TOKEN=your-twitter-bearer-token
TWITTER_CALLBACK_URL=http://localhost:3000/auth/twitter/callback
TWITTER_RATE_LIMIT_REQUESTS=300
TWITTER_RATE_LIMIT_WINDOW=15m

# External Services (Development Keys)
STRIPE_KEY=sk_test_...
SENDGRID_KEY=SG.test...
```

### Step 1.6: Development Tools Configuration for Audio Platform

Development tools enhance productivity through automatic code reloading, audio file testing, consistent formatting, and integrated debugging for audio processing workflows.

Create Air configuration for hot reloading at `.air.toml`:

```toml
root = "."
testdata_dir = "testdata"
tmp_dir = "tmp"

[build]
  args_bin = []
  bin = "./tmp/main"
  cmd = "go build -o ./tmp/main ./cmd/api-gateway"
  delay = 1000
  exclude_dir = ["assets", "tmp", "vendor", "testdata", "deployments", "audio-output"]
  exclude_file = []
  exclude_regex = ["_test.go"]
  exclude_unchanged = false
  follow_symlink = false
  full_bin = ""
  include_dir = []
  include_ext = ["go", "tpl", "tmpl", "html", "json"]
  include_file = []
  kill_delay = "0s"
  log = "build-errors.log"
  poll = false
  poll_interval = 0
  rerun = false
  rerun_delay = 500
  send_interrupt = false
  stop_on_error = false

[color]
  app = ""
  build = "yellow"
  main = "magenta"
  runner = "green"
  watcher = "cyan"

[log]
  main_only = false
  time = false

[misc]
  clean_on_exit = false

[screen]
  clear_on_rebuild = false
  keep_scroll = true
```

Create Makefile for common development tasks:

```makefile
.PHONY: help build test clean dev docker audio-test

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

build: ## Build all services
	@echo "Building API Gateway..."
	@go build -o bin/api-gateway ./cmd/api-gateway
	@echo "Building Twitter Service..."
	@go build -o bin/twitter-service ./cmd/twitter-service
	@echo "Building Curation Service..."
	@go build -o bin/curation-service ./cmd/curation-service
	@echo "Building Narrative Service..."
	@go build -o bin/narrative-service ./cmd/narrative-service
	@echo "Building Audio Service..."
	@go build -o bin/audio-service ./cmd/audio-service
	@echo "Building Voice Service..."
	@go build -o bin/voice-service ./cmd/voice-service

test: ## Run all tests
	@go test -v ./...

test-audio: ## Run audio processing tests
	@go test -v ./internal/audio/... ./pkg/audioutils/...

test-integration: ## Run integration tests
	@go test -v ./test/integration/...

dev: ## Start development server with hot reload
	@air

dev-services: ## Start all development services
	@docker-compose -f deployments/docker/docker-compose.dev.yml up -d
	@echo "Services started. Run 'make dev' to start the API gateway."

clean: ## Clean build artifacts and temporary files
	@rm -rf bin/
	@rm -rf tmp/
	@rm -rf audio-output/
	@go clean

lint: ## Run linter
	@golangci-lint run

fmt: ## Format code
	@go fmt ./...
	@goimports -w .

deps: ## Download dependencies
	@go mod download
	@go mod tidy

gen-mocks: ## Generate test mocks
	@mockgen -source=internal/twitter/client.go -destination=test/mocks/twitter_client_mock.go
	@mockgen -source=internal/audio/processor.go -destination=test/mocks/audio_processor_mock.go

docker-build: ## Build Docker images
	@docker build -t trendscout/api-gateway -f deployments/docker/Dockerfile.api-gateway .
	@docker build -t trendscout/twitter-service -f deployments/docker/Dockerfile.twitter-service .
	@docker build -t trendscout/audio-service -f deployments/docker/Dockerfile.audio-service .

setup-dev: ## Setup development environment
	@echo "Installing dependencies..."
	@go mod download
	@echo "Creating directories..."
	@mkdir -p bin/ tmp/ audio-output/ logs/
	@echo "Copying sample audio files..."
	@cp -r assets/audio-samples/* audio-output/ 2>/dev/null || true
	@echo "Development environment setup complete!"

```

Create golangci-lint configuration at `.golangci.yml`:

```yaml
linters-settings:
  dupl:
    threshold: 100
  exhaustive:
    check-generated: false
    default-signifies-exhaustive: false
  funlen:
    lines: 100
    statements: 50
  gci:
    local-prefixes: github.com/trendscout/backend
  goconst:
    min-len: 2
    min-occurrences: 2
  gocritic:
    enabled-tags:
      - diagnostic
      - experimental
      - opinionated
      - performance
      - style
    disabled-checks:
      - dupImport
      - ifElseChain
      - octalLiteral
      - whyNoLint
      - wrapperFunc
  gocyclo:
    min-complexity: 15
  goimports:
    local-prefixes: github.com/trendscout/backend
  gomnd:
    settings:
      mnd:
        checks: argument,case,condition,operation,return,assign
  govet:
    check-shadowing: true
    settings:
      printf:
        funcs:
          - (github.com/golangci/golangci-lint/pkg/logutils.Log).Infof
          - (github.com/golangci/golangci-lint/pkg/logutils.Log).Warnf
          - (github.com/golangci/golangci-lint/pkg/logutils.Log).Errorf
          - (github.com/golangci/golangci-lint/pkg/logutils.Log).Fatalf
  lll:
    line-length: 140
  maligned:
    suggest-new: true
  misspell:
    locale: US
  nolintlint:
    allow-leading-space: true
    allow-unused: false
    require-explanation: false
    require-specific: false

linters:
  disable-all: true
  enable:
    - bodyclose
    - deadcode
    - depguard
    - dogsled
    - dupl
    - errcheck
    - exhaustive
    - funlen
    - gochecknoinits
    - goconst
    - gocritic
    - gocyclo
    - gofmt
    - goimports
    - gomnd
    - goprintffuncname
    - gosec
    - gosimple
    - govet
    - ineffassign
    - lll
    - misspell
    - nakedret
    - noctx
    - nolintlint
    - rowserrcheck
    - staticcheck
    - structcheck
    - stylecheck
    - typecheck
    - unconvert
    - unparam
    - unused
    - varcheck
    - whitespace

issues:
  exclude-rules:
    - path: _test\.go
      linters:
        - gomnd
        - funlen
        - gocyclo

run:
  timeout: 5m
  issues-exit-code: 1
  tests: true
  skip-dirs:
    - bin
    - vendor
    - tmp
    - deployments
  skip-files:
    - ".*\\.pb\\.go$"
    - ".*_generated\\.go$"
```

### Phase 1 Verification

To verify successful completion of Phase 1:

1. Confirm Go installation and module initialization: `go version && go mod verify`
2. Test MongoDB connection by running a basic connectivity test
3. Verify Google Cloud SDK authentication: `gcloud auth list`
4. Test audio processing tools: `ffmpeg -version`
5. Run development tools: `make setup-dev && make lint && make test`
6. Verify environment configuration loads correctly

The successful completion of Phase 1 establishes a robust development foundation optimized for building TrendScout's audio-first Twitter narration platform, with all necessary tools, dependencies, and configurations in place for efficient microservices development.

---

*This guide continues with additional phases covering Twitter integration, content curation, narrative generation, audio processing, voice commands, user preferences, testing, deployment, and monitoring, all specifically tailored to TrendScout's audio-first Twitter narration platform.*