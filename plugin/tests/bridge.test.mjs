import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import http from 'node:http';
import { readFile, lstat, access } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { ArkCloudBridge, ROUTE_PATHS } from '../src/bridge.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function listen(server) {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  return `http://127.0.0.1:${address.port}`;
}

async function close(server) {
  if (!server.listening) return;
  await new Promise((resolve) => {
    server.close(resolve);
    server.closeAllConnections?.();
  });
}

function send(res, status, value, headers = {}) {
  if (status === 302) {
    res.writeHead(status, headers);
    res.end();
    return;
  }
  const body = JSON.stringify(value);
  res.writeHead(status, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body), ...headers });
  res.end(body);
}

async function makeService() {
  const state = { token: 'test-cli-token', rejectAuth: false, createdBody: null, replyBody: null, taskRequests: 0 };
  const task = {
    id: 'task_test', title: 'Test task', prompt: 'Inspect this project', repo_url: null, ref: null,
    status: 'queued', provider: 'ark', provider_session_id: null, result_summary: null, error: null,
    created_at: '2026-12-09T06:00:00.000Z', updated_at: '2026-12-09T06:00:00.000Z',
    started_at: null, completed_at: null,
  };
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    if (req.method === 'GET' && url.pathname === '/api/health') return send(res, 200, { status: 'ok', provider: 'ark' });
    if (req.method === 'GET' && url.pathname === '/api/auth/config') return send(res, 200, { provider: 'ark', auth_mode: 'feishu', feishu_configured: true });
    if (req.method === 'GET' && url.pathname === '/auth/cli/start') {
      const redirect = new URL(url.searchParams.get('redirect_uri'));
      assert.equal(redirect.hostname, '127.0.0.1');
      assert.equal(redirect.pathname, '/callback');
      assert.ok(url.searchParams.get('state').length >= 16);
      redirect.searchParams.set('code', 'single-use-code');
      redirect.searchParams.set('state', url.searchParams.get('state'));
      return send(res, 302, null, { Location: redirect.toString() });
    }
    if (req.method === 'POST' && url.pathname === '/api/auth/cli/exchange') {
      assert.equal(req.headers['x-requested-with'], 'cloud-agent');
      let raw = '';
      for await (const chunk of req) raw += chunk;
      assert.deepEqual(JSON.parse(raw), { code: 'single-use-code' });
      return send(res, 200, {
        token: state.token,
        expires_at: '2027-01-01T00:00:00.000Z',
        user: { id: 'usr_test', name: 'Test User', avatar_url: null },
      });
    }
    if (url.pathname.startsWith('/api/')) {
      if (state.rejectAuth || req.headers.authorization !== `Bearer ${state.token}`) {
        return send(res, 401, { error: { code: 'unauthorized', message: '请先登录' } });
      }
    }
    if (req.method === 'GET' && url.pathname === '/api/me') {
      return send(res, 200, { user: { id: 'usr_test', name: 'Test User', avatar_url: null }, provider: 'ark', auth_mode: 'feishu' });
    }
    if (req.method === 'GET' && url.pathname === '/api/tasks') {
      state.taskRequests += 1;
      return send(res, 200, { tasks: [task], next_cursor: null });
    }
    if (req.method === 'POST' && url.pathname === '/api/tasks') {
      assert.equal(req.headers['x-requested-with'], 'cloud-agent');
      let raw = '';
      for await (const chunk of req) raw += chunk;
      state.createdBody = JSON.parse(raw);
      return send(res, 201, { task: { ...task, ...state.createdBody, id: 'task_test' }, idempotent_replay: false });
    }
    if (req.method === 'POST' && url.pathname === '/api/tasks/task_test/messages') {
      let raw = '';
      for await (const chunk of req) raw += chunk;
      state.replyBody = JSON.parse(raw);
      return send(res, 200, { task: { ...task, status: 'queued' } });
    }
    if (req.method === 'GET' && url.pathname === '/api/tasks/task_test') return send(res, 200, { task });
    if (req.method === 'GET' && url.pathname === '/api/tasks/task_test/events') {
      assert.equal(url.searchParams.get('after'), '0');
      return send(res, 200, {
        events: [{ id: 1, task_id: 'task_test', type: 'task.queued', message: 'Queued', payload: { provider: 'ark' }, created_at: task.created_at }],
        next_after: 1, has_more: false,
      });
    }
    if (req.method === 'GET' && url.pathname === '/api/tasks/task_test/events/stream') {
      assert.equal(req.headers.accept, 'text/event-stream');
      res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache' });
      res.end('id: 1\nevent: task-event\ndata: {"id":1,"type":"task.queued","message":"Queued"}\n\n');
      return;
    }
    return send(res, 404, { error: { code: 'not_found', message: 'Not found' } });
  });
  const origin = await listen(server);
  return { server, state, origin };
}

