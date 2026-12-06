import { Elysia } from 'elysia';
import { checkDatabaseConnection } from '../db';

/**
 * Health check routes for verifying API and MySQL availability.
 */
export const healthRoutes = new Elysia({ prefix: '/health' }).get('/', async ({ set }) => {
  const isDbConnected = await checkDatabaseConnection();

  if (!isDbConnected) {
    set.status = 503;
    return {
      status: 'degraded',
      database: 'disconnected',
    };
  }

  return {
    status: 'ok',
    database: 'connected',
  };
});
