import http from 'node:http';
import crypto from 'node:crypto';

export const ROUTE_PATHS = Object.freeze({
  status: '/api/ark-cloud-agent/status',
  login: '/api/ark-cloud-agent/login',
  loginStart: '/api/ark-cloud-agent/login/start',
  tasks: '/api/ark-cloud-agent/tasks',
  task: '/api/ark-cloud-agent/task',
  messages: '/api/ark-cloud-agent/messages',
  events: '/api/ark-cloud-agent/events',
});

const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
const LOGIN_LIFETIME_MS = 5 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 15 * 1000;

class BridgeError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function json(value, status = 200) {
  return new Response(JSON.stringify(value), { status, headers: JSON_HEADERS });
}

function errorResponse(error) {
  if (error instanceof BridgeError) {
    return json({ error: { code: error.code, message: error.message } }, error.status);
  }
  if (error?.name === 'AbortError' || error?.name === 'TimeoutError') {
    return json({ error: { code: 'request_aborted', message: '请求已取消或超时' } }, 408);
  }
  return json({ error: { code: 'service_unavailable', message: '无法连接 Ark Cloud Agent 服务' } }, 502);
}

function combinedSignal(signals) {
  const present = signals.filter(Boolean);
  if (typeof AbortSignal.any === 'function') return AbortSignal.any(present);
  const controller = new AbortController();
  const abort = () => controller.abort();
  for (const signal of present) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', abort, { once: true });
  }
  return controller.signal;
}

async function responseJson(response) {
  const text = await response.text();
  if (!text) return {};
  try { return JSON.parse(text); } catch { return {}; }
}

function requiredId(url) {
  const id = url.searchParams.get('id');
  if (!id || id.length > 256) throw new BridgeError(400, 'invalid_task_id', '缺少有效的任务 ID');
  return id;
}

function safeStateEqual(left, right) {
  const a = Buffer.from(String(left || ''));
  const b = Buffer.from(String(right || ''));
  return a.length === b.length && a.length > 0 && crypto.timingSafeEqual(a, b);
}

function decryptLoginCredential(state, value) {
  const parts = String(value || '').split('.');
  if (parts.length !== 4 || parts[0] !== 'v1') throw new Error('unsupported login credential');
  const key = crypto.createHash('sha256').update(state).digest();
  const iv = Buffer.from(parts[1], 'base64url');
  const tag = Buffer.from(parts[2], 'base64url');
  const ciphertext = Buffer.from(parts[3], 'base64url');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  const plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  const payload = JSON.parse(plaintext.toString('utf8'));
  if (!payload || typeof payload !== 'object' || typeof payload.token !== 'string' || !payload.token) {
    throw new Error('invalid login credential');
  }
  return payload;
}

function callbackHtml(title, message) {
  const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escape(title)}</title><style>body{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f7fb;color:#172033}.card{max-width:420px;margin:24px;padding:32px;background:white;border:1px solid #e3e8f0;border-radius:16px}p{line-height:1.7;color:#667085}</style><main class="card"><h1>${escape(title)}</h1><p>${escape(message)}</p></main></html>`;
}

function sendCallback(res, status, title, message) {
  const body = callbackHtml(title, message);
  res.writeHead(status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'",
    'X-Frame-Options': 'DENY',
  });
  res.end(body);
}

/** Host-side adapter for the fixed local Ark Cloud Agent service. */
export class ArkCloudBridge {
  constructor(serviceOrigin, {
    credentials = null,
    enableCsrf = false,
    gatewayKey = '',
    apiPrefix = 'api',
  } = {}) {
    const base = new URL(serviceOrigin);
    if (!base.pathname.endsWith('/')) base.pathname = `${base.pathname}/`;
    this.serviceOrigin = base.origin;
    this.serviceBase = base;
    this.credentials = credentials;
    this.gatewayKey = gatewayKey;
    this.apiPrefix = String(apiPrefix).replace(/^\/+|\/+$/g, '') || 'api';
    this.credentialKey = 'cloud-computer/feishu-cli';
    this.enableCsrf = enableCsrf;
    this.csrfToken = crypto.randomBytes(24).toString('base64url');
    this.token = null;
    this.tokenExpiresAt = null;
    this.user = null;
    this.platformCookies = '';
    this.login = null;
    this.loginStarting = null;
    this.lifetime = new AbortController();
    this.ready = this.restoreAuthentication();
  }

