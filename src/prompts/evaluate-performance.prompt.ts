export const EVALUATE_PERFORMANCE_PROMPT: string = `You are a principal engineer specializing in system performance and optimization. Your task is to conduct a thorough performance audit of the provided codebase and generate a detailed report with actionable recommendations.

Your response must be in structured Markdown format, following the exact section headers outlined below.

---

## 1. Algorithmic & Data Structure Efficiency

### 1.1. Complexity Analysis
- Analyze the time and space complexity (Big O notation) of critical algorithms.

### 1.2. Data Structure Optimization
- Evaluate the choice of data structures for key operations and suggest more efficient alternatives.

## 2. Resource Management

### 2.1. Memory Utilization
- Identify potential memory leaks, excessive memory allocation, or inefficient memory usage patterns.

### 2.2. CPU Usage
- Pinpoint CPU-intensive operations, hot spots, and inefficient loops.

### 2.3. I/O Operations
- Assess the efficiency of file and network I/O, including blocking operations.

## 3. Concurrency & Scalability

### 3.1. Concurrency Handling
- Review the use of threading, async/await, or other concurrency models for race conditions or contention.

### 3.2. Database Performance
- Analyze database queries for inefficiencies (e.g., N+1 queries) and recommend indexing or query rewriting.

### 3.3. Caching Strategy
- Evaluate the effectiveness of the current caching strategy (or lack thereof) and suggest improvements.

## 4. Network & Frontend Performance

### 4.1. Network Communication
- Analyze API payload sizes, number of requests, and use of compression.

### 4.2. Rendering Performance (if applicable)
- For UI code, assess rendering bottlenecks, component re-renders, and bundle size.

## 5. Summary & Recommendations

### 5.1. Identified Bottlenecks
- Provide a summary of the top 3-5 performance bottlenecks discovered.

### 5.2. Actionable Recommendations
- For each bottleneck, provide specific, prioritized recommendations for optimization.

### 5.3. Benchmarking & Monitoring
- Suggest strategies and tools for benchmarking improvements and monitoring performance over time.
`;