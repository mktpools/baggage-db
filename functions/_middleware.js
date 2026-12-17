const TARGET_BOTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'PerplexityBot',
  'ClaudeBot',
  'Claude-SearchBot',
];

export async function onRequest(context) {
  const { request, next, env } = context;
  const ua = request.headers.get('user-agent') || '';
  const matchedBot = TARGET_BOTS.find((bot) =>
    ua.toLowerCase().includes(bot.toLowerCase())
  );

  if (matchedBot && env.SHEET_WEBHOOK_URL) {
    const url = new URL(request.url);
    context.waitUntil(
      fetch(env.SHEET_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bot: matchedBot, path: url.pathname, ua }),
      }).catch(() => {})
    );
  }
  return next();
}
