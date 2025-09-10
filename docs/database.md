# Database Schema Management

## Overview

TrendScout uses a **single source of truth** approach for database schemas. All data models are defined once in JSON Schema format and automatically generate both Go structs (backend) and TypeScript types (frontend).

## Architecture

```
schemas/                    # Single source of truth
├── user.schema.json       # User model
├── project.schema.json    # Project model
├── raw-data.schema.json   # Raw social media data
└── insight.schema.json    # Processed insights

     ↓ make generate ↓

backend/internal/models/    # Auto-generated Go structs
└── models.go

frontend/src/types/         # Auto-generated TypeScript types
└── models.ts
```

## How It Works

### 1. Single Source of Truth
All data models are defined in JSON Schema format in the `/schemas` directory. These schemas:
- Define field types, validation rules, and constraints
- Include descriptions for documentation
- Support enums, patterns, and format specifications
- Are version-controlled and reviewable

### 2. Automatic Code Generation

#### TypeScript Generation
```bash
make generate-types
# or
node scripts/generate-types.js
```
Generates TypeScript interfaces in `frontend/src/types/models.ts`

#### Go Struct Generation
```bash
make generate-structs
# or
cd scripts && go run generate-structs.go
```
Generates Go structs in `backend/internal/models/models.go`

#### Generate Both
```bash
make generate
```

### 3. Workflow

1. **Edit Schema**: Modify JSON schema files in `/schemas`
2. **Generate Code**: Run `make generate`
3. **Use Types**: Import generated types in your code
4. **Commit All**: Commit schema changes AND generated files

## Data Models

### User Model
Stores user account and subscription information.

**Schema**: `/schemas/user.schema.json`

| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| _id | ObjectId | Auto | MongoDB document ID | Pattern: `^[0-9a-fA-F]{24}$` |
| firebaseUID | string | No | Firebase Authentication UID | - |
| email | string | Yes | User email address | Format: email |
| subscriptionTier | enum | Yes | Subscription level | Values: `basic`, `premium`, `enterprise` |
| subscriptionStatus | enum | Yes | Subscription status | Values: `active`, `cancelled`, `trial` |
| stripeCustomerID | string | No | Stripe customer identifier | - |
| createdAt | datetime | Auto | Account creation timestamp | Format: date-time |
| updatedAt | datetime | Auto | Last update timestamp | Format: date-time |

### Project Model
Configuration for social media monitoring projects.

**Schema**: `/schemas/project.schema.json`

| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| _id | ObjectId | Auto | MongoDB document ID | Pattern: `^[0-9a-fA-F]{24}$` |
| userID | ObjectId | Yes | Reference to User._id | Pattern: `^[0-9a-fA-F]{24}$` |
| name | string | Yes | Project name | Length: 1-100 chars |
| category | string | Yes | Business category | Examples: B2B SaaS, E-commerce, Healthcare, Finance |
| keywords | string[] | Yes | Keywords to track | Array: 1-10 items, Item length: 1-50 chars |
| competitors | string[] | No | Competitor names to track | Array: max 5 items, Item length: 1-100 chars |
| settings | object | No | Project-specific settings | See Settings Structure below |
| status | enum | Yes | Project status | Values: `active`, `paused` (default: `active`) |
| createdAt | datetime | Auto | Creation timestamp | Format: date-time |
| updatedAt | datetime | Auto | Last update timestamp | Format: date-time |

#### Settings Structure
| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| alertThreshold | number | Sentiment alert threshold | Range: 0-1 (default: 0.7) |
| reportFrequency | enum | Report delivery frequency | Values: `daily`, `weekly` (default: `daily`) |

### Raw Data Model
Unprocessed social media data from various sources.

**Schema**: `/schemas/raw-data.schema.json`

| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| _id | ObjectId | Auto | MongoDB document ID | Pattern: `^[0-9a-fA-F]{24}$` |
| projectID | ObjectId | Yes | Reference to Project._id | Pattern: `^[0-9a-fA-F]{24}$` |
| source | enum | Yes | Data source platform | Values: `twitter`, `reddit`, `news` |
| sourceID | string | Yes | Original ID from source platform | - |
| content | string | Yes | Raw text content | - |
| metadata | object | No | Source-specific metadata | See Metadata Structure below |
| ingestionDate | datetime | Yes | When data was ingested | Format: date-time |
| processed | boolean | Yes | Processing status | Default: false |

#### Metadata Structure
| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| author | string | Content author/username | - |
| timestamp | datetime | Original post timestamp | Format: date-time |
| url | string | Original content URL | Format: uri |
| engagement | object | Engagement metrics | See Engagement Structure below |

#### Engagement Structure
| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| likes | integer | Like count | Minimum: 0 |
| shares | integer | Share count | Minimum: 0 |
| comments | integer | Comment count | Minimum: 0 |

### Insight Model
Processed and analyzed social media insights.

**Schema**: `/schemas/insight.schema.json`

| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| _id | ObjectId | Auto | MongoDB document ID | Pattern: `^[0-9a-fA-F]{24}$` |
| projectID | ObjectId | Yes | Reference to Project._id | Pattern: `^[0-9a-fA-F]{24}$` |
| rawDataID | ObjectId | Yes | Reference to RawData._id | Pattern: `^[0-9a-fA-F]{24}$` |
| content | string | Yes | Original content text | - |
| sentiment | object | Yes | Sentiment analysis results | See Sentiment Structure below |
| keywords | string[] | No | Detected keywords | - |
| competitors | string[] | No | Detected competitor mentions | - |
| topics | string[] | No | Identified topics | - |
| metrics | object | No | Engagement metrics | See Metrics Structure below |
| processedAt | datetime | Yes | Processing timestamp | Format: date-time |
| createdAt | datetime | No | Creation timestamp | Format: date-time |

#### Sentiment Structure (Required)
| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| score | number | Yes | Sentiment score | Range: -1 to 1 |
| magnitude | number | Yes | Sentiment magnitude | Minimum: 0 |
| label | enum | Yes | Sentiment classification | Values: `positive`, `negative`, `neutral` |

#### Metrics Structure
| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| engagement | number | Engagement score | Minimum: 0 |
| reach | integer | Estimated reach | Minimum: 0 |
| shares | integer | Share count | Minimum: 0 |

## MongoDB Configuration

### Connection
```javascript
// MongoDB Atlas connection
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  maxPoolSize: 50,
  minPoolSize: 10,
  maxIdleTimeMS: 10000
});
```

### Database Structure
```
trendscount (database)
├── users (collection)
├── projects (collection)
├── raw_data (collection)
└── insights (collection)
```

### Indexes

#### Users Collection
```javascript
db.users.createIndex({ "email": 1 }, { unique: true })
db.users.createIndex({ "firebaseUID": 1 }, { unique: true })
db.users.createIndex({ "stripeCustomerID": 1 })
```

#### Projects Collection
```javascript
db.projects.createIndex({ "userID": 1 })
db.projects.createIndex({ "status": 1 })
db.projects.createIndex({ "createdAt": -1 })
db.projects.createIndex({ "keywords": 1 }) // For keyword search
```

#### Raw Data Collection
```javascript
db.raw_data.createIndex({ "projectID": 1, "ingestionDate": -1 })
db.raw_data.createIndex({ "processed": 1 })
db.raw_data.createIndex({ "source": 1 })
db.raw_data.createIndex({ "sourceID": 1 }, { unique: true }) // Prevent duplicates
```

#### Insights Collection
```javascript
db.insights.createIndex({ "projectID": 1, "processedAt": -1 })
db.insights.createIndex({ "sentiment.score": 1 })
db.insights.createIndex({ "sentiment.label": 1 })
db.insights.createIndex({ "keywords": 1 })
db.insights.createIndex({ "rawDataID": 1 }, { unique: true }) // One insight per raw data
```

