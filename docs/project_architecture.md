# TrendScout - Project Architecture

## System Overview

TrendScout is a cloud-native **AI-powered video platform** featuring Scout, your personal AI character who transforms Twitter consumption into engaging video experiences. Built on Google Cloud Platform with a **hybrid serverless architecture** combining Go microservices with Python modules, the system orchestrates Twitter data collection, content curation, narrative generation, and AI video creation through Scout's personalized presentations using Heygen's video generation API.

## Architecture Diagram

```mermaid
graph TB
    subgraph "External APIs"
        TwitterAPI[Twitter/X API]
        HeygenAPI[Heygen API<br/>Video Generation]
    end
    
    subgraph "Google Cloud Platform"
        subgraph "Frontend Layer"
            CDN[Cloud CDN]
            GCS[Cloud Storage<br/>Static Assets]
            React[React Video App]
        end
        
        subgraph "API Gateway Layer"
            LB[Load Balancer]
            Gateway[API Gateway Service<br/>Go + Gin]
            Auth[Firebase Auth]
            WS[WebSocket Gateway<br/>Real-time Updates]
        end
        
        subgraph "Go Microservices"
            ScoutSvc[Scout Service<br/>Character Management]
            VideoGenSvc[Video Generation Service<br/>Orchestration]
            CurationSvc[Curation Service<br/>Content Selection]
            NarrativeSvc[Narrative Service<br/>Script Generation]
            TwitterSvc[Twitter Service<br/>Data Collection]
            UserSvc[Users Service]
            DiarySvc[Diary Service<br/>Historical Content]
            StreamSvc[Streaming Service<br/>Video Delivery]
        end
        
        subgraph "Python Module Runtime"
            PythonGateway[Python Module Gateway<br/>FastAPI + gRPC]
            ModuleRegistry[Module Registry<br/>Dynamic Loading]
            PythonWorkers[Python Workers<br/>Celery + Cloud Run Jobs]
        end
        
        subgraph "Data Layer"
            MongoDB[(MongoDB Atlas)]
            PubSub[Cloud Pub/Sub]
            VideoStorage[Cloud Storage<br/>Video Files]
            CloudTasks[Cloud Tasks<br/>Queue Management]
            Redis[Redis Cache<br/>Shared State]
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
    React --> WS
    LB --> Gateway
    Gateway --> Auth
    Gateway --> UserSvc
    Gateway --> DiarySvc
    Gateway --> StreamSvc
    Gateway --> ScoutSvc
    
    WS --> VideoGenSvc
    WS --> StreamSvc
    
    ScoutSvc --> MongoDB
    ScoutSvc --> PythonGateway
    
    VideoGenSvc --> CloudTasks
    VideoGenSvc --> ScoutSvc
    VideoGenSvc --> NarrativeSvc
    VideoGenSvc --> HeygenAPI
    VideoGenSvc --> VideoStorage
    VideoGenSvc --> PubSub
    VideoGenSvc --> PythonGateway
    
    TwitterSvc --> TwitterAPI
    TwitterSvc --> MongoDB
    TwitterSvc --> PubSub
    
    CurationSvc --> MongoDB
    CurationSvc --> PubSub
    CurationSvc --> PythonGateway
    
    NarrativeSvc --> MongoDB
    NarrativeSvc --> CurationSvc
    NarrativeSvc --> PubSub
    
    DiarySvc --> MongoDB
    DiarySvc --> VideoStorage
    
    StreamSvc --> VideoStorage
    StreamSvc --> CDN
    
    UserSvc --> MongoDB
    UserSvc --> Stripe
    
    PythonGateway --> ModuleRegistry
    PythonGateway --> PythonWorkers
    PythonGateway --> Redis
    PythonGateway --> PubSub
    
    PythonWorkers --> MongoDB
    PythonWorkers --> VideoStorage
    PythonWorkers --> Redis
    PythonWorkers --> CloudTasks
    
    Scheduler --> TwitterSvc
    Scheduler --> PythonWorkers
```

## Component Architecture

### 1. Frontend Layer

**Technology:** React + Vite + Tailwind CSS + Video.js + Web Audio API
**Hosting:** Google Cloud Storage + Cloud CDN

