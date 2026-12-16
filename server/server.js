import 'dotenv/config';
import app from './app.js';

const PORT = Number(process.env.PORT || 5000);

const server = app.listen(PORT, () => {
  const aiConfigured = Boolean(
    process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here'
  );
  console.log(`Resume2Portfolio API server listening on http://localhost:${PORT}`);
  if (!aiConfigured) {
    console.warn(
      'Warning: GEMINI_API_KEY is not configured. Copy server/.env.example to server/.env and add your key.'
    );
  }
});

function shutdown(signal) {
  console.log(`Received ${signal}. Closing server gracefully...`);
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
