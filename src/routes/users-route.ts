import { Elysia, t } from 'elysia';
import { EmailAlreadyExistsError, registerUser } from '../services/users-service';

/**
 * User endpoints under /api/users.
 */
export const usersRoute = new Elysia({ prefix: '/api/users' }).post(
  '/',
  async ({ body, set }) => {
    try {
      await registerUser(body);
      set.status = 201;
      return {
        data: 'OK',
      };
    } catch (error) {
      if (error instanceof EmailAlreadyExistsError) {
        set.status = 409;
        return {
          error: error.message,
        };
      }

      set.status = 500;
      return {
        error: 'Terjadi kesalahan pada server',
      };
    }
  },
  {
    body: t.Object({
      name: t.String({ minLength: 1 }),
      email: t.String({ minLength: 1 }),
      password: t.String({ minLength: 1 }),
    }),
  },
);
