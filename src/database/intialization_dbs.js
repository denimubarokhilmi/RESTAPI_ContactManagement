import { channelInfo, channelError } from "../logging/logging.js";
import { closePool } from "../config/config.database.js";

class Databases {
  constructor() {}
  async closed() {
    try {
      await closePool();
    } catch (error) {
      channelError.publish(error);
    }
    return;
  }
}

const dbs = new Databases();

export { dbs };
