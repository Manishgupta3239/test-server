import rateLimit from "express-rate-limit";

export const loginLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10, // max 10 requests per minute
  message: {
    success: false,
    message: "Too many login attempts, try again later"
  },
  standardHeaders: true,
  legacyHeaders: false,
});