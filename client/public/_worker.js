// 三中校园墙 Pages Worker：仅代理到三中自己的 API，不连接鹏山后端或存储桶。
const BACKEND = 'https://ssszxyq-api.hxgnet.workers.dev';
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api') || url.pathname.startsWith('/uploads')) {
      const upstream = await fetch(new Request(BACKEND + url.pathname + url.search, request));
      const headers = new Headers(upstream.headers);
      headers.delete('access-control-allow-origin');
      headers.delete('access-control-allow-credentials');
      headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
      return new Response(request.method === 'HEAD' ? null : upstream.body, { status: upstream.status, statusText: upstream.statusText, headers });
    }
    return env.ASSETS.fetch(request);
  }
};
