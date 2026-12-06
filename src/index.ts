import { Elysia } from 'elysia';
import { healthRoutes } from './routes/health';
import { usersRoute } from './routes/users-route';

const port = Number(process.env.PORT ?? 3000);

const app = new Elysia()
  .get('/', () => ({
    message: 'ElysiaJS + Drizzle + MySQL API is running',
  }))
  .use(healthRoutes)
  .use(usersRoute)
  .listen(port);

console.log(`Server is running at http://${app.server?.hostname}:${app.server?.port}`);

export type App = typeof app;
