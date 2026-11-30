import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

const base = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = base;

const READ_METHODS = new Set([
  "findMany",
  "findFirst",
  "findFirstOrThrow",
  "findUnique",
  "findUniqueOrThrow",
  "count",
  "aggregate",
  "groupBy",
]);

function fallback(method: string) {
  if (method === "count") return 0;
  if (method === "aggregate") return { _max: { sortOrder: null } };
  if (method === "findMany" || method === "groupBy") return [];
  return null;
}

function dbUnavailable(error: unknown) {
  if (!error || typeof error !== "object") return false;
  const message = error instanceof Error ? error.message : "";
  const code = "code" in error ? String((error as { code?: unknown }).code ?? "") : "";
  return /P1000|P1001|P1002|P1017|ENOTFOUND|ECONNREFUSED|Can't reach database server|tenant\/user|DATABASE_URL/i.test(`${message} ${code}`);
}

function safeDelegate(target: object) {
  return new Proxy(target, {
    get(obj, prop) {
      const value = Reflect.get(obj, prop, obj);
      if (typeof value !== "function") return value;
      if (!READ_METHODS.has(String(prop))) return value.bind(obj);
      return async (...args: unknown[]) => {
        try {
          return await (value as (...args: unknown[]) => unknown).apply(obj, args);
        } catch (error) {
          if (dbUnavailable(error)) return fallback(String(prop));
          throw error;
        }
      };
    },
  });
}

export const prisma = new Proxy(base, {
  get(target, prop) {
    const value = Reflect.get(target, prop, target);
    if (typeof value === "function") return value.bind(target);
    if (value && typeof value === "object" && typeof (value as { findMany?: unknown }).findMany === "function") {
      return safeDelegate(value as object);
    }
    return value;
  },
}) as PrismaClient;