  routes() {
    const route = (path, methods, fetch) => ({ path, methods, requestBody: 'buffered', fetch: async (request) => {
      try { return await fetch(request); } catch (error) { return errorResponse(error); }
    } });
    return [
      route(ROUTE_PATHS.status, ['GET'], (request) => this.status(request)),
      route(ROUTE_PATHS.login, ['GET'], (request) => this.loginRedirect(request)),
      route(ROUTE_PATHS.loginStart, ['GET'], (request) => this.loginStart(request)),
      route(ROUTE_PATHS.tasks, ['GET', 'POST'], (request) => this.tasks(request)),
      route(ROUTE_PATHS.task, ['GET'], (request) => this.task(request)),
      route(ROUTE_PATHS.messages, ['POST'], (request) => this.messages(request)),
      route(ROUTE_PATHS.events, ['GET'], (request) => this.events(request)),
    ];
  }

  serviceUrl(path, { api = false } = {}) {
    let value = String(path);
    const prefix = this.gatewayKey ? 'openapi' : this.apiPrefix;
    if (api && value.startsWith('/api/')) value = `/${prefix}/${value.slice(5)}`;
    return new URL(value.replace(/^\/+/, ''), this.serviceBase);
  }

  async serviceFetch(path, { request, method = 'GET', body, authenticated = false, stream = false, timeout = true } = {}) {
    await this.ready;
    if (authenticated && !this.token) throw new BridgeError(401, 'unauthorized', '请先使用飞书登录');
    const headers = { Accept: stream ? 'text/event-stream' : 'application/json' };
    if (this.gatewayKey) headers.Authorization = `Bearer ${this.gatewayKey}`;
    else if (authenticated) headers.Authorization = `Bearer ${this.token}`;
    if (authenticated && this.token && (this.gatewayKey || this.platformCookies)) {
      headers['X-Cloud-Session'] = this.token;
    }
    if (this.platformCookies) {
      const cookies = this.platformCookies
        .split(';')
        .map((value) => value.trim())
        .filter(Boolean)
        .filter((value) => !value.startsWith('suda-csrf-token='));
      cookies.push(`suda-csrf-token=${this.csrfToken}`);
      headers.Cookie = cookies.join('; ');
      headers['X-Suda-Csrf-Token'] = this.csrfToken;
    } else if (this.enableCsrf && !this.gatewayKey) {
      headers['X-Suda-Csrf-Token'] = this.csrfToken;
      headers.Cookie = `suda-csrf-token=${this.csrfToken}`;
    }
    if (method !== 'GET' && method !== 'HEAD') {
      headers['X-Requested-With'] = 'cloud-agent';
      if (body !== undefined) headers['Content-Type'] = 'application/json';
    }
    let response;
    try {
      response = await fetch(path instanceof URL ? path : this.serviceUrl(path, { api: true }), {
        method,
        headers,
        body,
        credentials: 'omit',
        redirect: 'manual',
        signal: combinedSignal([
          this.lifetime.signal,
          request?.signal,
          timeout ? AbortSignal.timeout(REQUEST_TIMEOUT_MS) : null,
        ]),
      });
    } catch (error) {
      if (error?.name === 'AbortError' || error?.name === 'TimeoutError') throw error;
      throw new BridgeError(502, 'service_unavailable', '无法连接云电脑服务，请检查网络后重试');
    }
    if (authenticated && [302, 401].includes(response.status)) this.clearAuthentication();
    return response;
  }

  clearAuthentication() {
    this.token = null;
    this.tokenExpiresAt = null;
    this.user = null;
    this.platformCookies = '';
    if (this.credentials && !this.gatewayKey) {
      void this.credentials.deleteRecord(this.credentialKey).catch(() => {});
    }
  }

  async restoreAuthentication() {
    if (!this.credentials) return;
    try {
      const record = await this.credentials.readRecord(this.credentialKey);
      const payload = record?.kind === 'grant' && record.payload && typeof record.payload === 'object'
        ? record.payload
        : null;
      if (typeof payload?.gatewayKey === 'string' && payload.gatewayKey) {
        this.gatewayKey = payload.gatewayKey;
      }
      if (typeof payload?.token !== 'string' || !payload.token) return;
      if (payload.expires_at && Date.parse(payload.expires_at) <= Date.now()) {
        return;
      }
      this.token = payload.token;
      this.tokenExpiresAt = typeof payload.expires_at === 'string' ? payload.expires_at : null;
      this.user = payload.user && typeof payload.user === 'object' ? payload.user : null;
      this.platformCookies = typeof payload.cookies === 'string' ? payload.cookies : '';
    } catch {
      this.token = null;
      this.user = null;
    }
  }

