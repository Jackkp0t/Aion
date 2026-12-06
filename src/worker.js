export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // 友好路径重写：/mobile -> /mobile.html
    if (pathname === '/mobile' || pathname === '/mobile/') {
      const target = new URL('/mobile.html', url.origin);
      return env.ASSETS.fetch(new Request(target, request));
    }

    return env.ASSETS.fetch(request);
  },
};