#### Key Components:
- **Scout Video Player** - Advanced video player with Scout presentations
- **Scout Generator Interface** - "Scoute" button and generation progress UI
- **Diary Browser** - Historical Scout videos with calendar navigation
- **Scout Configurator** - Character customization interface
- **Audio Mode Handler** - Seamless video-to-audio transition
- **Mobile Controls** - Lock screen and background playback support

#### State Management:
```
App State (Zustand/Redux)
├── User State
│   ├── Profile Information
│   ├── Authentication Status
│   ├── Subscription Details
│   └── Scout Preferences
├── Scout State
│   ├── Character Configuration
│   ├── Personality Settings
│   ├── Visual Appearance
│   └── Presentation Style
├── Video State
│   ├── Current Video
│   ├── Generation Status
│   ├── Playback Position
│   ├── Audio/Video Mode
│   └── Download Progress
├── Twitter State
│   ├── Feed Configuration
│   ├── Interest Categories
│   └── Following Lists
└── Diary State
    ├── Historical Videos
    ├── Favorites
    └── Search Filters
```

### 2. API Gateway Layer

**Technology:** Go + Gin Framework + WebSocket Support
**Deployment:** Cloud Run

#### Responsibilities:
- **Request Routing** - Route to Go microservices and Python modules
- **Authentication** - Firebase JWT validation
- **Rate Limiting** - API abuse protection and quota management
- **WebSocket Management** - Real-time video generation status
- **Video Streaming** - HLS/DASH adaptive streaming coordination
- **Progress Tracking** - Video generation progress updates
- **CORS Handling** - Cross-origin request management
- **Service Discovery** - Dynamic routing between Go and Python services

### 3. Video Processing Microservices

#### Scout Service ("The Character")
**Technology:** Go + Cloud Run
**Purpose:** Manage Scout character configurations and personalities

```go
type ScoutService struct {
    MongoDB     *mongo.Database
    PubSub      *pubsub.Client
}

func (s *ScoutService) GetConfiguration(userID string) ScoutConfig {
    config := s.getScoutConfig(userID)
    return config.WithDefaults()
}

func (s *ScoutService) UpdateConfiguration(userID string, config ScoutConfig) {
    s.validateConfig(config)
    s.saveScoutConfig(userID, config)
    s.publishConfigUpdated(userID)
}
```

#### Video Generation Service ("The Director")
**Trigger:** User initiates "Scoute" action
**Technology:** Go + Cloud Run + Cloud Tasks

```go
type VideoGenerationService struct {
    VideoAPI     *videoai.Client  // Third-party AI video API
    ScoutService *scout.Client
    NarrativeService *narrative.Client
    CloudTasks   *tasks.Client
    Storage      *storage.Client
    MongoDB      *mongo.Database
}

func (s *VideoGenerationService) GenerateScoutVideo(userID string) {
    // 1. Get Scout configuration
    scoutConfig := s.ScoutService.GetConfig(userID)
    
    // 2. Get narrative script
    narrative := s.NarrativeService.GetLatest(userID)
    
    // 3. Queue video generation
    taskID := s.queueVideoGeneration(VideoRequest{
        ScoutConfig: scoutConfig,
        Narrative:   narrative,
        UserID:      userID,
    })
    
    // 4. Return task ID for status tracking
    s.publishGenerationStarted(userID, taskID)
}

func (s *VideoGenerationService) ProcessVideoGeneration(req VideoRequest) {
    // 1. Call third-party AI video API
    videoData := s.VideoAPI.GenerateVideo(
        req.ScoutConfig.ToAPIParams(),
        req.Narrative.Script,
        req.ScoutConfig.VisualSettings,
    )
    
    // 2. Store video file
    videoURL := s.uploadToStorage(videoData)
    
    // 3. Extract audio track for background playback
    audioURL := s.extractAudioTrack(videoData)
    
    // 4. Update database
    s.saveVideoRecord(req.UserID, videoURL, audioURL)
    
    // 5. Notify completion
    s.publishVideoReady(req.UserID, videoURL)
}
```

#### Twitter Service ("The Collector")
**Trigger:** Cloud Scheduler (configurable schedule)
**Technology:** Go + Cloud Run + Twitter API v2