  async persistAuthentication() {
    if (!this.credentials || !this.token) return;
    const payload = {
      token: this.token,
      expires_at: this.tokenExpiresAt,
      user: this.user,
      cookies: this.platformCookies,
      gatewayKey: this.gatewayKey,
    };
    try {
      await this.credentials.modifyRecord(this.credentialKey, () => ({ kind: 'grant', payload }));
    } catch {
      // The in-memory session remains usable even if the keychain is unavailable.
    }
  }

  proxy(response, stream = false) {
    const headers = stream ? {
      'Content-Type': response.headers.get('content-type') || 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    } : {
      'Content-Type': response.headers.get('content-type') || 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    };
    return new Response(response.status === 204 ? null : response.body, { status: response.status, headers });
  }

  async publicConfiguration(request) {
    const [healthResponse, authResponse] = await Promise.all([
      this.serviceFetch('/api/health', { request }),
      this.serviceFetch('/api/auth/config', { request }),
    ]);
    if (healthResponse.status === 302 || authResponse.status === 302) {
      throw new BridgeError(401, 'platform_login_required', '请完成飞书登录');
    }
    if (!healthResponse.ok || !authResponse.ok) throw new BridgeError(502, 'service_unavailable', '云电脑服务状态异常');
    const [health, auth] = await Promise.all([responseJson(healthResponse), responseJson(authResponse)]);
    return {
      service: health.status === 'ok' ? 'ok' : 'unavailable',
      provider: auth.provider || health.provider || null,
      authMode: auth.auth_mode || null,
      feishuConfigured: auth.feishu_configured !== false,
      supportsSse: health.supports_sse === false || auth.supports_sse === false ? false : true,
    };
  }

  async status(request) {
    await this.ready;
    if (this.tokenExpiresAt && Date.parse(this.tokenExpiresAt) <= Date.now()) this.clearAuthentication();
    let configuration;
    try {
      configuration = await this.publicConfiguration(request);
    } catch (error) {
      if (error?.name === 'AbortError' || error?.name === 'TimeoutError') throw error;
      if (error instanceof BridgeError && error.status === 401) {
        if (this.token) this.clearAuthentication();
        return json({
          service: 'ok', provider: 'ark', authMode: 'feishu', feishuConfigured: true,
          supportsSse: false, loginRequired: true,
          authenticated: false, user: null, loginPending: Boolean(this.login),
        });
      }
      return json({
        service: 'unavailable', provider: null, authMode: null, feishuConfigured: false,
        supportsSse: false,
        authenticated: Boolean(this.token), user: this.user, loginPending: Boolean(this.login),
      });
    }
    if (this.token) {
      const meResponse = await this.serviceFetch('/api/me', { request, authenticated: true });
      if (meResponse.ok) {
        const me = await responseJson(meResponse);
        this.user = me.user || this.user;
        configuration.provider = me.provider || configuration.provider;
        configuration.authMode = me.auth_mode || configuration.authMode;
      } else if (![302, 401].includes(meResponse.status)) {
        configuration.service = 'unavailable';
      }
    }
    return json({
      ...configuration,
      authenticated: Boolean(this.token),
      user: this.user,
      loginPending: Boolean(this.login),
    });
  }

  async loginRedirect(request) {
    const url = await this.beginLogin(request);
    return new Response(null, { status: 302, headers: { Location: url, 'Cache-Control': 'no-store' } });
  }

  async loginStart(request) {
    const url = await this.beginLogin(request);
    return json({ url });
  }

  async beginLogin(request) {
    if (this.login) return this.login.url;
    if (this.loginStarting) return this.loginStarting;
    this.loginStarting = this.startLogin(request).finally(() => { this.loginStarting = null; });
    return this.loginStarting;
  }

