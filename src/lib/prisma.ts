import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

/**
 * Fail LOUDLY when DATABASE_URL is missing. An empty connection string
 * produces confusing "socket hang up" style errors deep in request handlers;
 * a clear startup error is the honest failure mode.
 */
const rawDatabaseUrl =
  process.env.DATABASE_URL ||
  (process.env.NODE_ENV === 'test'
    ? 'postgresql://mock:mock@127.0.0.1:5432/mock'
    : undefined);

if (!rawDatabaseUrl) {
  throw new Error(
    'DATABASE_URL is not set — the application cannot reach its database. ' +
      'Configure DATABASE_URL in your environment (.env).'
  );
}

// `localhost` can resolve to ::1 in some environments where Postgres only
// listens on IPv4; pin to 127.0.0.1. Only rewrite the host part.
const connectionString = (() => {
  try {
    const url = new URL(rawDatabaseUrl);
    if (url.hostname === 'localhost') url.hostname = '127.0.0.1';
    return url.toString();
  } catch {
    throw new Error('DATABASE_URL is not a valid connection string.');
  }
})();

const globalForPrisma = global as unknown as {
  prisma: PrismaClient;
  pgPool: Pool;
};

const READ_ONLY_OPERATIONS = new Set([
  'findUnique',
  'findUniqueOrThrow',
  'findFirst',
  'findFirstOrThrow',
  'findMany',
  'count',
  'aggregate',
  'groupBy',
]);

function isTransientConnectionError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = (err as { code?: unknown }).code;
  if (code === 'P1017' || code === 'P1001' || code === 'ECONNRESET' || code === 'ETIMEDOUT') {
    return true;
  }
  const message = String((err as { message?: unknown }).message ?? '');
  return (
    message.includes('Server has closed the connection') ||
    message.includes('Connection terminated unexpectedly') ||
    message.includes('Connection terminated due to connection timeout') ||
    message.includes('ECONNRESET')
  );
}

function withConnectionRetry(client: PrismaClient): PrismaClient {
  return client.$extends({
    query: {
      $allModels: {
        async $allOperations({ operation, args, query }) {
          if (!READ_ONLY_OPERATIONS.has(operation)) {
            return query(args);
          }
          const retryDelaysMs = [150, 400];
          let lastError: unknown;
          for (let attempt = 0; attempt <= retryDelaysMs.length; attempt++) {
            try {
              return await query(args);
            } catch (err) {
              lastError = err;
              if (attempt === retryDelaysMs.length || !isTransientConnectionError(err)) {
                throw err;
              }
              await new Promise((resolve) => setTimeout(resolve, retryDelaysMs[attempt]));
            }
          }
          throw lastError;
        },
      },
    },
  }) as unknown as PrismaClient;
}

if (process.env.NODE_ENV === 'test' && rawDatabaseUrl.includes('mock')) {
  // Safe mock for unit tests that do not test live database operations
  const mockModel = {
    findUnique: async () => null,
    findFirst: async () => null,
    findMany: async () => [],
    create: async (args: any) => ({ id: 'mock-id', ...args.data }),
    update: async (args: any) => ({ id: 'mock-id', ...args.data }),
    upsert: async (args: any) => ({ id: 'mock-id', ...args.create }),
    delete: async () => ({ id: 'mock-id' }),
    deleteMany: async () => ({ count: 0 }),
    count: async () => 0,
  };

  const mockPrisma = new Proxy({} as any, {
    get: (_target, prop) => {
      if (prop === '$transaction') {
        return async (fnOrArray: any) =>
          typeof fnOrArray === 'function' ? fnOrArray(mockPrisma) : Promise.all(fnOrArray);
      }
      return mockModel;
    },
  });

  globalForPrisma.prisma = mockPrisma;
} else {
  if (!globalForPrisma.pgPool) {
    const pool = new Pool({
      connectionString,
      connectionTimeoutMillis: 20_000,
      idleTimeoutMillis: 10_000,
      keepAlive: true,
      keepAliveInitialDelayMillis: 10_000,
      max: parseInt(process.env.DATABASE_POOL_MAX || '20', 10),
    });
    // Serverless Postgres (e.g. Neon) closes idle sockets on scale-to-zero;
    // handle pool-level errors so dead idle clients are evicted cleanly.
    pool.on('error', (err) => {
      if (process.env.NODE_ENV !== 'test') {
        console.warn('[prisma] Idle pg pool client disconnected:', err.message);
      }
    });
    globalForPrisma.pgPool = pool;
  }

  if (!globalForPrisma.prisma) {
    const adapter = new PrismaPg(globalForPrisma.pgPool);
    // Cache in every environment (including production): the module's default
    // export reads `globalForPrisma.prisma`, so skipping the assignment under
    // NODE_ENV=production exported `undefined` and broke every module-level
    // import in the built server (auth, pages, APIs — everything).
    globalForPrisma.prisma = withConnectionRetry(new PrismaClient({ adapter }));
  }
}

export default globalForPrisma.prisma;
