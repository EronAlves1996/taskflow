import { Redis } from "ioredis";

const TEST_KEY = "test";
const TEST_VALUE = "ok";

let redis: Redis | undefined;
let isConnecting = false;
let pendingConnection: Promise<string> | undefined;

export async function connectRedis() {
  if (redis) {
    return;
  }

  if (isConnecting && pendingConnection) {
    await pendingConnection;
    return;
  }

  isConnecting = true;

  redis = new Redis({ maxRetriesPerRequest: null });
  pendingConnection = redis.set(TEST_KEY, TEST_VALUE);

  await pendingConnection;
  isConnecting = false;
}

export function getConnection() {
  if (!redis) {
    throw new Error("connection not set up");
  }
  return redis;
}
