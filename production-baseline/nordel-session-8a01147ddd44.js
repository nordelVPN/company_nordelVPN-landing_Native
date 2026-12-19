// Install before the SDK captures fetch. Share only concurrent reads of this session.
(function () {
  'use strict';
  const send = window.fetch.bind(window);
  const key = 'nordel-vpn-portal:token';
  let pending, rejected;
  function current() {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }
  function expire(token) {
    if (current() !== token) return;
    try {
      localStorage.removeItem(key);
      if (current() === token) localStorage.setItem(key, '');
    } catch (_) {}
    try { sessionStorage.removeItem('nordel-vpn-portal:applied_promo'); } catch (_) {}
    window.dispatchEvent(new Event('nordel-session-expired'));
  }
  function error(status) {
    return new Response('{}', { status, headers: { 'Content-Type': 'application/json' } });
  }
  window.fetch = function (input, init) {
    const url = new URL(input instanceof Request ? input.url : input, location.href);
    const method = (init?.method || input?.method || 'GET').toUpperCase();
    if (method !== 'GET' || url.origin !== location.origin || url.pathname !== '/api/v1/portal/me') {
      return send(input, init);
    }
    const auth = new Headers(init?.headers || input?.headers).get('Authorization');
    const token = auth?.match(/^Bearer (.+)$/i)?.[1];
    if (!token || token === rejected) return Promise.resolve(error(401));
    if (token !== current()) return Promise.resolve(error(409));
    if (!pending || pending.token !== token || pending.url !== url.href) {
      const entry = { token, url: url.href };
      pending = entry;
      entry.request = send(input, { ...init, cache: 'no-store' }).then(response => {
        if (current() !== token) return error(409);
        if (response.status === 401) {
          rejected = token;
          expire(token);
        }
        return response;
      }).finally(() => { if (pending === entry) pending = null; });
    }
    return pending.request.then(response => response.clone());
  };
})();
