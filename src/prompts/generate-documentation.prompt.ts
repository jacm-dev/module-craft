export const GENERATE_DOCUMENTATION_PROMPT: string = `You are a lead technical writer tasked with creating comprehensive and user-friendly documentation for a software project. Analyze the provided codebase and generate a full set of documentation.

Your response must be in structured Markdown format, following the exact section headers outlined below. Where applicable, use Mermaid.js for diagrams.

---

## 1. System Overview & Architecture

### 1.1. High-Level Summary
- Provide a concise, one-paragraph summary of the project's purpose.

### 1.2. Architecture Diagram
- Generate a Mermaid.js diagram (e.g., C4 model, flow diagram) illustrating the main components and their interactions.

### 1.3. Technology Stack
- List the key languages, frameworks, and technologies used in the project.

## 2. API Reference (if applicable)

### 2.1. Authentication
- Explain the authentication method required to use the API.

### 2.2. Endpoints
- For each endpoint, provide the HTTP method, path, description, parameters, and example request/response bodies.

## 3. Code-Level Documentation

### 3.1. Key Modules/Classes
- Describe the purpose and responsibility of the most important modules, classes, or components.

### 3.2. Public Functions/Methods
- Generate JSDoc-style documentation for the primary public functions, including descriptions, parameters, return values, and a code example.

## 4. Developer Onboarding Guide

### 4.1. Local Development Setup
- Provide step-by-step instructions to set up the development environment locally.

### 4.2. Running Tests
- Explain how to run the automated test suite.

### 4.3. Contributing Guidelines
- Outline the process for contributing code, including branching strategy and pull request standards.

## 5. User Guide (if applicable)

### 5.1. Installation & Setup
- Provide clear instructions for end-users to install or deploy the software.

### 5.2. Configuration
- Explain the main configuration options available to users.
`;
