const success = async (res, code, data) => {
  return res.status(code).json({
    status: "success",
    data,
  });
};

const error = async (res, code, message) => {
  return res.status(code).json({ status: "error", error: message });
};

export default {
  success,
  error,
};