function routeMap(bridge) {
  return new Map(bridge.routes().map((route) => [route.path, route]));
}

function request(path, options = {}) {
  return new Request(`http://127.0.0.1:53838${path}`, options);
}

test('Host bridge completes SSO, scopes task operations, proxies events, and recovers from expiry', async (t) => {
  const service = await makeService();
  const bridge = new ArkCloudBridge(service.origin);
  t.after(async () => {
    await bridge.dispose();
    await close(service.server);
  });
  const routes = routeMap(bridge);
  assert.deepEqual([...routes.keys()].sort(), Object.values(ROUTE_PATHS).sort());

  let response = await routes.get(ROUTE_PATHS.tasks).fetch(request(ROUTE_PATHS.tasks));
  assert.equal(response.status, 401);

  response = await routes.get(ROUTE_PATHS.status).fetch(request(ROUTE_PATHS.status));
  let data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.service, 'ok');
  assert.equal(data.authenticated, false);
  assert.equal(data.feishuConfigured, true);

  response = await routes.get(ROUTE_PATHS.loginStart).fetch(request(ROUTE_PATHS.loginStart));
  data = await response.json();
  assert.equal(response.status, 200);
  assert.ok(data.url.startsWith(`${service.origin}/auth/cli/start?`));
  assert.ok(!data.url.includes(service.token));

  response = await routes.get(ROUTE_PATHS.login).fetch(request(ROUTE_PATHS.login));
  assert.equal(response.status, 302);
  const loginUrl = response.headers.get('location');
  assert.ok(loginUrl.startsWith(`${service.origin}/auth/cli/start?`));
  assert.ok(!loginUrl.includes(service.token));

  const callback = await fetch(loginUrl);
  const callbackText = await callback.text();
  assert.equal(callback.status, 200);
  assert.match(callbackText, /飞书登录成功/);
  assert.ok(!callbackText.includes(service.token));
  assert.equal(bridge.login, null);

  response = await routes.get(ROUTE_PATHS.status).fetch(request(ROUTE_PATHS.status));
  data = await response.json();
  assert.equal(data.authenticated, true);
  assert.equal(data.user.name, 'Test User');
  assert.ok(!JSON.stringify(data).includes(service.token));

  response = await routes.get(ROUTE_PATHS.tasks).fetch(request(ROUTE_PATHS.tasks));
  data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.tasks[0].id, 'task_test');

  response = await routes.get(ROUTE_PATHS.tasks).fetch(request(ROUTE_PATHS.tasks, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: 'Inspect this project', title: 'Test task', idempotency_key: 'test-key-123', extra_operation: true }),
  }));
  assert.equal(response.status, 201);
  assert.deepEqual(service.state.createdBody, { prompt: 'Inspect this project', title: 'Test task', idempotency_key: 'test-key-123' });

  response = await routes.get(ROUTE_PATHS.task).fetch(request(`${ROUTE_PATHS.task}?id=task_test`));
  data = await response.json();
  assert.equal(data.task.prompt, 'Inspect this project');

  response = await routes.get(ROUTE_PATHS.messages).fetch(request(`${ROUTE_PATHS.messages}?id=task_test`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: '继续补充说明', idempotency_key: 'reply-key-123', unexpected: true }),
  }));
  assert.equal(response.status, 200);
  assert.deepEqual(service.state.replyBody, { prompt: '继续补充说明', idempotency_key: 'reply-key-123' });

  response = await routes.get(ROUTE_PATHS.events).fetch(request(`${ROUTE_PATHS.events}?id=task_test&after=0`));
  data = await response.json();
  assert.equal(data.events[0].type, 'task.queued');

  response = await routes.get(ROUTE_PATHS.events).fetch(request(`${ROUTE_PATHS.events}?id=task_test&after=0&stream=1`));
  assert.match(response.headers.get('content-type'), /text\/event-stream/);
  assert.match(await response.text(), /event: task-event/);

  service.state.rejectAuth = true;
  response = await routes.get(ROUTE_PATHS.status).fetch(request(ROUTE_PATHS.status));
  data = await response.json();
  assert.equal(data.authenticated, false);
  response = await routes.get(ROUTE_PATHS.tasks).fetch(request(ROUTE_PATHS.tasks));
  assert.equal(response.status, 401);
});

test('Host bridge reports an unavailable service without exposing a credential', async (t) => {
  const bridge = new ArkCloudBridge('http://127.0.0.1:1');
  t.after(() => bridge.dispose());
  const route = routeMap(bridge).get(ROUTE_PATHS.status);
  const response = await route.fetch(request(ROUTE_PATHS.status));
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.equal(data.service, 'unavailable');
  assert.equal(data.authenticated, false);
  assert.ok(!('token' in data));
});

