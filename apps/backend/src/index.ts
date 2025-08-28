import Fastify from 'fastify';
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json(),
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple(),
      ),
    }),
  ],
});

const app = Fastify({
  logger: {
    stream: {
      write: (msg: string) => {
        logger.info(msg.trim());
      },
    },
  },
});

app.get('/health', async () => {
  logger.info('Health check requested');
  return { status: 'ok', message: 'VPN Land API is running!' };
});

app.get('/hello', async () => {
  logger.info('Hello API called');
  return { message: 'Hello from VPN Land API!' };
});

const start = async () => {
  try {
    const port = Number(process.env.PORT) || 3001;
    const host = process.env.HOST || '0.0.0.0';

    await app.listen({ host, port });
    logger.info(`🚀 Backend server running at http://${host}:${port}`);
  } catch (err) {
    logger.error('Error starting server:', err);
    process.exit(1);
  }
};

start();
