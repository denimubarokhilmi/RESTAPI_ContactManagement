// import { channelError } from '../logging/logging.js';
import { closePool } from "../config/config.database.js";

class Databases {
  constructor() {}
  closed() {
    closePool();
    return;
  }
}

const dbs = new Databases();

export { dbs };
