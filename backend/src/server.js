const app = require('./app');
const env = require('./config/env');
const connectDB = require('./config/db');

async function bootstrap() {
  await connectDB();

  app.listen(env.port, () => {
    console.log(`Quiz platform API running on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
