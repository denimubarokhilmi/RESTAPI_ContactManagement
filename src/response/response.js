const success = async (res, code, data, request_id) => {
  return res.status(code).json({
    status: "success",
    data,
    request_id,
  });
};

const error = async (res, code, message, request_id) => {
  return res.status(code).json({ status: "error", error: message, request_id });
};

export default {
  success,
  error,
};
