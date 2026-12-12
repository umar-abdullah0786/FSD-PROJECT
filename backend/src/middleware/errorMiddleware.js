export function notFound(_req, res) {
  res.status(404).json({ message: 'Resource not found.' });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(error, _req, res, _next) {
  const status = error.status || error.statusCode || 500;
  if (status >= 500) console.error(error);
  res.status(status).json({
    message: status >= 500 ? 'Something went wrong on the server.' : error.message,
    ...(error.details && { details: error.details }),
  });
}
