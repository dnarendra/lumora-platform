import { app } from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

await connectDatabase();
const server = app.listen(env.PORT, () => console.info(`LUMORA API listening on ${env.WEB_ORIGIN || 'http://localhost:'+env.PORT} in ${env.NODE_ENV} mode`));

function shutdown(signal) {
  console.info(`${signal}: shutting down`);
  server.close(async () => {
    const mongoose = await import('mongoose');
    await mongoose.default.disconnect();
    process.exit(0);
  });
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