test('Host bridge preserves Miaoda base paths, sends CSRF headers, and restores durable sessions', async (t) => {
  const seen = [];
  const server = http.createServer((req, res) => {
    seen.push({
      path: req.url,
      authorization: req.headers.authorization,
      csrfHeader: req.headers['x-suda-csrf-token'],
      cookie: req.headers.cookie,
    });
    if (req.url === '/app/app_test/api/health') {
      return send(res, 200, { status: 'ok', provider: 'ark', supports_sse: false });
    }
    if (req.url === '/app/app_test/api/auth/config') {
      return send(res, 200, { provider: 'ark', auth_mode: 'feishu', feishu_configured: true, supports_sse: false });
    }
    if (req.url === '/app/app_test/api/me') {
      return send(res, 200, { user: { id: 'usr_durable', name: 'Durable User' }, provider: 'ark' });
    }
    return send(res, 404, { error: { code: 'not_found', message: 'Not found' } });
  });
  const origin = await listen(server);
  const recordKey = 'cloud-computer/feishu-cli';
  const records = new Map([[recordKey, {
    kind: 'grant',
    payload: {
      token: 'durable-token',
      expires_at: '2099-01-01T00:00:00.000Z',
      user: { id: 'usr_durable', name: 'Durable User' },
    },
  }]]);
  let deletes = 0;
  const credentials = {
    async readRecord(key) { assert.equal(key, recordKey); return records.get(key); },
    async modifyRecord() {},
    async deleteRecord(key) { deletes += 1; records.delete(key); },
  };
  const makeBridge = () => new ArkCloudBridge(`${origin}/app/app_test`, {
    credentials,
    enableCsrf: true,
  });
  const first = makeBridge();
  t.after(async () => {
    await first.dispose();
    await close(server);
  });
  let response = await routeMap(first).get(ROUTE_PATHS.status).fetch(request(ROUTE_PATHS.status));
  let data = await response.json();
  assert.equal(data.authenticated, true);
  assert.equal(data.supportsSse, false);
  assert.equal(data.user.id, 'usr_durable');
  assert.ok(seen.length >= 3);
  for (const item of seen) {
    assert.ok(item.path.startsWith('/app/app_test/api/'), item.path);
    assert.ok(item.csrfHeader.length >= 16);
    assert.equal(item.cookie, `suda-csrf-token=${item.csrfHeader}`);
  }
  assert.equal(seen.at(-1).authorization, 'Bearer durable-token');
  await first.dispose();

  const second = makeBridge();
  t.after(() => second.dispose());
  response = await routeMap(second).get(ROUTE_PATHS.status).fetch(request(ROUTE_PATHS.status));
  data = await response.json();
  assert.equal(data.authenticated, true);
  assert.equal(deletes, 0, 'dispose must not delete the durable grant');
});