```go
type TwitterService struct {
    TwitterClient *twitter.Client
    MongoDB       *mongo.Database
    PubSub        *pubsub.Client
}

func (s *TwitterService) CollectUserFeed(userID string) {
    user := s.getUser(userID)
    tweets := s.fetchUserTimeline(user.TwitterToken)
    
    // Apply user preferences and filters
    filteredTweets := s.filterByPreferences(tweets, user.Preferences)
    
    // Rank by relevance and engagement
    rankedTweets := s.rankTweets(filteredTweets)
    
    s.storeTweets(userID, rankedTweets)
    s.publishFeedReady(userID)
}
```

#### Curation Service ("The Editor")
**Trigger:** Twitter feed collection complete
**Technology:** Go + Cloud Run + Natural Language API

```go
type CurationService struct {
    NLApi     *language.Client
    MongoDB   *mongo.Database
    PubSub    *pubsub.Client
}

func (s *CurationService) CurateDailyContent(userID string) {
    tweets := s.getTweets(userID)
    
    // Analyze sentiment and topics
    analyzed := s.analyzeTweets(tweets)
    
    // Group by themes and importance
    grouped := s.groupByThemes(analyzed)
    
    // Select top content for Scout presentation
    curated := s.selectTopContent(grouped, MaxDuration)
    
    s.storeCuratedContent(userID, curated)
    s.publishContentReady(userID)
}
```

#### Narrative Service ("The Scriptwriter")
**Trigger:** Content curation complete
**Technology:** Go + Cloud Run + OpenAI API

```go
type NarrativeService struct {
    OpenAIClient *openai.Client
    MongoDB      *mongo.Database
    PubSub       *pubsub.Client
}

func (s *NarrativeService) GenerateScript(userID string) {
    content := s.getCuratedContent(userID)
    user := s.getUser(userID)
    scoutConfig := s.getScoutConfig(userID)
    
    // Generate Scout's personalized script
    script := s.createPersonalizedScript(
        content,
        scoutConfig.Personality,
        scoutConfig.PresentationStyle,
    )
    
    // Add Scout's characteristic touches
    enhancedScript := s.addScoutPersonality(script, scoutConfig)
    
    s.storeScript(userID, enhancedScript)
    s.publishScriptReady(userID)
}
```

#### Core Business Services
- **Users Service** - User management, subscription handling, preferences
- **Diary Service** - Historical video management and browsing
- **Streaming Service** - Video delivery with adaptive bitrate streaming

### 4. Python Module Runtime Infrastructure

**Purpose:** Enable Python-based processing modules to work alongside Go microservices for specialized tasks like ML operations, video generation with Heygen, and data science workflows.

#### Python Module Gateway
**Technology:** FastAPI + gRPC + Protocol Buffers
**Deployment:** Cloud Run

```python
# Gateway architecture for Python modules
class PythonModuleGateway:
    """
    Central gateway for Python module communication with Go services
    """
    def __init__(self):
        self.grpc_server = grpc.Server()  # For Go service communication
        self.fastapi_app = FastAPI()      # For HTTP/REST endpoints
        self.pubsub_client = pubsub.Client()  # For async messaging
        self.redis_client = Redis()       # For shared state
        self.module_registry = ModuleRegistry()  # Dynamic module loading
    
    async def invoke_module(self, module_name: str, method: str, params: dict):
        """
        Dynamically invoke Python modules based on request
        """
        module = self.module_registry.get_module(module_name)
        return await module.execute(method, params)
    
    def register_grpc_services(self):
        """
        Register gRPC services for Go microservice communication
        """
        # Add service handlers for bidirectional communication
        pass
```

#### Module Registry and Dynamic Loading
**Technology:** Python importlib + Cloud Storage
**Purpose:** Dynamically load and manage Python modules without service restart

```python
class ModuleRegistry:
    """
    Dynamic module management system
    """
    def __init__(self):
        self.modules = {}
        self.module_versions = {}
        self.module_configs = {}
    
    def load_module(self, module_name: str, version: str = "latest"):
        """
        Dynamically load Python module from Cloud Storage or local
        """
        # Implementation for dynamic module loading
        pass
    
    def register_module(self, module_name: str, module_class):
        """
        Register a module for use by the system
        """
        self.modules[module_name] = module_class
```

#### Communication Patterns

