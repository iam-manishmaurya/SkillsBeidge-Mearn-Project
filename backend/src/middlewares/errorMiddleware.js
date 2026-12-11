const errorMiddleware = (err, req, res, next) => {
  const statusCode = res.statusCode || 500;
  const errorMessage = err.message || "Internal Server Error";

  return res.status(statusCode).send({
    success: false,
    statusCode,
    message: errorMessage,
  });
}

export default errorMiddleware;
