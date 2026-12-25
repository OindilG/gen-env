import { existsSync } from "node:fs";
import { mkdir } from "node:fs";
import { CONSUMER_ENV_DIRECTORY_CREATION_PATH } from "../constants/path.constants.js";
import { statSync } from "node:fs";
/**
 * `CREATOR`
 * function to create directory
 * @returns void
 */

export function createConsumerEnvTypesDirectory(filePath: string) {
  try {
    mkdir(filePath, { recursive: true }, (err) => {
      if (err) throw err.message;
    });
  } catch (error: unknown) {
    if (error instanceof Error) throw error.message;
  }
}

/**
 * function to check if /env directory exists or not
 * @returns { directoryExists: boolean, err?: string }
 */

export function consumerEnvDirectoryExists(): {
  directoryExists: boolean;
  err?: string;
} {
  try {
    if (!(
      existsSync(CONSUMER_ENV_DIRECTORY_CREATION_PATH) &&
      statSync(CONSUMER_ENV_DIRECTORY_CREATION_PATH).isDirectory()
    )) {
      return {
        directoryExists: false,
        err: "/env directory does not exist or is not a directory",
      };
    }
  } catch (err) {
    console.error(err);
    return {
      directoryExists: false,
      err: "Error finding /env directory",
    };
  }

  return {
    directoryExists: true,
  };
}
