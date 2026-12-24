export function errorHandler(err, _req, res, _next) {
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid resource identifier.' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON request body.' });
  }

  console.error('[backend:error]', err);
  return res.status(err.statusCode || 500).json({
    error: err.statusCode ? err.message : 'Internal server error.',
  });
}