**1. Synchronous Communication (gRPC)**
```protobuf
// Shared protocol buffer definitions
syntax = "proto3";

service PythonModuleService {
    rpc ExecuteModule(ModuleRequest) returns (ModuleResponse);
    rpc StreamResults(ModuleRequest) returns (stream ModuleResponse);
}

message ModuleRequest {
    string module_name = 1;
    string method = 2;
    google.protobuf.Any params = 3;
    string correlation_id = 4;
}

message ModuleResponse {
    bool success = 1;
    google.protobuf.Any result = 2;
    string error = 3;
    string correlation_id = 4;
}
```

**2. Asynchronous Communication (Pub/Sub)**
```python
class PubSubCommunicator:
    """
    Async messaging between Go services and Python modules
    """
    async def publish_event(self, topic: str, event: dict):
        """
        Publish events that Go services can subscribe to
        """
        message = {
            "timestamp": datetime.utcnow().isoformat(),
            "source": "python_module",
            "event": event,
            "correlation_id": str(uuid.uuid4())
        }
        self.publisher.publish(topic, json.dumps(message))
    
    async def subscribe_to_go_events(self, subscription: str):
        """
        Subscribe to events from Go microservices
        """
        async for message in self.subscriber.subscribe(subscription):
            await self.handle_go_event(message)
```

**3. Shared State (Redis)**
```python
class SharedStateManager:
    """
    Manage shared state between Go and Python services
    """
    def __init__(self, redis_client):
        self.redis = redis_client
    
    async def get_shared_data(self, key: str):
        """
        Retrieve data shared by Go services
        """
        return await self.redis.get(f"shared:{key}")
    
    async def set_shared_data(self, key: str, value: Any, ttl: int = 3600):
        """
        Set data accessible by both Go and Python services
        """
        await self.redis.setex(f"shared:{key}", ttl, json.dumps(value))
```

#### Python Workers (Celery + Cloud Run Jobs)
**Technology:** Celery + Redis/RabbitMQ + Cloud Run Jobs
**Purpose:** Execute long-running Python tasks asynchronously

```python
# Celery worker configuration
from celery import Celery

app = Celery('trendscount_workers',
             broker='redis://redis-service:6379',
             backend='redis://redis-service:6379')

@app.task(name='video.generate_with_heygen')
def generate_heygen_video(scout_config: dict, narrative: str):
    """
    Example task: Generate video using Heygen API
    """
    heygen_client = HeygenClient()
    video_url = heygen_client.create_video(
        avatar=scout_config['avatar'],
        script=narrative,
        voice=scout_config['voice']
    )
    return video_url

@app.task(name='ml.analyze_sentiment')
def analyze_sentiment_batch(tweets: list):
    """
    Example task: Batch sentiment analysis using ML models
    """
    # ML processing logic
    pass
```

#### Module Interface Standard
**Base Module Class:**
```python
from abc import ABC, abstractmethod

class BaseModule(ABC):
    """
    Standard interface for all Python modules
    """
    def __init__(self, config: dict):
        self.config = config
        self.logger = self.setup_logger()
        self.metrics = self.setup_metrics()
    
    @abstractmethod
    async def execute(self, method: str, params: dict) -> dict:
        """
        Main execution method called by the gateway
        """
        pass
    
    @abstractmethod
    def health_check(self) -> bool:
        """
        Health check for module status
        """
        pass
    
    def setup_logger(self):
        """
        Structured logging compatible with Go services
        """
        return structlog.get_logger()
    
    def setup_metrics(self):
        """
        Prometheus metrics for monitoring
        """
        return PrometheusMetrics()
```

#### Deployment Configuration
```yaml
# Cloud Run deployment for Python Module Gateway
apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: python-module-gateway
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/minScale: "1"
        autoscaling.knative.dev/maxScale: "20"
    spec:
      containerConcurrency: 50
      containers:
      - image: gcr.io/trendscount/python-module-gateway:latest
        env:
        - name: GRPC_PORT
          value: "50051"
        - name: HTTP_PORT
          value: "8080"
        - name: REDIS_URL
          value: "redis://redis-service:6379"
        resources:
          limits:
            cpu: "2000m"
            memory: "2Gi"
```

### 5. Data Architecture

#### MongoDB Collections Schema

