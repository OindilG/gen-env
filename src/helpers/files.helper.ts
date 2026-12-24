
import { existsSync } from "node:fs";
import { CONSUMER_ENV_DIRECTORY_PATH, CONSUMER_ENV_FILE_PATH } from "../constants/path.constants";
import type { ConsumerRuntime } from "../types/runtime.types";
import path from "node:path";
import { readFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { writeFileSync } from "node:fs";
/**
 * Function Look for the .env file in the project root
 * if available 
 * @returns { fileExists: boolean, err?: string }
 * else @returns false
 */


export function consumerEnvFileExists(): { fileExists: boolean, err?: string } {
  try {
    if (!existsSync(CONSUMER_ENV_FILE_PATH)) {
      return {
        fileExists: false,
        err: ".env file does not exists on project root. Create and try again."
      };
    }
  } catch (error: unknown) {
    console.log(error);
    return {
      fileExists: false,
      err: "Error finding .env file on project root"
    }
  }

  return {
    fileExists: true,
  }
}


/**
 * function to generate types for .env file
 * @param runtime @type ConsumerRuntime
 * @returns string
 */

export function createTypesBasedOnEnv(runtime: ConsumerRuntime): string {
  const envFile = CONSUMER_ENV_FILE_PATH;
  const content = readFileSync(envFile, 'utf-8').trim();
  let output: string;

  const lines = content
    .split('\n')
    .filter((line) => line.trim() && !line.trim().startsWith('#'))
    .map((line) => {
      const [name, ...rest] = line.split('=');
      const value = rest.join('=').trim();
      // Optional if no value provided
      const optional = value === '' ? '?' : '';
      return `  ${name?.trim()}${optional}: string;`;
    });

  if (runtime === "nodejs") {
    return output = `
      // Auto-generated from .env — do not edit manually
export {};

declare global {
  namespace NodeJS {
    interface ProcessEnv {
${lines.join('\n')}
    }
  }
}
`
  } else if (runtime === "bun") {
    return output = `// Auto-generated from .env — do not edit manually
  declare module "bun" {
    interface Env {
      ${lines.join('\n')}
    }
  }
  `;
  }


  return `// Can not generate file.`;
}


/**
 * function to write to file
 */

export function writeToEnvFile(outFile: string, output: string) {
  if (!outFile) throw Error('Output file unavailable');
  if (!output) throw Error('Type output not found');
  writeFileSync(outFile, output);
}