test('Bridge decrypts login fragment and persists the delivered gateway key', async (t) => {
  const records = new Map();
  const credentials = {
    async readRecord(key) { return records.get(key); },
    async modifyRecord(key, mutate) {
      const next = await mutate(records.get(key));
      if (next) records.set(key, next);
      return next;
    },
    async deleteRecord(key) { records.delete(key); },
  };
  const bridge = new ArkCloudBridge('https://example.test/app/app_test', { credentials });
  t.after(() => bridge.dispose());
  const start = await routeMap(bridge).get(ROUTE_PATHS.loginStart).fetch(request(ROUTE_PATHS.loginStart));
  const startData = await start.json();
  const loginUrl = new URL(startData.url);
  const state = loginUrl.searchParams.get('state');
  const callback = new URL(loginUrl.searchParams.get('redirect_uri'));
  const key = crypto.createHash('sha256').update(state).digest();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const plaintext = Buffer.from(JSON.stringify({
    token: 'personal-session-token',
    expires_at: '2099-01-01T00:00:00.000Z',
    user: { id: 'usr_durable', name: 'Durable User' },
    gatewayKey: 'delivered-gateway-key',
  }));
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const credential = [
    'v1', iv.toString('base64url'), cipher.getAuthTag().toString('base64url'),
    ciphertext.toString('base64url'),
  ].join('.');
  const complete = await fetch(`${callback.origin}/complete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ credential }),
  });
  assert.equal(complete.status, 200);
  assert.equal(bridge.token, 'personal-session-token');
  assert.equal(bridge.gatewayKey, 'delivered-gateway-key');
  assert.equal(bridge.serviceUrl('/api/tasks', { api: true }).pathname, '/app/app_test/openapi/tasks');
  const stored = records.get('cloud-computer/feishu-cli');
  assert.equal(stored.kind, 'grant');
  assert.equal(stored.payload.gatewayKey, 'delivered-gateway-key');
  assert.equal(stored.payload.token, 'personal-session-token');
  await new Promise((resolve) => setTimeout(resolve, 400));
});

test('Host bridge preserves login and the exact create payload across a 428 and manual retry', async (t) => {
  const bodies = [];
  const authorizationUrl = 'https://example.test/lark/authorize?state=bridge';
  const server = http.createServer(async (req, res) => {
    assert.equal(req.method, 'POST');
    assert.equal(req.url, '/api/tasks');
    assert.equal(req.headers.authorization, 'Bearer still-authorized');
    assert.equal(req.headers['x-requested-with'], 'cloud-agent');
    let raw = '';
    for await (const chunk of req) raw += chunk;
    bodies.push(JSON.parse(raw));
    if (bodies.length === 1) {
      return send(res, 428, { error: {
        code: 'lark_authorization_required',
        message: 'Feishu authorization required',
        details: JSON.stringify({ authorization_url: authorizationUrl }),
      } });
    }
    return send(res, 201, { task: { id: 'task-after-authorization', ...bodies[1], status: 'queued' } });
  });
  const origin = await listen(server);
  let deletes = 0;
  const credentials = {
    async readRecord() {
      return { kind: 'grant', payload: { token: 'still-authorized', user: { id: 'usr_test' } } };
    },
    async modifyRecord() {},
    async deleteRecord() { deletes += 1; },
  };
  const bridge = new ArkCloudBridge(origin, { credentials });
  t.after(async () => {
    await bridge.dispose();
    await close(server);
  });
  const route = routeMap(bridge).get(ROUTE_PATHS.tasks);
  const payload = { prompt: 'Keep this draft', title: 'Same payload', idempotency_key: 'same-create-key' };
  const create = () => route.fetch(request(ROUTE_PATHS.tasks, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }));

  let response = await create();
  assert.equal(response.status, 428);
  const error = await response.json();
  assert.equal(error.error.code, 'lark_authorization_required');
  assert.equal(JSON.parse(error.error.details).authorization_url, authorizationUrl);
  assert.equal(bridge.token, 'still-authorized', '428 must not clear the cloud-computer session');
  assert.equal(bridge.user.id, 'usr_test');
  assert.equal(deletes, 0, '428 must not delete the durable login credential');
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(bodies.length, 1, 'the bridge must not automatically retry task creation');

  response = await create();
  assert.equal(response.status, 201);
  const created = await response.json();
  assert.equal(created.task.id, 'task-after-authorization');
  assert.deepEqual(bodies, [payload, payload], 'manual retry keeps the same draft fields and idempotency key');
  assert.equal(bridge.token, 'still-authorized');
  assert.equal(deletes, 0);
});

test('Package manifest, patch, resources, and built entries satisfy bundle constraints', async () => {
  const manifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  const packageName = '@dsh-local/view-71f7db8a-23bc-4a29-b6b8-41209df6786b';
  assert.equal(manifest.name, packageName);
  assert.equal(manifest.version, '3.2.0');
  assert.equal(manifest.engines.dsh, '^0.3.0-rc.1');
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml');
  assert.equal(manifest.exports['.'], './index.js');
  assert.equal(manifest.exports['./client'], './client.js');

  const patch = await readFile(path.join(root, 'cordis.patch.yml'), 'utf8');
  assert.ok(!/(^|\s)(group|groups|alias|include):/m.test(patch));
  const insertedIds = [...patch.matchAll(/id:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]);
  assert.deepEqual(insertedIds, [`${packageName}:host`]);
  assert.ok(patch.includes(`name: '${packageName}'`));

  for (const file of ['index.js', 'client.js', 'src/bridge.js', 'icon.svg', 'locale/zh.json', 'locale/en.json', 'docs/DETAIL.md']) {
    await access(path.join(root, file));
    assert.equal((await lstat(path.join(root, file))).isSymbolicLink(), false, `${file} must not be a symlink`);
  }
  assert.equal(await readFile(path.join(root, 'client.js'), 'utf8'), await readFile(path.join(root, 'src/client.js'), 'utf8'));
  const client = await readFile(path.join(root, 'client.js'), 'utf8');
  assert.ok(client.includes(`id: '${packageName}'`));
  assert.ok(client.includes("require('react')"));
  assert.ok(!/require\(['"]@deepseek-ai\//.test(client));
  assert.ok(!/<iframe|document\.body\.append|createPortal/.test(client));
  assert.ok(!/:global\(/.test(client));
  assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(client.match(/const STYLE = `([\s\S]*?)`;\n\n    class ApiError/)[1]));
  for (const [locale, title, detail] of [
    ['zh', '云电脑', 'docs/DETAIL.zh.md'],
    ['en', 'Cloud Computer', 'docs/DETAIL.md'],
  ]) {
    const data = JSON.parse(await readFile(path.join(root, `locale/${locale}.json`), 'utf8'));
    assert.equal(data.meta.title, title);
    assert.ok(data.meta.description.length > 30);
    assert.equal(data.meta.detail, detail);
  }
});
