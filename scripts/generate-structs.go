package main

import (
	"encoding/json"
	"fmt"
	"io/ioutil"
	"log"
	"os"
	"path/filepath"
	"strings"
	"time"
)

// JSONSchema represents a JSON Schema structure
type JSONSchema struct {
	Schema      string                    `json:"$schema"`
	ID          string                    `json:"$id"`
	Title       string                    `json:"title"`
	Description string                    `json:"description"`
	Type        string                    `json:"type"`
	Required    []string                  `json:"required"`
	Properties  map[string]PropertySchema `json:"properties"`
}

// PropertySchema represents a property in JSON Schema
type PropertySchema struct {
	Type        interface{} `json:"type"`
	Description string      `json:"description"`
	Format      string      `json:"format,omitempty"`
	Pattern     string      `json:"pattern,omitempty"`
	Enum        []string    `json:"enum,omitempty"`
	Minimum     *float64    `json:"minimum,omitempty"`
	Maximum     *float64    `json:"maximum,omitempty"`
	MinLength   *int        `json:"minLength,omitempty"`
	MaxLength   *int        `json:"maxLength,omitempty"`
	MinItems    *int        `json:"minItems,omitempty"`
	MaxItems    *int        `json:"maxItems,omitempty"`
	Items       *PropertySchema `json:"items,omitempty"`
	Properties  map[string]PropertySchema `json:"properties,omitempty"`
	Default     interface{} `json:"default,omitempty"`
}

// Convert schema filename to Go struct name
func schemaToStructName(filename string) string {
	name := strings.TrimSuffix(filepath.Base(filename), ".schema.json")
	parts := strings.Split(name, "-")
	for i, part := range parts {
		parts[i] = strings.Title(part)
	}
	return strings.Join(parts, "")
}

// Convert property name to Go field name
func toGoFieldName(name string) string {
	if name == "_id" {
		return "ID"
	}
	parts := strings.Split(name, "_")
	for i, part := range parts {
		parts[i] = strings.Title(part)
	}
	result := strings.Join(parts, "")
	
	// Handle common abbreviations
	result = strings.ReplaceAll(result, "Id", "ID")
	result = strings.ReplaceAll(result, "Uid", "UID")
	result = strings.ReplaceAll(result, "Url", "URL")
	result = strings.ReplaceAll(result, "Api", "API")
	
	return result
}

// Convert JSON Schema type to Go type
func schemaTypeToGoType(prop PropertySchema, fieldName string) string {
	// Handle enums as custom types
	if len(prop.Enum) > 0 {
		if fieldName == "SubscriptionTier" {
			return "SubscriptionTier"
		}
		if fieldName == "SubscriptionStatus" {
			return "SubscriptionStatus"
		}
		if fieldName == "Status" {
			return "ProjectStatus"
		}
		if fieldName == "ReportFrequency" {
			return "ReportFrequency"
		}
		if fieldName == "Source" {
			return "DataSource"
		}
		if strings.Contains(fieldName, "Label") {
			return "SentimentLabel"
		}
		return "string"
	}
	
	// Handle different type formats
	typeStr := ""
	switch t := prop.Type.(type) {
	case string:
		typeStr = t
	case []interface{}:
		if len(t) > 0 {
			typeStr = t[0].(string)
		}
	}
	
	switch typeStr {
	case "string":
		// Check for date-time format
		if prop.Format == "date-time" {
			return "time.Time"
		}
		// Check for MongoDB ObjectId pattern
		if prop.Pattern == "^[0-9a-fA-F]{24}$" {
			if fieldName == "ID" {
				return "primitive.ObjectID"
			}
			return "string" // References to other IDs as strings
		}
		return "string"
	case "number":
		return "float64"
	case "integer":
		return "int"
	case "boolean":
		return "bool"
	case "array":
		if prop.Items != nil {
			itemType := schemaTypeToGoType(*prop.Items, fieldName)
			return "[]" + itemType
		}
		return "[]interface{}"
	case "object":
		if len(prop.Properties) > 0 {
			// For nested objects, we'll generate inline structs
			return fieldName + "Type"
		}
		return "map[string]interface{}"
	default:
		return "interface{}"
	}
}

