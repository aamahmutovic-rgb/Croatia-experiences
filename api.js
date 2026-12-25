// A small client for Supabase (sign-in, tables, functions, files), so no outside script is loaded.
const api = (() => {
  const K = 'cx_session';
  let s = null;
  try { s = JSON.parse(localStorage.getItem(K)); } catch {}
  const save = (d) => {
    s = d && d.access_token ? { a: d.access_token, r: d.refresh_token, x: Date.now() + (d.expires_in || 3600) * 1000, u: d.user || (s && s.u) } : null;
    if (s) localStorage.setItem(K, JSON.stringify(s)); else localStorage.removeItem(K);
  };
  async function call(path, { method = 'GET', body, headers = {}, auth = true, raw } = {}) {
    if (auth && s && s.x < Date.now() + 60000) await refresh();
    const h = { apikey: CX.key, ...headers };
    if (auth && s) h.Authorization = 'Bearer ' + s.a;
    if (body !== undefined && !raw) h['Content-Type'] = 'application/json';
    const r = await fetch(CX.api + path, { method, headers: h, body: raw ? body : body === undefined ? undefined : JSON.stringify(body) });
    const text = await r.text();
    let d = null;
    try { d = text ? JSON.parse(text) : null; } catch { d = text; }
    if (!r.ok) {
      if (r.status === 401 && auth && s) save(null);
      const e = new Error((d && (d.message || d.msg || d.error_description || d.error)) || 'error');
      e.code = d && (d.error_code || d.code); e.status = r.status;
      throw e;
    }
    return d;
  }
  let busy = null;                       // one refresh at a time, because a refresh token works once
  const refresh = () => busy = busy || call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', auth: false, body: { refresh_token: s.r } })
    .then(save, () => save(null)).finally(() => { busy = null; });
  const here = () => location.origin + location.pathname;
  return {
    user: () => s && s.u,
    signedIn: () => !!s,
    async signUp(email, password) {
      const d = await call('/auth/v1/signup?redirect_to=' + encodeURIComponent(here()), { method: 'POST', auth: false, body: { email, password } });
      if (d.access_token) save(d);
      return !!d.access_token;
    },
    async signIn(email, password) { save(await call('/auth/v1/token?grant_type=password', { method: 'POST', auth: false, body: { email, password } })); },
    async signOut() { try { await call('/auth/v1/logout', { method: 'POST' }); } catch {} save(null); },
    reset: (email) => call('/auth/v1/recover?redirect_to=' + encodeURIComponent(here()), { method: 'POST', auth: false, body: { email } }),
    setPassword: (password) => call('/auth/v1/user', { method: 'PUT', body: { password } }),
    // Links in e-mails come back with the session after "#"
    async fromLink() {
      const p = new URLSearchParams(location.hash.slice(1));
      if (!p.get('access_token')) return p.get('error_description') ? 'error' : null;
      const type = p.get('type');
      history.replaceState(null, '', location.pathname + location.search);
      save({ access_token: p.get('access_token'), refresh_token: p.get('refresh_token'), expires_in: +p.get('expires_in') });
      s.u = await call('/auth/v1/user'); localStorage.setItem(K, JSON.stringify(s));
      return type;
    },
    get: (q) => call('/rest/v1/' + q),
    add: (t, body) => call('/rest/v1/' + t, { method: 'POST', body, headers: { Prefer: 'return=representation' } }),
    edit: (q, body) => call('/rest/v1/' + q, { method: 'PATCH', body, headers: { Prefer: 'return=representation' } }),
    remove: (q) => call('/rest/v1/' + q, { method: 'DELETE' }),
    fn: (name, body = {}) => call('/rest/v1/rpc/' + name, { method: 'POST', body }),
    ai: (body) => call('/functions/v1/itinerary', { method: 'POST', body }),
    upload: (bucket, path, file) => call(`/storage/v1/object/${bucket}/${path}`, { method: 'POST', body: file, raw: true, headers: { 'Content-Type': file.type } }),
    removeFile: (bucket, path) => call(`/storage/v1/object/${bucket}/${path}`, { method: 'DELETE' }),
    async fileLink(bucket, path) { return CX.api + '/storage/v1' + (await call(`/storage/v1/object/sign/${bucket}/${path}`, { method: 'POST', body: { expiresIn: 60 } })).signedURL; },
  };
})();
