// This file contains all the path constants that are needed

import path from "node:path";


const CONSUMER_PROJECT_ROOT = process.cwd();

const CONSUMER_ENV_FILE_PATH = path.resolve(CONSUMER_PROJECT_ROOT, ".env");

const CONSUMER_ENV_DIRECTORY_PATH = path.join(CONSUMER_PROJECT_ROOT, '/env');


export { CONSUMER_PROJECT_ROOT, CONSUMER_ENV_FILE_PATH, CONSUMER_ENV_DIRECTORY_PATH }