// Generate struct tags for a field
func generateTags(fieldName, jsonName string, required bool) string {
	tags := []string{}
	
	// JSON tag
	if required {
		tags = append(tags, fmt.Sprintf(`json:"%s"`, jsonName))
	} else {
		tags = append(tags, fmt.Sprintf(`json:"%s,omitempty"`, jsonName))
	}
	
	// BSON tag for MongoDB
	if jsonName == "_id" {
		tags = append(tags, `bson:"_id,omitempty"`)
	} else if required {
		tags = append(tags, fmt.Sprintf(`bson:"%s"`, jsonName))
	} else {
		tags = append(tags, fmt.Sprintf(`bson:"%s,omitempty"`, jsonName))
	}
	
	// Validation tags
	if required && jsonName != "_id" {
		tags = append(tags, `validate:"required"`)
	}
	
	return "`" + strings.Join(tags, " ") + "`"
}

// Generate nested struct definitions
func generateNestedStructs(structName string, properties map[string]PropertySchema) string {
	var result strings.Builder
	
	for propName, prop := range properties {
		fieldName := toGoFieldName(propName)
		if prop.Type == "object" && len(prop.Properties) > 0 {
			typeName := structName + fieldName + "Type"
			result.WriteString(fmt.Sprintf("\n// %s represents nested structure for %s\n", typeName, propName))
			result.WriteString(fmt.Sprintf("type %s struct {\n", typeName))
			
			for nestedName, nestedProp := range prop.Properties {
				nestedFieldName := toGoFieldName(nestedName)
				nestedType := schemaTypeToGoType(nestedProp, nestedFieldName)
				isRequired := false // Nested fields are usually optional
				tags := generateTags(nestedFieldName, nestedName, isRequired)
				
				if nestedProp.Description != "" {
					result.WriteString(fmt.Sprintf("\t// %s\n", nestedProp.Description))
				}
				result.WriteString(fmt.Sprintf("\t%s %s %s\n", nestedFieldName, nestedType, tags))
			}
			result.WriteString("}\n")
		}
	}
	
	return result.String()
}

// Generate Go struct from JSON Schema
func generateStruct(schemaPath string) (string, error) {
	data, err := ioutil.ReadFile(schemaPath)
	if err != nil {
		return "", err
	}
	
	var schema JSONSchema
	if err := json.Unmarshal(data, &schema); err != nil {
		return "", err
	}
	
	structName := schemaToStructName(schemaPath)
	var result strings.Builder
	
	// Generate nested structs first
	nestedStructs := generateNestedStructs(structName, schema.Properties)
	if nestedStructs != "" {
		result.WriteString(nestedStructs)
		result.WriteString("\n")
	}
	
	// Generate main struct
	if schema.Description != "" {
		result.WriteString(fmt.Sprintf("// %s represents %s\n", structName, strings.ToLower(schema.Description)))
	}
	result.WriteString(fmt.Sprintf("type %s struct {\n", structName))
	
	// Generate fields
	for propName, prop := range schema.Properties {
		fieldName := toGoFieldName(propName)
		goType := schemaTypeToGoType(prop, fieldName)
		
		// Handle nested objects
		if prop.Type == "object" && len(prop.Properties) > 0 {
			goType = structName + fieldName + "Type"
		}
		
		isRequired := false
		for _, req := range schema.Required {
			if req == propName {
				isRequired = true
				break
			}
		}
		
		tags := generateTags(fieldName, propName, isRequired)
		
		// Add field comment if description exists
		if prop.Description != "" {
			result.WriteString(fmt.Sprintf("\t// %s\n", prop.Description))
		}
		
		// Special handling for pointers on optional fields
		if !isRequired && goType != "string" && !strings.HasPrefix(goType, "[]") && !strings.HasPrefix(goType, "map") {
			goType = "*" + goType
		}
		
		result.WriteString(fmt.Sprintf("\t%s %s %s\n", fieldName, goType, tags))
	}
	
	result.WriteString("}\n")
	
	return result.String(), nil
}

