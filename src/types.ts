export interface ModuleRequirements {
  functional: string[];
  nonFunctional: string[];
  useCases: string[];
  fileStructure: Record<string, string>;
  dependencies: string[];
}

export interface ModulePlan {
  name: string;
  description: string;
  requirements: ModuleRequirements;
  estimatedTimeline: string;
  riskAssessment: string[];
}

export interface CodeQualityReport {
  consistency: {
    score: number;
    issues: string[];
  };
  congruence: {
    score: number;
    deviations: string[];
  };
  staticAnalysis: {
    errors: string[];
    warnings: string[];
    deadCode: string[];
  };
}

export interface SecurityReport {
  vulnerabilities: {
    severity: 'low' | 'medium' | 'high' | 'critical';
    type: string;
    description: string;
    location: string;
  }[];
  dependencyIssues: {
    package: string;
    version: string;
    vulnerability: string;
    severity: string;
  }[];
}

export interface PerformanceReport {
  bottlenecks: {
    location: string;
    issue: string;
    impact: 'low' | 'medium' | 'high';
  }[];
  complexity: {
    function: string;
    complexity: number;
    recommendation: string;
  }[];
  optimizations: string[];
}

export interface DocumentationReport {
  summary: string;
  functionDocs: {
    name: string;
    documented: boolean;
    quality: 'poor' | 'fair' | 'good' | 'excellent';
  }[];
  examples: string[];
  gaps: string[];
}

export interface AccessibilityReport {
  semanticIssues: string[];
  ariaIssues: string[];
  contrastIssues: string[];
  formIssues: string[];
  keyboardIssues: string[];
  score: number;
}

export interface RequirementsValidation {
  implemented: string[];
  missing: string[];
  deviations: string[];
  completionPercentage: number;
}

export interface ProgressReport {
  overallProgress: number;
  completedTasks: string[];
  inProgressTasks: string[];
  pendingTasks: string[];
  milestones: {
    name: string;
    completed: boolean;
    dueDate?: string;
  }[];
}
