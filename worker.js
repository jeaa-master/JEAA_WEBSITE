// Il sito è statico. Solo /newsletter passa al Worker "jeaa-newsletter" (repo riclentini/jeaa-newsletter).
export default {
  fetch(request, env) {
    const { pathname } = new URL(request.url);
    const newsletter = pathname === '/newsletter' || pathname.startsWith('/newsletter/');
    return (newsletter ? env.NEWSLETTER : env.ASSETS).fetch(request);
  },
};
