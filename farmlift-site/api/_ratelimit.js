const missingEnvLogged = { value: false };

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ''), token } : null;
}

export async function checkRateLimit(ip, formType) {
  const config = getRedisConfig();
  if (!config) {
    if (!missingEnvLogged.value) {
      missingEnvLogged.value = true;
      console.log('rate limit disabled (no upstash env)');
    }
    return { allowed: true, disabled: true };
  }

  const safeIp = String(ip || 'unknown').replace(/[^a-zA-Z0-9:._-]/g, '_');
  const safeForm = String(formType || 'unknown').replace(/[^a-zA-Z0-9_-]/g, '_');
  const buckets = [
    { limit: 5, ttl: 600 },
    { limit: 20, ttl: 3600 },
    { limit: 100, ttl: 86400 },
  ];

  for (const bucket of buckets) {
    const key = `rl:${safeIp}:${safeForm}:${bucket.ttl}`;
    try {
      const response = await fetch(`${config.url}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${config.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          ['INCR', key],
          ['EXPIRE', key, bucket.ttl, 'NX'],
          ['TTL', key],
        ]),
      });
      if (!response.ok) return { allowed: true, disabled: true };
      const results = await response.json();
      const count = Number(results?.[0]?.result);
      const ttl = Number(results?.[2]?.result);
      if (!Number.isFinite(count)) return { allowed: true, disabled: true };
      if (count > bucket.limit) {
        return { allowed: false, retryAfter: Number.isFinite(ttl) && ttl > 0 ? ttl : bucket.ttl };
      }
    } catch {
      return { allowed: true, disabled: true };
    }
  }

  return { allowed: true };
}

export function getUpstashConfig() {
  return getRedisConfig();
}

export async function redisCommand(commands) {
  const config = getRedisConfig();
  if (!config) throw new Error('Upstash is not configured');
  const response = await fetch(`${config.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
  });
  if (!response.ok) throw new Error('Upstash request failed');
  const result = await response.json();
  if (result.some((item) => item.error)) throw new Error('Upstash command failed');
  return result.map((item) => item.result);
}
