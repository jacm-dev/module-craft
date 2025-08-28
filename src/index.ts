#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

import { getPromptForAction } from './prompts/index.js';
import { gatherProjectContext, formatContextForPrompt } from './utils/contextGatherer.js';

const server = new Server(
  {
    name: 'module-craft-mcp',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'plan_module',
        description: 'Takes a high-level module description and generates a detailed development plan in Markdown format',
        inputSchema: {
          type: 'object',
          properties: {
            description: {
              type: 'string',
              description: 'High-level description of the module to be planned',
            },
          },
          required: ['description'],
        },
      },
      {
        name: 'analyze_code_quality',
        description: 'Analyzes module code to ensure it adheres to best practices',
        inputSchema: {
          type: 'object',
          properties: {
            projectPath: {
              type: 'string',
              description: 'Path to the project directory to analyze',
            },
          },
          required: ['projectPath'],
        },
      },
      {
        name: 'check_security_vulnerabilities',
        description: 'Scans code for security vulnerabilities and dependency issues',
        inputSchema: {
          type: 'object',
          properties: {
            projectPath: {
              type: 'string',
              description: 'Path to the project directory to scan',
            },
          },
          required: ['projectPath'],
        },
      },
      {
        name: 'evaluate_performance',
        description: 'Analyzes code performance and identifies bottlenecks',
        inputSchema: {
          type: 'object',
          properties: {
            projectPath: {
              type: 'string',
              description: 'Path to the project directory to analyze',
            },
          },
          required: ['projectPath'],
        },
      },
      {
        name: 'generate_documentation',
        description: 'Automatically generates and maintains code documentation',
        inputSchema: {
          type: 'object',
          properties: {
            projectPath: {
              type: 'string',
              description: 'Path to the project directory to document',
            },
            format: {
              type: 'string',
              enum: ['markdown', 'html', 'jsdoc'],
              description: 'Output format for documentation',
              default: 'markdown',
            },
          },
          required: ['projectPath'],
        },
      },
      {
        name: 'check_accessibility',
        description: 'Ensures UI-related modules are accessible according to WCAG standards',
        inputSchema: {
          type: 'object',
          properties: {
            projectPath: {
              type: 'string',
              description: 'Path to the project directory to check',
            },
          },
          required: ['projectPath'],
        },
      },
      {
        name: 'validate_requirements',
        description: 'Compares implemented module against initial requirements',
        inputSchema: {
          type: 'object',
          properties: {
            projectPath: {
              type: 'string',
              description: 'Path to the project directory',
            },
            requirementsPath: {
              type: 'string',
              description: 'Path to the requirements document',
            },
          },
          required: ['projectPath', 'requirementsPath'],
        },
      },
      {
        name: 'track_progress',
        description: 'Provides an overview of module development status',
        inputSchema: {
          type: 'object',
          properties: {
            projectPath: {
              type: 'string',
              description: 'Path to the project directory',
            },
          },
          required: ['projectPath'],
        },
      },
      {
        name: 'define_module_requirements',
        description: 'Generates comprehensive requirements documentation for a new module based on business context and objectives',
        inputSchema: {
          type: 'object',
          properties: {
            moduleName: {
              type: 'string',
              description: 'The name of the module to define requirements for (e.g., "payments", "notifications")',
            },
            moduleDescription: {
              type: 'string',
              description: 'Brief description of the module\'s purpose and main functionality',
            },
            businessContext: {
              type: 'string',
              description: 'Business domain or context where this module will operate',
            },
            stakeholders: {
              type: 'string',
              description: 'Key stakeholders or users of this module (optional)',
            },
          },
          required: ['moduleName', 'moduleDescription', 'businessContext'],
        },
      },
      {
        name: 'evaluate_module_progress',
        description: 'Evaluates the development progress of a specific module by analyzing its source code against main objectives',
        inputSchema: {
          type: 'object',
          properties: {
            moduleName: {
              type: 'string',
              description: 'The name of the module to evaluate (e.g., "balances", "transactions")',
            },
            moduleObjectives: {
              type: 'string',
              description: 'Comma-separated list of the module\'s main objectives',
            },
            projectPath: {
              type: 'string',
              description: 'Path to the project directory containing the module',
            },
          },
          required: ['moduleName', 'moduleObjectives', 'projectPath'],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    // Get the pre-configured prompt for this action
    const systemPrompt = getPromptForAction(name);
    
    // Gather project context if projectPath is provided
    let contextInfo = '';
    if (args && 'projectPath' in args && typeof args.projectPath === 'string') {
      const context = await gatherProjectContext(args.projectPath);
      contextInfo = formatContextForPrompt(context);
    }

    // For plan_module, include the description in context
    if (args && name === 'plan_module' && 'description' in args) {
      contextInfo += `\n**Module Description:**\n${args.description}\n\n`;
    }

    // For validate_requirements, include requirements path
    if (args && name === 'validate_requirements' && 'requirementsPath' in args) {
      contextInfo += `\n**Requirements Path:** ${args.requirementsPath}\n\n`;
    }

    // For define_module_requirements, include module information
    if (args && name === 'define_module_requirements') {
      contextInfo += `\n**Module Information:**\n`;
      contextInfo += `- **Name:** ${args.moduleName}\n`;
      contextInfo += `- **Description:** ${args.moduleDescription}\n`;
      contextInfo += `- **Business Context:** ${args.businessContext}\n`;
      if (args.stakeholders) {
        contextInfo += `- **Stakeholders:** ${args.stakeholders}\n`;
      }
      contextInfo += `\n`;
    }

    // For evaluate_module_progress, include module objectives and name
    if (args && name === 'evaluate_module_progress') {
      contextInfo += `\n**Module Evaluation:**\n`;
      contextInfo += `- **Module Name:** ${args.moduleName}\n`;
      contextInfo += `- **Main Objectives:** ${args.moduleObjectives}\n`;
      contextInfo += `\n`;
    }

    // Combine system prompt with project context
    const fullPrompt = `${systemPrompt}\n\n---\n\n${contextInfo}`;

    return {
      content: [
        {
          type: 'text',
          text: `# ${getActionTitle(name)}

## Analysis Prompt

${systemPrompt}

## Project Context

${contextInfo || 'No project context available.'}

---

**Note:** This MCP provides structured prompts for AI agents to perform comprehensive analysis. The AI agent should use this prompt and context to generate detailed reports and recommendations for the specified action.

**Action:** ${name}
**Arguments:** ${JSON.stringify(args || {}, null, 2)}`,
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: `Error executing ${name}: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
});

function getActionTitle(action: string): string {
  const titles: Record<string, string> = {
    'plan_module': 'Module Planning & Architecture',
    'analyze_code_quality': 'Code Quality Analysis',
    'check_security_vulnerabilities': 'Security Vulnerability Assessment',
    'evaluate_performance': 'Performance Analysis',
    'generate_documentation': 'Documentation Generation',
    'check_accessibility': 'Accessibility Compliance Check',
    'validate_requirements': 'Requirements Validation',
    'track_progress': 'Development Progress Tracking',
    'define_module_requirements': 'Module Requirements Definition',
    'evaluate_module_progress': 'Module Progress Evaluation'
  };
  return titles[action] || action;
}

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Module Craft MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error in main():', error);
  process.exit(1);
});