## Usage Examples

### TypeScript (Frontend)

```typescript
import { User, Project, Insight, RawData } from '@/types/models';

// Using generated types with nested structures
const project: Project = {
  userID: '507f1f77bcf86cd799439011',
  name: 'Brand Monitoring Q4',
  category: 'B2B SaaS',
  keywords: ['productivity', 'remote work', 'collaboration'],
  competitors: ['Slack', 'Teams', 'Notion'],
  settings: {
    alertThreshold: 0.8,
    reportFrequency: 'daily'
  },
  status: 'active'
};

// Working with sentiment data
function analyzeSentiment(insight: Insight): string {
  const { sentiment } = insight;
  if (sentiment.score > 0.5 && sentiment.magnitude > 0.7) {
    return 'Strongly positive';
  }
  return sentiment.label;
}

// Type-safe API calls
async function fetchProjectInsights(projectId: string): Promise<Insight[]> {
  const response = await api.get<Insight[]>(`/projects/${projectId}/insights`);
  return response.data.filter(insight => 
    insight.sentiment.label === 'positive'
  );
}

// Working with raw data metadata
function getEngagementScore(rawData: RawData): number {
  const engagement = rawData.metadata?.engagement;
  if (!engagement) return 0;
  
  return (engagement.likes || 0) + 
         (engagement.shares || 0) * 2 + 
         (engagement.comments || 0) * 1.5;
}
```

### Go (Backend)

```go
import (
    "github.com/trendscount/backend/internal/models"
    "go.mongodb.org/mongo-driver/bson/primitive"
)

// Using generated structs with nested structures
func CreateProject(userID primitive.ObjectID) *models.Project {
    return &models.Project{
        UserID:   userID.Hex(),
        Name:     "Brand Monitoring Q4",
        Category: "B2B SaaS",
        Keywords: []string{"productivity", "remote work"},
        Settings: models.ProjectSettingsType{
            AlertThreshold:   0.8,
            ReportFrequency: "daily",
        },
        Status:    models.ProjectActive,
        CreatedAt: time.Now(),
    }
}

// Working with sentiment analysis
func ProcessSentiment(rawData *models.RawData) (*models.Insight, error) {
    sentiment := analyzeSentiment(rawData.Content)
    
    insight := &models.Insight{
        ProjectID:  rawData.ProjectID,
        RawDataID:  rawData.ID.Hex(),
        Content:    rawData.Content,
        Sentiment: models.InsightSentimentType{
            Score:     sentiment.Score,
            Magnitude: sentiment.Magnitude,
            Label:     classifyLabel(sentiment.Score),
        },
        ProcessedAt: time.Now(),
    }
    
    return insight, nil
}

// Type-safe MongoDB operations
func GetHighEngagementContent(ctx context.Context, projectID string) ([]*models.RawData, error) {
    filter := bson.M{
        "projectID": projectID,
        "metadata.engagement.likes": bson.M{"$gt": 100},
        "processed": false,
    }
    
    cursor, err := db.Collection("raw_data").Find(ctx, filter)
    if err != nil {
        return nil, err
    }
    
    var results []*models.RawData
    if err := cursor.All(ctx, &results); err != nil {
        return nil, err
    }
    
    return results, nil
}

// Working with nested metadata
func ExtractMetadata(source models.DataSource, data map[string]interface{}) models.RawDataMetadataType {
    metadata := models.RawDataMetadataType{
        Author:    data["author"].(string),
        Timestamp: data["timestamp"].(time.Time),
        URL:       data["url"].(string),
    }
    
    if engagement, ok := data["engagement"].(map[string]interface{}); ok {
        metadata.Engagement = &models.RawDataMetadataEngagementType{
            Likes:    int(engagement["likes"].(float64)),
            Shares:   int(engagement["shares"].(float64)),
            Comments: int(engagement["comments"].(float64)),
        }
    }
    
    return metadata
}
```

