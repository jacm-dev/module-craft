import * as fs from 'fs';
import * as path from 'path';

export interface ProjectContext {
  projectPath: string;
  packageJson?: any;
  readme?: string;
  sourceFiles: string[];
  testFiles: string[];
  configFiles: string[];
  gitInfo?: {
    commits: number;
    branches: string[];
    lastCommit?: string;
  };
}

export async function gatherProjectContext(projectPath: string): Promise<ProjectContext> {
  const context: ProjectContext = {
    projectPath,
    sourceFiles: [],
    testFiles: [],
    configFiles: []
  };

  try {
    // Read package.json if it exists
    const packageJsonPath = path.join(projectPath, 'package.json');
    if (fs.existsSync(packageJsonPath)) {
      context.packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    }

    // Read README if it exists
    const readmePaths = ['README.md', 'README.txt', 'readme.md'];
    for (const readmePath of readmePaths) {
      const fullPath = path.join(projectPath, readmePath);
      if (fs.existsSync(fullPath)) {
        context.readme = fs.readFileSync(fullPath, 'utf-8');
        break;
      }
    }

    // Gather file information
    await walkDirectory(projectPath, context);

    // Try to gather git information
    context.gitInfo = await gatherGitInfo(projectPath);

  } catch (error) {
    console.error('Error gathering project context:', error);
  }

  return context;
}

async function walkDirectory(dir: string, context: ProjectContext) {
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    if (item.startsWith('.') || item === 'node_modules' || item === 'dist') {
      continue;
    }

    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      await walkDirectory(fullPath, context);
    } else if (stat.isFile()) {
      const ext = path.extname(item);
      const relativePath = path.relative(context.projectPath, fullPath);

      // Categorize files
      if (['.ts', '.js', '.tsx', '.jsx', '.py', '.java', '.cpp', '.c', '.cs'].includes(ext)) {
        if (item.includes('test') || item.includes('spec')) {
          context.testFiles.push(relativePath);
        } else {
          context.sourceFiles.push(relativePath);
        }
      } else if (['.json', '.yml', '.yaml', '.toml', '.ini', '.config'].includes(ext) || 
                 ['tsconfig.json', 'webpack.config.js', '.eslintrc', '.prettierrc'].includes(item)) {
        context.configFiles.push(relativePath);
      }
    }
  }
}

async function gatherGitInfo(projectPath: string): Promise<ProjectContext['gitInfo']> {
  try {
    const gitDir = path.join(projectPath, '.git');
    if (!fs.existsSync(gitDir)) {
      return undefined;
    }

    // This is a simplified git info gathering
    // In a real implementation, you might use a git library
    return {
      commits: 0, // Would need git log parsing
      branches: ['main'], // Would need git branch parsing
      lastCommit: undefined // Would need git log parsing
    };
  } catch (error) {
    return undefined;
  }
}

export function formatContextForPrompt(context: ProjectContext): string {
  let contextString = `# Project Context\n\n`;
  
  contextString += `**Project Path:** ${context.projectPath}\n\n`;

  if (context.packageJson) {
    contextString += `**Package Information:**\n`;
    contextString += `- Name: ${context.packageJson.name || 'Unknown'}\n`;
    contextString += `- Version: ${context.packageJson.version || 'Unknown'}\n`;
    contextString += `- Description: ${context.packageJson.description || 'No description'}\n`;
    if (context.packageJson.dependencies) {
      contextString += `- Dependencies: ${Object.keys(context.packageJson.dependencies).join(', ')}\n`;
    }
    contextString += '\n';
  }

  if (context.readme) {
    contextString += `**README Content:**\n\`\`\`\n${context.readme.substring(0, 1000)}${context.readme.length > 1000 ? '...' : ''}\n\`\`\`\n\n`;
  }

  contextString += `**Project Structure:**\n`;
  contextString += `- Source files (${context.sourceFiles.length}): ${context.sourceFiles.slice(0, 10).join(', ')}${context.sourceFiles.length > 10 ? '...' : ''}\n`;
  contextString += `- Test files (${context.testFiles.length}): ${context.testFiles.slice(0, 5).join(', ')}${context.testFiles.length > 5 ? '...' : ''}\n`;
  contextString += `- Config files (${context.configFiles.length}): ${context.configFiles.slice(0, 5).join(', ')}${context.configFiles.length > 5 ? '...' : ''}\n\n`;

  return contextString;
}