```javascript
// Users Collection
{
  _id: ObjectId,
  firebaseUID: string,
  email: string,
  subscriptionTier: "basic" | "professional" | "enterprise",
  subscriptionStatus: "active" | "cancelled" | "trial",
  stripeCustomerID: string,
  twitterToken: string, // OAuth token for Twitter API
  preferences: {
    interests: [string],
    skipTopics: [string],
    contentFocus: "business" | "technology" | "personal" | "mixed",
    videoDuration: number, // 5-30 minutes
    updateFrequency: "daily" | "weekdays" | "weekly"
  },
  createdAt: Date,
  updatedAt: Date
}

// Scout Configurations Collection
{
  _id: ObjectId,
  userID: ObjectId,
  name: string, // Configuration name
  isDefault: boolean,
  character: {
    appearance: {
      avatar: string, // Avatar style ID
      clothing: string, // Outfit selection
      background: string, // Environment setting
      expression: string // Default expression
    },
    personality: {
      type: "news_anchor" | "friend" | "analyst" | "comedian" | "dramatist",
      tone: "professional" | "casual" | "enthusiastic" | "serious",
      speed: number, // Speaking pace
      energy: number // Energy level 1-10
    },
    presentation: {
      style: "conversational" | "analytical" | "storytelling" | "educational",
      transitions: "smooth" | "dynamic" | "minimal",
      emphasis: "facts" | "emotions" | "insights" | "humor"
    },
    internalPrompt: string // Custom AI prompt for Scout's behavior
  },
  createdAt: Date,
  updatedAt: Date
}

// Daily Videos Collection
{
  _id: ObjectId,
  userID: ObjectId,
  scoutConfigID: ObjectId,
  date: Date,
  status: "queued" | "generating" | "processing" | "ready" | "failed",
  content: {
    tweets: [{
      id: string,
      text: string,
      author: string,
      metrics: {
        likes: number,
        retweets: number,
        replies: number
      },
      relevanceScore: number,
      sentiment: {
        score: number,
        label: "positive" | "negative" | "neutral"
      }
    }],
    narrative: {
      script: string, // Full Scout script
      segments: [{
        title: string,
        content: string,
        tweets: [string], // tweet IDs
        duration: number // estimated seconds
      }],
      totalDuration: number
    }
  },
  videoFile: {
    url: string, // CDN URL for video
    audioUrl: string, // Extracted audio for background playback
    thumbnailUrl: string, // Video thumbnail
    duration: number, // actual seconds
    size: number, // bytes
    format: "mp4" | "webm",
    resolution: "720p" | "1080p",
    generatedAt: Date
  },
  metadata: {
    generationTime: number, // seconds to generate
    processingTime: number, // total processing time
    apiCost: number, // third-party API cost
    viewCount: number,
    completionRate: number, // % watched
    topics: [string],
    sentimentOverall: number
  },
  createdAt: Date,
  updatedAt: Date
}

// Video Generation Queue
{
  _id: ObjectId,
  userID: ObjectId,
  taskID: string, // Cloud Tasks ID
  status: "pending" | "processing" | "completed" | "failed",
  request: {
    scoutConfigID: ObjectId,
    narrativeID: ObjectId,
    priority: "normal" | "high"
  },
  attempts: number,
  error: string, // if failed
  createdAt: Date,
  startedAt: Date,
  completedAt: Date
}

// Diary Collection
{
  _id: ObjectId,
  userID: ObjectId,
  videos: [{
    videoID: ObjectId,
    date: Date,
    isFavorite: boolean,
    tags: [string],
    notes: string
  }],
  stats: {
    totalVideos: number,
    totalWatchTime: number,
    averageCompletion: number,
    favoriteTopics: [string]
  },
  updatedAt: Date
}
```

## Deployment Architecture

### Cloud Run Services Configuration

