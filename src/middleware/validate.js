import response from "../response/response";
import { channelError } from "../logging/logging.js";
// middleware validate
const validate = (schema) => (req, res, next) => {
  const request_id = req.request_id;
  const isValidate = schema.validate(req.body, {
    abortEarly: false,
    allowUnknown: false,
  });
  if (isValidate.error) {
    channelError.publish({
      msg: isValidate.error,
      request_id,
    });
    return response.error(res, 400, isValidate.error, request_id);
  }
  next();
};

export default validate;
