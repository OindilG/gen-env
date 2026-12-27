import {
  JS_CONSUMER_ENV_EXPORT_FILE_LOCATION,
  CONSUMER_ENV_TYPES_DIRECTORY_CREATION_PATH,
} from "../constants/path.constants.js";
import { createConsumerEnvTypesDirectory } from "../helpers/directories.helper.js";
import {
  checkConsumerLanguage,
  consumerEnvFileExists,
  createJsEnvFile,
  createJsEnvFileTypes,
} from "../helpers/files.helper.js";

export function mainJS() {
  const { fileExists, err: envFileError } = consumerEnvFileExists();
  if (!fileExists) {
    throw new Error(envFileError);
  }

  if (checkConsumerLanguage() !== "js")
    throw new Error("Project is not using Javascript.");

  // Always ensure the directory exists (no-op if already there)
  createConsumerEnvTypesDirectory(CONSUMER_ENV_TYPES_DIRECTORY_CREATION_PATH);

  const obj = createJsEnvFileTypes();

  createJsEnvFile(JS_CONSUMER_ENV_EXPORT_FILE_LOCATION, obj);

  console.log(
    "✅ Generated export object successfully. You can now import it.",
  );
}
