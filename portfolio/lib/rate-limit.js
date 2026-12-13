import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// Connect to the Upstash Redis database using environment variables.
const redis = Redis.fromEnv();

// rate limiter config
export const ratelimit = new Ratelimit({
  redis,

  //allow 10 req in a min
  limiter: Ratelimit.slidingWindow(10, "60 s"),

  //enable upstash rate limit analytics
  analytics: true,

  //namespce used for rate-liit keys in redis
  prefix: "portfolio-chatbot",
});
