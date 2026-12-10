export function aiGatewayConfigured(env) {
  return Boolean(env.NETLIFY_AI_GATEWAY_KEY && env.NETLIFY_AI_GATEWAY_URL);
}

export function aiMockEnabled(env) {
  return env.HOURTOWN_AI_MOCK === "1";
}

export function healthStatus(env) {
  return {
    ok: true,
    ai: aiGatewayConfigured(env) || aiMockEnabled(env),
    aiMock: aiMockEnabled(env),
    db: false,
  };
}