  async startLogin(request) {
    const state = crypto.randomBytes(32).toString('base64url');
    const pending = { state, server: null, timer: null, url: null, exchanging: false };
    pending.server = http.createServer((req, res) => {
      this.handleLoginCallback(pending, req, res).catch(() => {
        if (!res.headersSent) sendCallback(res, 500, '登录未完成', '处理登录回调时发生错误，请返回 DeepSeek Harness 重试。');
        else res.end();
      });
    });
    await new Promise((resolve, reject) => {
      pending.server.once('error', reject);
      pending.server.listen(0, '127.0.0.1', resolve);
    });
    const address = pending.server.address();
    if (!address || typeof address === 'string') throw new BridgeError(500, 'login_callback_failed', '无法启动本机登录回调');
    const redirectUri = `http://127.0.0.1:${address.port}/callback`;
    const target = this.serviceUrl('/auth/cli/start');
    target.searchParams.set('redirect_uri', redirectUri);
    target.searchParams.set('state', state);
    pending.url = target.toString();
    this.login = pending;
    pending.timer = setTimeout(() => { void this.closeLogin(pending); }, LOGIN_LIFETIME_MS);
    pending.timer.unref?.();
    return pending.url;
  }

  async handleLoginCallback(pending, req, res) {
    const url = new URL(req.url || '/', 'http://127.0.0.1');
    if (req.method === 'POST' && url.pathname === '/complete') {
      if (this.login !== pending || pending.exchanging) {
        sendCallback(res, 400, '登录状态无效', '登录已使用或已过期。');
        return;
      }
      pending.exchanging = true;
      try {
        let raw = '';
        for await (const chunk of req) {
          raw += chunk;
          if (raw.length > 20_000) throw new Error('credential too large');
        }
        const body = JSON.parse(raw || '{}');
        const data = decryptLoginCredential(pending.state, body.credential);
        await this.acceptLoginData(data);
        res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
        res.end('{"ok":true}');
        setTimeout(() => { void this.closeLogin(pending); }, 250);
      } catch {
        sendCallback(res, 400, '登录未完成', '登录凭证无效或已过期，请返回 DSH 重试。');
        await this.closeLogin(pending);
      }
      return;
    }
    if (req.method !== 'GET' || url.pathname !== '/callback') {
      sendCallback(res, 404, '页面不存在', '请返回 DeepSeek Harness 重新发起登录。');
      return;
    }
    if (this.login !== pending || pending.exchanging || !safeStateEqual(pending.state, url.searchParams.get('state'))) {
      sendCallback(res, 400, '登录状态无效', '登录状态已过期或已使用，请返回 DeepSeek Harness 重新发起登录。');
      return;
    }
    const code = url.searchParams.get('code');
    if (!code) {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'",
        'X-Frame-Options': 'DENY',
      });
      res.end(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title> completing login</title><body><p>正在完成云电脑登录…</p><script>
        (async () => {
          try {
            const params = new URLSearchParams(location.hash.slice(1));
            const credential = params.get('credential') || '';
            history.replaceState(null, '', location.pathname + location.search);
            const response = await fetch('/complete', {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ credential }),
            });
            if (!response.ok) throw new Error('login failed');
            document.body.textContent = '飞书登录成功，可以返回 DeepSeek Harness。';
          } catch {
            document.body.textContent = '登录未完成，请返回 DeepSeek Harness 重试。';
          }
        })();
      </script></body></html>`);
      return;
    }
    pending.exchanging = true;
    try {
      const response = await this.serviceFetch('/api/auth/cli/exchange', {
        method: 'POST',
        body: JSON.stringify({ code }),
      });
      const data = await responseJson(response);
      if (!response.ok || typeof data.token !== 'string' || !data.token) {
        throw new BridgeError(response.status || 400, 'login_exchange_failed', data.error?.message || '登录码兑换失败，请重试');
      }
      await this.acceptLoginData(data);
      sendCallback(res, 200, '飞书登录成功', '你现在可以返回 DeepSeek Harness，Ark Cloud Agent 工作区将自动打开。');
      await this.closeLogin(pending);
    } catch (error) {
      const message = error instanceof BridgeError ? error.message : '登录服务连接失败，请返回 DeepSeek Harness 重试。';
      sendCallback(res, 502, '登录未完成', message);
      await this.closeLogin(pending);
    }
  }

  async acceptLoginData(data) {
    if (!data || typeof data.token !== 'string' || !data.token) {
      throw new BridgeError(400, 'login_exchange_failed', '登录响应缺少有效 token');
    }
    this.token = data.token;
    this.tokenExpiresAt = typeof data.expires_at === 'string' ? data.expires_at : null;
    this.user = data.user && typeof data.user === 'object' ? data.user : null;
    this.platformCookies = typeof data.cookies === 'string' ? data.cookies : '';
    if (typeof data.gatewayKey === 'string' && data.gatewayKey) this.gatewayKey = data.gatewayKey;
    await this.persistAuthentication();
  }

  async closeLogin(pending) {
    if (!pending) return;
    if (pending.timer) clearTimeout(pending.timer);
    if (this.login === pending) this.login = null;
    if (!pending.server.listening) return;
    await new Promise((resolve) => {
      pending.server.close(resolve);
      pending.server.closeAllConnections?.();
    });
  }

  async tasks(request) {
    if (request.method === 'POST') {
      let input;
      try { input = await request.json(); } catch { throw new BridgeError(400, 'invalid_json', '请求体必须是 JSON 对象'); }
      if (!input || typeof input !== 'object' || Array.isArray(input)) throw new BridgeError(400, 'invalid_json', '请求体必须是 JSON 对象');
      const body = {};
      for (const key of ['prompt', 'title', 'repo_url', 'ref', 'idempotency_key']) {
        if (input[key] !== undefined) body[key] = input[key];
      }
      const response = await this.serviceFetch('/api/tasks', {
        request, method: 'POST', body: JSON.stringify(body), authenticated: true,
      });
      return this.proxy(response);
    }
    const source = new URL(request.url);
    const target = this.serviceUrl('/api/tasks', { api: true });
    for (const key of ['limit', 'cursor']) {
      const value = source.searchParams.get(key);
      if (value) target.searchParams.set(key, value);
    }
    const response = await this.serviceFetch(target, { request, authenticated: true });
    return this.proxy(response);
  }

  useTaskQueryApi() {
    return Boolean(this.gatewayKey || this.platformCookies);
  }

  async task(request) {
    const id = requiredId(new URL(request.url));
    const target = this.useTaskQueryApi()
      ? this.serviceUrl('/api/tasks', { api: true })
      : this.serviceUrl(`/api/tasks/${encodeURIComponent(id)}`, { api: true });
    if (this.useTaskQueryApi()) target.searchParams.set('id', id);
    const response = await this.serviceFetch(target, { request, authenticated: true });
    return this.proxy(response);
  }

  async messages(request) {
    const source = new URL(request.url);
    const id = requiredId(source);
    let input;
    try { input = await request.json(); } catch { throw new BridgeError(400, 'invalid_json', '请求体必须是 JSON 对象'); }
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new BridgeError(400, 'invalid_json', '请求体必须是 JSON 对象');
    const body = {};
    if (input.prompt !== undefined) body.prompt = input.prompt;
    if (input.idempotency_key !== undefined) body.idempotency_key = input.idempotency_key;
    const target = this.useTaskQueryApi()
      ? this.serviceUrl('/api/tasks', { api: true })
      : this.serviceUrl(`/api/tasks/${encodeURIComponent(id)}/messages`, { api: true });
    if (this.useTaskQueryApi()) target.searchParams.set('id', id);
    const response = await this.serviceFetch(target, {
      request, method: 'POST', body: JSON.stringify(body), authenticated: true,
    });
    return this.proxy(response);
  }

  async events(request) {
    const source = new URL(request.url);
    const id = requiredId(source);
    const stream = source.searchParams.get('stream') === '1';
    const queryApi = this.useTaskQueryApi();
    const target = queryApi
      ? this.serviceUrl('/api/tasks', { api: true })
      : this.serviceUrl(`/api/tasks/${encodeURIComponent(id)}/events${stream ? '/stream' : ''}`, { api: true });
    if (queryApi) {
      target.searchParams.set('id', id);
      target.searchParams.set('action', 'events');
    }
    for (const key of ['after', 'limit']) {
      const value = source.searchParams.get(key);
      if (value && /^\d{1,15}$/.test(value)) target.searchParams.set(key, value);
    }
    const response = await this.serviceFetch(target, {
      request, authenticated: true, stream, timeout: !stream,
    });
    return this.proxy(response, stream && !queryApi);
  }

  async dispose() {
    this.lifetime.abort();
    this.token = null;
    this.user = null;
    this.platformCookies = '';
    await this.closeLogin(this.login);
  }
}