func main() {
	schemasDir := filepath.Join("..", "schemas")
	outputDir := filepath.Join("..", "backend", "internal", "models")
	outputFile := filepath.Join(outputDir, "models.go")
	
	// Create output directory if it doesn't exist
	if err := os.MkdirAll(outputDir, 0755); err != nil {
		log.Fatal("Failed to create output directory:", err)
	}
	
	// Read all schema files
	files, err := ioutil.ReadDir(schemasDir)
	if err != nil {
		log.Fatal("Failed to read schemas directory:", err)
	}
	
	var schemaFiles []string
	for _, file := range files {
		if strings.HasSuffix(file.Name(), ".schema.json") {
			schemaFiles = append(schemaFiles, filepath.Join(schemasDir, file.Name()))
		}
	}
	
	if len(schemaFiles) == 0 {
		log.Fatal("No schema files found")
	}
	
	// Generate output
	var output strings.Builder
	
	// Write header
	output.WriteString(fmt.Sprintf(`// Code generated by generate-structs.go on %s
// DO NOT EDIT THIS FILE DIRECTLY
// Instead, modify the JSON schemas in /schemas directory and run:
// make generate:structs

package models

import (
	"time"
	"go.mongodb.org/mongo-driver/bson/primitive"
)

// Custom type definitions
type (
	// Subscription types
	SubscriptionTier   string
	SubscriptionStatus string
	
	// Project types
	ProjectStatus    string
	ReportFrequency  string
	
	// Data types
	DataSource     string
	SentimentLabel string
)

// Subscription tier constants
const (
	TierBasic      SubscriptionTier = "basic"
	TierPremium    SubscriptionTier = "premium"
	TierEnterprise SubscriptionTier = "enterprise"
)

// Subscription status constants
const (
	StatusActive    SubscriptionStatus = "active"
	StatusCancelled SubscriptionStatus = "cancelled"
	StatusTrial     SubscriptionStatus = "trial"
)

// Project status constants
const (
	ProjectActive ProjectStatus = "active"
	ProjectPaused ProjectStatus = "paused"
)

// Report frequency constants
const (
	FrequencyDaily  ReportFrequency = "daily"
	FrequencyWeekly ReportFrequency = "weekly"
)

// Data source constants
const (
	SourceTwitter DataSource = "twitter"
	SourceReddit  DataSource = "reddit"
	SourceNews    DataSource = "news"
)

// Sentiment label constants
const (
	SentimentPositive SentimentLabel = "positive"
	SentimentNegative SentimentLabel = "negative"
	SentimentNeutral  SentimentLabel = "neutral"
)

`, time.Now().Format(time.RFC3339)))
	
	// Generate structs for each schema
	fmt.Println("🔧 Generating Go structs from JSON schemas...\n")
	for _, schemaFile := range schemaFiles {
		fmt.Printf("  📄 Processing %s...\n", filepath.Base(schemaFile))
		structCode, err := generateStruct(schemaFile)
		if err != nil {
			log.Fatalf("Failed to generate struct for %s: %v", schemaFile, err)
		}
		output.WriteString(structCode)
		output.WriteString("\n")
	}
	
	// Write output file
	if err := ioutil.WriteFile(outputFile, []byte(output.String()), 0644); err != nil {
		log.Fatal("Failed to write output file:", err)
	}
	
	fmt.Printf("\n✅ Go structs generated successfully!\n")
	fmt.Printf("   Output: %s\n", outputFile)
}