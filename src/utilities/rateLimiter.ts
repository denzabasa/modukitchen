
type RateLimitEntry = {
  count: number
  resetAt: number
}

type RateLimitOptions = {
  limit: number
  windowMs: number
}

const entries = new Map<string, RateLimitEntry>()

const MAX_ENTRIES = 10_000

export function checkRateLimit(
  key: string,
  options: RateLimitOptions,
) {
  const now = Date.now()

  for (const [entryKey, entry] of entries) {
    if (entry.resetAt <= now) {
      entries.delete(entryKey)
    }
  }

  let entry = entries.get(key)

  if (!entry) {
    if (entries.size >= MAX_ENTRIES) {
      return {
        allowed: false,
        remaining: 0,
        retryAfter: Math.ceil(
          options.windowMs / 1000,
        ),
      }
    }

    entry = {
      count: 0,
      resetAt: now + options.windowMs,
    }

    entries.set(key, entry)
  }

  if (entry.count >= options.limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.max(
        1,
        Math.ceil((entry.resetAt - now) / 1000),
      ),
    }
  }

  entry.count += 1

  return {
    allowed: true,
    remaining: options.limit - entry.count,
    retryAfter: 0,
  }
}
