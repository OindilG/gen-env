
import { existsSync } from "node:fs";
import { CONSUMER_ENV_FILE_PATH } from "../constants/path.constants";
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
