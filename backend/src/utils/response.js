export const sendSuccess = (res,data,message,statusCode,) => {
  return res.status(statusCode).json({
    status: "ok",
    message,
    error: null,
    data,
  });
};

export const sendError = (res,error,message,statusCode,data) => {
  return res.status(statusCode).json({
    status: "error",
    message,
    error: error,
    data: data ?? null,
  });
};
