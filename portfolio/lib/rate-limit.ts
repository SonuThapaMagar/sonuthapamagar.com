import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// Connect to Upstash Redis using UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
const redis: Redis = Redis.fromEnv();

// Allow 10 requests per 60 seconds per identifier
export const ratelimit: Ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "60 s"),
  analytics: true,
  prefix: "portfolio-chatbot",
});
