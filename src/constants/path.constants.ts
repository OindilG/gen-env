// This file contains all the path constants needed at runtime.
// All paths resolve relative to the consumer's project root (process.cwd()).

import path from "node:path";

/**
 * The consumer's project root — the directory from which the CLI was invoked.
 */
const CONSUMER_PROJECT_ROOT = process.cwd();

/**
 * Path to the consumer's .env file: <project_root>/.env
 */
const CONSUMER_ENV_FILE_PATH = path.resolve(CONSUMER_PROJECT_ROOT, ".env");

/**
 * Directory where generated env files are written: <project_root>/env
 */
const CONSUMER_ENV_DIRECTORY_CREATION_PATH = path.join(
  CONSUMER_PROJECT_ROOT,
  "env",
);

/**
 * Subdirectory for generated type declarations: <project_root>/env/types
 */
const CONSUMER_ENV_TYPES_DIRECTORY_CREATION_PATH = path.join(
  CONSUMER_ENV_DIRECTORY_CREATION_PATH,
  "types",
);

/**
 * The generated type declaration file: <project_root>/env/types/env.d.ts
 */
const CONSUMER_ENV_TYPES_FILE_CREATION_PATH = path.join(
  CONSUMER_ENV_TYPES_DIRECTORY_CREATION_PATH,
  "env.d.ts",
);

/**
 * The exportable file location
 */

const JS_CONSUMER_ENV_EXPORT_FILE_LOCATION = path.join(
  CONSUMER_ENV_DIRECTORY_CREATION_PATH,
  "env.js",
);

export {
  CONSUMER_PROJECT_ROOT,
  CONSUMER_ENV_FILE_PATH,
  CONSUMER_ENV_DIRECTORY_CREATION_PATH,
  CONSUMER_ENV_TYPES_DIRECTORY_CREATION_PATH,
  JS_CONSUMER_ENV_EXPORT_FILE_LOCATION,
  CONSUMER_ENV_TYPES_FILE_CREATION_PATH,
};
