import {
  CONSUMER_ENV_TYPES_DIRECTORY_CREATION_PATH,
  CONSUMER_ENV_TYPES_FILE_CREATION_PATH,
  CONSUMER_PROJECT_ROOT,
} from "./constants/path.constants.js";
import { createConsumerEnvTypesDirectory } from "./helpers/directories.helper.js";
import {
  consumerEnvFileExists,
  createTypesBasedOnEnv,
  writeToEnvFile,
} from "./helpers/files.helper.js";
import { checkConsumerRuntime } from "./helpers/runtime.helper.js";

export function main(): void {
  const { fileExists, err: envFileError } = consumerEnvFileExists();
  if (!fileExists) {
    throw new Error(envFileError);
  }

  // Always ensure the directory exists (no-op if already there)
  createConsumerEnvTypesDirectory(CONSUMER_ENV_TYPES_DIRECTORY_CREATION_PATH);

  const types = createTypesBasedOnEnv(
    checkConsumerRuntime(CONSUMER_PROJECT_ROOT),
  );

  writeToEnvFile(CONSUMER_ENV_TYPES_FILE_CREATION_PATH, types);
  console.log("✅ Generated types successfully");
}