## Adding New Fields

### 1. Update Schema
```json
// schemas/project.schema.json
{
  "properties": {
    // ... existing fields ...
    "tags": {
      "type": "array",
      "description": "Project tags for categorization",
      "maxItems": 10,
      "items": {
        "type": "string",
        "minLength": 1,
        "maxLength": 30
      }
    }
  }
}
```

### 2. Regenerate Types
```bash
make generate
```

### 3. Update Code
- Frontend and backend will have type errors where the new field is needed
- Add migration script if needed for existing data

## Schema Validation

### JSON Schema Validation
```bash
make validate-schemas
```

### MongoDB Validation
```javascript
// Apply schema validation to MongoDB collection
db.createCollection("projects", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userID", "name", "category", "keywords", "status"],
      properties: {
        userID: {
          bsonType: "string",
          pattern: "^[0-9a-fA-F]{24}$"
        },
        name: {
          bsonType: "string",
          minLength: 1,
          maxLength: 100
        },
        keywords: {
          bsonType: "array",
          minItems: 1,
          maxItems: 10,
          items: {
            bsonType: "string",
            minLength: 1,
            maxLength: 50
          }
        },
        settings: {
          bsonType: "object",
          properties: {
            alertThreshold: {
              bsonType: "number",
              minimum: 0,
              maximum: 1
            },
            reportFrequency: {
              enum: ["daily", "weekly"]
            }
          }
        }
      }
    }
  }
});
```

### Runtime Validation

#### Frontend Validation
```typescript
// Use generated types for compile-time checking
// Add runtime validation with libraries like Zod or Ajv

import Ajv from 'ajv';
import projectSchema from '@/schemas/project.schema.json';

const ajv = new Ajv();
const validateProject = ajv.compile(projectSchema);

function createProject(data: unknown): Project {
  if (!validateProject(data)) {
    throw new Error(`Invalid project: ${ajv.errorsText(validateProject.errors)}`);
  }
  return data as Project;
}
```

#### Backend Validation
```go
// Use struct tags for validation with go-playground/validator

import "github.com/go-playground/validator/v10"

var validate = validator.New()

func ValidateProject(project *models.Project) error {
    if err := validate.Struct(project); err != nil {
        return fmt.Errorf("validation failed: %w", err)
    }
    
    // Additional business logic validation
    if len(project.Keywords) == 0 {
        return errors.New("at least one keyword is required")
    }
    
    if project.Settings.AlertThreshold < 0 || project.Settings.AlertThreshold > 1 {
        return errors.New("alert threshold must be between 0 and 1")
    }
    
    return nil
}
```

## Migration Strategy

### Adding Required Fields
1. Add field as optional in schema
2. Deploy code that handles both cases
3. Migrate existing data
4. Make field required in schema
5. Deploy updated validation

### Example Migration Script
```javascript
// migrations/002_add_project_tags.js
db.projects.updateMany(
  { tags: { $exists: false } },
  { $set: { tags: [] } }
);

// migrations/003_migrate_settings_structure.js
db.projects.find({ "settings": { $exists: true } }).forEach(function(doc) {
  if (typeof doc.settings.alertThreshold === 'undefined') {
    db.projects.updateOne(
      { _id: doc._id },
      { $set: { "settings.alertThreshold": 0.7 } }
    );
  }
});
```

### Handling Nested Object Changes
```javascript
// When adding fields to nested objects
db.raw_data.updateMany(
  { "metadata.engagement": { $exists: true } },
  { $set: { "metadata.engagement.impressions": 0 } }
);

// When restructuring nested objects
db.insights.find({}).forEach(function(doc) {
  if (doc.sentiment && typeof doc.sentiment === 'number') {
    // Migrate from simple number to object structure
    db.insights.updateOne(
      { _id: doc._id },
      { 
        $set: { 
          sentiment: {
            score: doc.sentiment,
            magnitude: Math.abs(doc.sentiment),
            label: doc.sentiment > 0 ? 'positive' : doc.sentiment < 0 ? 'negative' : 'neutral'
          }
        }
      }
    );
  }
});
```

