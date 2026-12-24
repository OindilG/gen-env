import { CONSUMER_ENV_DIRECTORY_PATH } from "./constants/path.constants";
import { createConsumerEnvTypesDirectory } from "./helpers/directory.helper";

function main(): void {
  createConsumerEnvTypesDirectory(`${CONSUMER_ENV_DIRECTORY_PATH}/types`);
}

main();
