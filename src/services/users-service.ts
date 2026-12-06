import { eq } from 'drizzle-orm';
import { db } from '../db';
import { users } from '../db/schema';

export interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
}

/**
 * Error thrown when attempting to register with an email that already exists.
 */
export class EmailAlreadyExistsError extends Error {
  constructor(message = 'Email sudah terdaftar') {
    super(message);
    this.name = 'EmailAlreadyExistsError';
  }
}

function isDuplicateEntryError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }

  const err = error as { code?: string; errno?: number; cause?: unknown };
  if (err.code === 'ER_DUP_ENTRY' || err.errno === 1062) {
    return true;
  }

  return err.cause ? isDuplicateEntryError(err.cause) : false;
}

/**
 * Registers a new user with a bcrypt-hashed password after checking email uniqueness.
 */
export async function registerUser(input: RegisterUserInput): Promise<void> {
  const cleanName = input.name.trim();
  const normalizedEmail = input.email.trim().toLowerCase();

  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, normalizedEmail))
    .limit(1);

  if (existing.length > 0) {
    throw new EmailAlreadyExistsError();
  }

  const hashedPassword = await Bun.password.hash(input.password, {
    algorithm: 'bcrypt',
  });

  try {
    await db.insert(users).values({
      name: cleanName,
      email: normalizedEmail,
      password: hashedPassword,
    });
  } catch (error) {
    if (isDuplicateEntryError(error)) {
      throw new EmailAlreadyExistsError();
    }
    throw error;
  }
}
