import { ANALYZE_CODE_QUALITY_PROMPT } from "./analy-code-quality.prompt.js";
import { CHECK_ACCESSIBILITY_PROMPT } from "./check-accessibility.prompt.js";
import { CHECK_SECURITY_PROMPT } from "./check-security.prompt.js";
import { DEFINE_MODULE_REQUIREMENTS_PROMPT } from "./define-module-requirements.prompt.js";
import { EVALUATE_MODULE_PROGRESS_PROMPT } from "./evaluate-module-progress.prompt.js";
import { EVALUATE_PERFORMANCE_PROMPT } from "./evaluate-performance.prompt.js";
import { GENERATE_DOCUMENTATION_PROMPT } from "./generate-documentation.prompt.js";
import { PLAN_MODULE_PROMPT } from "./plan-module.prompt.js";
import { TRACK_PROGRESS_PROMPT } from "./track-progress.prompt.js";
import { VALIDATE_REQUIREMENTS_PROMPT } from "./validate-requirements.prompt.js";

export const PROMPTS = {
  PLAN_MODULE: PLAN_MODULE_PROMPT,
  ANALYZE_CODE_QUALITY: ANALYZE_CODE_QUALITY_PROMPT,
  CHECK_SECURITY: CHECK_SECURITY_PROMPT,
  EVALUATE_PERFORMANCE: EVALUATE_PERFORMANCE_PROMPT,
  GENERATE_DOCUMENTATION: GENERATE_DOCUMENTATION_PROMPT,
  CHECK_ACCESSIBILITY: CHECK_ACCESSIBILITY_PROMPT,
  VALIDATE_REQUIREMENTS: VALIDATE_REQUIREMENTS_PROMPT,
  TRACK_PROGRESS: TRACK_PROGRESS_PROMPT,
  DEFINE_MODULE_REQUIREMENTS: DEFINE_MODULE_REQUIREMENTS_PROMPT,
  EVALUATE_MODULE_PROGRESS: EVALUATE_MODULE_PROGRESS_PROMPT
};

export function getPromptForAction(action: string): string {
  switch (action) {
    case 'plan_module':
      return PROMPTS.PLAN_MODULE;
    case 'analyze_code_quality':
      return PROMPTS.ANALYZE_CODE_QUALITY;
    case 'check_security_vulnerabilities':
      return PROMPTS.CHECK_SECURITY;
    case 'evaluate_performance':
      return PROMPTS.EVALUATE_PERFORMANCE;
    case 'generate_documentation':
      return PROMPTS.GENERATE_DOCUMENTATION;
    case 'check_accessibility':
      return PROMPTS.CHECK_ACCESSIBILITY;
    case 'validate_requirements':
      return PROMPTS.VALIDATE_REQUIREMENTS;
    case 'track_progress':
      return PROMPTS.TRACK_PROGRESS;
    case 'define_module_requirements':
      return PROMPTS.DEFINE_MODULE_REQUIREMENTS;
    case 'evaluate_module_progress':
      return PROMPTS.EVALUATE_MODULE_PROGRESS;
    default:
      throw new Error(`No prompt found for action: ${action}`);
  }
}