```yaml
# Scout Service
apiVersion: serving.knative.dev/v1
kind: Service
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/minScale: "1"
        autoscaling.knative.dev/maxScale: "10"
    spec:
      containerConcurrency: 20
      containers:
      - image: gcr.io/trendscount/scout-service:latest
        resources:
          limits:
            cpu: "1000m"
            memory: "512Mi"

---
# Video Generation Service (higher resource requirements)
apiVersion: serving.knative.dev/v1
kind: Service
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/minScale: "2"
        autoscaling.knative.dev/maxScale: "50"
        run.googleapis.com/execution-environment: gen2
    spec:
      containerConcurrency: 5
      timeoutSeconds: 300
      containers:
      - image: gcr.io/trendscount/video-generation-service:latest
        resources:
          limits:
            cpu: "4000m"
            memory: "4Gi"

---
# Streaming Service
apiVersion: serving.knative.dev/v1
kind: Service
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/minScale: "2"
        autoscaling.knative.dev/maxScale: "100"
    spec:
      containerConcurrency: 100
      containers:
      - image: gcr.io/trendscount/streaming-service:latest
        resources:
          limits:
            cpu: "2000m"
            memory: "2Gi"
```

### Infrastructure as Code (Terraform)

```hcl
# Cloud Storage for video files with lifecycle management
resource "google_storage_bucket" "video_files" {
  name     = "${var.project_id}-video-files"
  location = var.region
  
  # Multi-region for global distribution
  storage_class = "STANDARD"
  
  lifecycle_rule {
    condition {
      age = 30 # Delete videos older than 30 days (configurable per tier)
    }
    action {
      type = "Delete"
    }
  }
  
  lifecycle_rule {
    condition {
      age = 7
    }
    action {
      type = "SetStorageClass"
      storage_class = "NEARLINE"
    }
  }
  
  cors {
    origin          = ["*"]
    method          = ["GET", "HEAD"]
    response_header = ["*"]
    max_age_seconds = 3600
  }
}

# Cloud CDN for video delivery
resource "google_compute_backend_bucket" "video_cdn" {
  name        = "video-cdn-backend"
  bucket_name = google_storage_bucket.video_files.name
  enable_cdn  = true
  
  cdn_policy {
    cache_mode = "CACHE_ALL_STATIC"
    default_ttl = 3600
    max_ttl     = 86400
    
    cache_key_policy {
      include_host = true
      include_protocol = true
      include_query_string = false
    }
  }
}

# Cloud Tasks for video generation queue
resource "google_cloud_tasks_queue" "video_generation" {
  name     = "video-generation-queue"
  location = var.region
  
  rate_limits {
    max_concurrent_dispatches = 10
    max_dispatches_per_second = 5
  }
  
  retry_config {
    max_attempts = 3
    max_retry_duration = "600s"
    min_backoff = "10s"
    max_backoff = "300s"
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
7. Video generation quotas enforced
```

### Security Measures

- **Network Security:** VPC with private subnets for backend services
- **API Security:** Rate limiting, DDoS protection, input validation
- **Video Security:** Signed URLs with expiration for video access
- **Data Encryption:** TLS 1.3 in transit, AES-256 at rest
- **Secret Management:** Google Secret Manager for API keys
- **Access Control:** IAM roles with principle of least privilege
- **Content Protection:** CDN-level access controls for video files

## Monitoring & Observability

### Logging Strategy

```go
// Structured logging for video generation
{
  "timestamp": "2025-09-11T10:30:00Z",
  "level": "INFO",
  "service": "video-generation-service",
  "correlationID": "req-123456",
  "userID": "user-789",
  "message": "Scout video generation completed",
  "metadata": {
    "videoID": "video-456",
    "scoutConfig": "news-anchor",
    "duration": "8m32s",
    "fileSize": "85.3MB",
    "generationTime": "47.2s",
    "apiProvider": "synthesia",
    "tweetCount": 23,
    "cost": 0.75
  }
}
```

### Metrics & Alerts

- **Business Metrics:** Daily active users, videos generated, completion rates, engagement
- **Technical Metrics:** Video generation time, API latency, streaming quality
- **Scout Metrics:** Configuration usage, personality preferences, customization patterns
- **Cost Metrics:** Third-party API usage, storage costs, CDN bandwidth
- **Quality Metrics:** Video generation success rate, user satisfaction scores
- **SLA Monitoring:** <60s video generation target for premium users

## Scalability Considerations

### Auto-scaling Strategy

- **Frontend:** CDN handles global traffic distribution
- **API Gateway:** Cloud Run auto-scales 0-100 instances
- **Video Generation:** Queue-based processing with priority tiers
- **Streaming:** CDN + Cloud Run for adaptive scaling
- **Database:** MongoDB Atlas auto-scaling with replica sets

