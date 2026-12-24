import { CONSUMER_ENV_DIRECTORY_PATH, CONSUMER_PROJECT_ROOT } from "./constants/path.constants";
import { consumerEnvDirectoryExists, createConsumerEnvTypesDirectory } from "./helpers/directories.helper";
import { consumerEnvFileExists, createTypesBasedOnEnv, writeToEnvFile } from "./helpers/files.helper";
import { checkConsumerRuntime } from "./helpers/runtime.helper";

function main(): void {

  const { fileExists, err: envFileError } = consumerEnvFileExists();
  if (!fileExists) {
    throw Error(envFileError);
  }

  const { directoryExists } = consumerEnvDirectoryExists();
  if (!directoryExists) {
    createConsumerEnvTypesDirectory(`${CONSUMER_ENV_DIRECTORY_PATH}/types`);
    // create the types for .env file
    const types = createTypesBasedOnEnv(checkConsumerRuntime(CONSUMER_PROJECT_ROOT));
    // write to file

    writeToEnvFile(`${CONSUMER_ENV_DIRECTORY_PATH}/types/env.d.ts`, types);
    console.log('✅ Generated types successfully');

  } else {
    // create the types for .env file
    const types = createTypesBasedOnEnv(checkConsumerRuntime(CONSUMER_PROJECT_ROOT));
    // write to file

    writeToEnvFile(`${CONSUMER_ENV_DIRECTORY_PATH}/types/env.d.ts`, types);
    console.log('✅ Generated types successfully');
  }
}

main();
