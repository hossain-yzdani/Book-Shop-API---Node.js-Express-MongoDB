import logger from "./logger.js";

const stream = {
  write: (message) => {
    const level = process.env.NODE_ENV === "production" ? "http" : "debug";
    logger.log({ level, message: message.trim() });
  },
};

export default stream;