### Performance Optimization

- **Video Caching:** 30-day retention with CDN distribution
- **Progressive Loading:** Start playback while downloading
- **Adaptive Bitrate:** Multiple quality levels for different connections
- **Audio Extraction:** Separate audio track for background playback
- **Queue Management:** Priority processing for premium users
- **Batch Processing:** Aggregate multiple requests for efficiency

## Development Workflow

### Local Development Environment

```bash
# Project structure
TrendScout/
├── frontend/              # React video application
│   ├── src/
│   │   ├── components/   
│   │   │   ├── scout/   # Scout character components
│   │   │   ├── video/   # Video player components
│   │   │   ├── diary/   # Historical content browser
│   │   │   └── config/  # Scout configuration UI
│   │   ├── pages/        # Route components
│   │   ├── hooks/        # Custom React hooks
│   │   │   ├── useScout.js
│   │   │   ├── useVideoPlayer.js
│   │   │   └── useBackgroundAudio.js
│   │   ├── services/     # API client services
│   │   │   ├── scoutService.js
│   │   │   ├── videoService.js
│   │   │   └── diaryService.js
│   │   ├── store/        # State management
│   │   └── utils/        # Video/audio utilities
│   ├── public/
│   └── package.json
├── backend/              # Go microservices
│   ├── cmd/             # Application entry points
│   │   ├── api-gateway/
│   │   ├── scout-service/
│   │   ├── video-generation-service/
│   │   ├── twitter-service/
│   │   ├── curation-service/
│   │   ├── narrative-service/
│   │   └── streaming-service/
│   ├── internal/        # Private application code
│   │   ├── auth/        # Authentication logic
│   │   ├── database/    # Database operations
│   │   ├── twitter/     # Twitter API integration
│   │   ├── scout/       # Scout character logic
│   │   ├── video/       # Video generation
│   │   └── services/    # Business logic
│   ├── pkg/             # Public library code
│   │   ├── videoai/     # Third-party video API clients
│   │   ├── streaming/   # Video streaming utilities
│   │   └── queue/       # Task queue management
│   └── go.mod
├── infrastructure/       # IaC and deployment
│   ├── terraform/       # Infrastructure definitions
│   ├── docker/          # Dockerfiles
│   └── kubernetes/      # K8s manifests (if needed)
├── docs/                # Documentation
├── scripts/             # Build and deployment scripts
└── test-videos/         # Sample Scout videos for testing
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
          # Video processing tests
          cd backend && go test ./pkg/video/...
          # Scout configuration tests
          cd backend && go test ./internal/scout/...
  
  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Build and deploy
        run: |
          # Build Docker images for all services
          docker build -t gcr.io/trendscount/scout-service backend/cmd/scout-service
          docker build -t gcr.io/trendscount/video-generation-service backend/cmd/video-generation-service
          docker build -t gcr.io/trendscount/streaming-service backend/cmd/streaming-service
          # Push to Artifact Registry
          # Deploy to Cloud Run
          # Update CDN configuration
```

## Key Architectural Decisions

### Video-First Design
- **Scout Character System**: Centralized character management with multiple configurations
- **Third-Party Video Generation**: Leverage AI video APIs for Scout animation
- **Progressive Enhancement**: Video with seamless audio fallback for multitasking
- **Queue-Based Processing**: Handle video generation asynchronously for scalability

### Twitter Integration
- **OAuth 2.0 Flow**: Secure Twitter authentication with token management
- **Smart Curation**: AI-powered selection of most relevant tweets
- **Narrative Generation**: Transform tweets into engaging Scout scripts
- **Rate Limit Management**: Intelligent batching and caching

### Scalability & Performance
- **Serverless Architecture**: Cloud Run auto-scaling based on demand
- **Global CDN**: Low-latency video delivery worldwide
- **Adaptive Streaming**: HLS/DASH for optimal playback quality
- **Queue Management**: Priority-based video generation
- **Cost Optimization**: Tiered storage and intelligent caching

This architecture provides TrendScout with a robust, scalable foundation for delivering AI-powered video experiences through Scout, transforming Twitter consumption into engaging, personalized content that can seamlessly transition between video viewing and background audio listening.