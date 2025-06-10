import Redis from "ioredis";

import { thirdPartyConfig } from "@/config";

const client = new Redis(thirdPartyConfig.REDIS.url);

async function cacheSet(key: any, val: any, ttl = 60) {
  await client.set(key, JSON.stringify(val), "EX", ttl);
}

async function cacheGet(key: any) {
  const str = await client.get(key);
  return str ? JSON.parse(str) : null;
}

export { cacheGet, cacheSet };
