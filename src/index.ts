import {
  CONSUMER_ENV_DIRECTORY_CREATION_PATH,
  CONSUMER_ENV_TYPES_DIRECTORY_CREATION_PATH,
  CONSUMER_ENV_TYPES_FILE_CREATION_PATH,
  CONSUMER_PROJECT_ROOT,
} from "./constants/path.constants.js";
import {
  consumerEnvDirectoryExists,
  createConsumerEnvTypesDirectory,
} from "./helpers/directories.helper.js";
import {
  consumerEnvFileExists,
  createTypesBasedOnEnv,
  writeToEnvFile,
} from "./helpers/files.helper.js";
import { checkConsumerRuntime } from "./helpers/runtime.helper.js";

export function main(): void {
  const { fileExists, err: envFileError } = consumerEnvFileExists();
  if (!fileExists) {
    throw Error(envFileError);
  }

  const { directoryExists } = consumerEnvDirectoryExists();
  if (!directoryExists) {
    createConsumerEnvTypesDirectory(CONSUMER_ENV_TYPES_DIRECTORY_CREATION_PATH);
    // create the types for .env file
    const types = createTypesBasedOnEnv(
      checkConsumerRuntime(CONSUMER_PROJECT_ROOT),
    );

    // write to file
    writeToEnvFile(CONSUMER_ENV_TYPES_FILE_CREATION_PATH, types);
    console.log("✅ Generated types successfully");
  } else {
    // create the types for .env file
    const types = createTypesBasedOnEnv(
      checkConsumerRuntime(CONSUMER_PROJECT_ROOT),
    );
    // write to file
    writeToEnvFile(CONSUMER_ENV_TYPES_FILE_CREATION_PATH, types);
    console.log("✅ Generated types successfully");
  }
}