## Best Practices

### Do's ✅
- Always run `make generate` after schema changes
- Commit both schema files and generated code
- Add descriptions to all fields
- Use appropriate validation patterns (minLength, maxLength, patterns)
- Define sensible defaults where applicable
- Test with both valid and invalid data
- Version your schema changes
- Use nested objects for logically grouped fields
- Add indexes for fields used in queries

### Don'ts ❌
- Don't edit generated files directly
- Don't skip validation rules
- Don't use generic `object` type without defining properties
- Don't forget to update indexes for new queryable fields
- Don't make breaking changes without migration plan
- Don't store large arrays (>1000 items) in documents
- Don't nest objects more than 2-3 levels deep

## Troubleshooting

### Common Issues

**Generated types don't match schema**
- Solution: Run `make clean && make generate`
- Ensure you're in the project root directory

**TypeScript compilation errors**
- Check that all required fields have values
- Ensure enums match exact string values
- Verify nested object structures are complete

**MongoDB validation failures**
- Verify data matches schema constraints
- Check for required fields in nested objects
- Validate enum values match exactly
- Ensure array length constraints are met

**Schema validation errors**
- Run `make validate-schemas` to check JSON syntax
- Ensure all $ref references exist
- Verify pattern regex is valid
- Check that default values match the field type

## Tools & Scripts

### Available Commands
```bash
# Generate all types
make generate

# Generate only TypeScript
make generate-types

# Generate only Go
make generate-structs

# Validate schemas
make validate-schemas

# Full setup
make setup
```

### Manual Generation
```bash
# TypeScript
cd scripts && node generate-types.js

# Go
cd scripts && go run generate-structs.go
```

## Type Mapping Reference

### JSON Schema to TypeScript
| JSON Schema | TypeScript | Notes |
|-------------|------------|-------|
| `string` | `string` | - |
| `string` + `format: date-time` | `Date \| string` | Can be either type |
| `string` + `pattern: ^[0-9a-fA-F]{24}$` | `string` | MongoDB ObjectId |
| `number` | `number` | - |
| `integer` | `number` | TypeScript has no integer type |
| `boolean` | `boolean` | - |
| `array` | `T[]` | Where T is item type |
| `object` | `{ [key: string]: any }` | Or defined interface |
| `enum` | `'value1' \| 'value2'` | Union type |

### JSON Schema to Go
| JSON Schema | Go | Notes |
|-------------|------------|-------|
| `string` | `string` | - |
| `string` + `format: date-time` | `time.Time` | - |
| `string` + `pattern: ^[0-9a-fA-F]{24}$` + `_id` | `primitive.ObjectID` | MongoDB ObjectId |
| `string` + `pattern: ^[0-9a-fA-F]{24}$` | `string` | References to ObjectIds |
| `number` | `float64` | - |
| `integer` | `int` | - |
| `boolean` | `bool` | - |
| `array` | `[]T` | Where T is item type |
| `object` | `struct` or `map[string]interface{}` | Depends on properties |
| `enum` | Custom type with constants | e.g., `SubscriptionTier` |

## Future Enhancements

### Planned Features
- [ ] GraphQL schema generation
- [ ] OpenAPI specification generation  
- [ ] Automatic migration generation
- [ ] Schema versioning system
- [ ] Real-time validation in IDE
- [ ] Database seed data generation
- [ ] Zod schema generation for runtime validation
- [ ] Mock data generators from schemas

### Under Consideration
- Protocol Buffers for service communication
- JSON Schema to MongoDB validation rules auto-sync
- Automated documentation generation from schemas
- Schema change notifications via webhooks
- Breaking change detection in CI/CD