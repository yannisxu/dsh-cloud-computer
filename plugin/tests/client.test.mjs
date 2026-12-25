import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packageName = '@dsh-local/view-71f7db8a-23bc-4a29-b6b8-41209df6786b';

test('Client entry registers matching sidebar/main panels and leaves only its own selection', async () => {
  const source = await readFile(path.join(root, 'client.js'), 'utf8');
  let declaration;
  const window = {
    __ModuleLoader__: {
      load(value) { declaration = value; },
    },
  };
  vm.runInNewContext(source, { window, console, URL, URLSearchParams, Headers, Request, Response, fetch });
  assert.equal(declaration.id, packageName);
  const React = {
    createElement() { return {}; },
    useCallback() {}, useEffect() {}, useMemo() {}, useRef() {}, useState() {},
  };
  const plugin = declaration.factory((name) => {
    assert.equal(name, 'react');
    return React;
  });
  assert.deepEqual([...plugin.inject].sort(), ['layout', 'locale', 'slots']);

  const registrations = [];
  const dictionaries = {};
  const cleanups = [];
  const selections = [];
  let activePanelId = null;
  const ctx = {
    locale: {
      register(namespace, values) { dictionaries[namespace] = values; return () => {}; },
      bind() { return (key) => key; },
    },
    slots: {
      inject(owner, register) { return register(); },
      register(options, component) {
        registrations.push({ options, component });
        return () => {};
      },
    },
    layout: {
      panelInfo: { getSnapshot: () => ({ activePanelId }) },
      selectPanel(id) { selections.push(id); activePanelId = id; },
    },
    effect(callback) { const cleanup = callback(); cleanups.push(cleanup); return cleanup; },
  };
  plugin.apply(ctx);
  assert.deepEqual(Object.keys(dictionaries), ['arkCloudAgent']);
  assert.deepEqual(Object.keys(dictionaries.arkCloudAgent.zh).sort(), Object.keys(dictionaries.arkCloudAgent.en).sort());
  const main = registrations.find(({ options }) => options.name === 'main');
  const sidebar = registrations.find(({ options }) => options.name === 'sidebar.panellist');
  assert.equal(main.options.key, `${packageName}:workspace`);
  assert.equal(sidebar.options.id, main.options.key);
  assert.equal(sidebar.options.label(), 'panelTitle');
  assert.equal(typeof main.component, 'function');
  assert.equal(typeof sidebar.component, 'function');

  activePanelId = 'another-plugin:panel';
  for (const cleanup of cleanups.reverse()) await cleanup();
  assert.deepEqual(selections, [], 'unrelated selected panel must be preserved');

  selections.length = 0;
  activePanelId = `${packageName}:workspace`;
  for (const cleanup of cleanups.reverse()) await cleanup();
  assert.deepEqual(selections, [null], 'owned selected panel returns to conversation');
});

test('Header button and Cmd/Ctrl+R remount the complete workspace session', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  assert.match(source, /function Workspace\(props\)/);
  assert.match(source, /const \[revision, setRevision\] = useState\(0\)/);
  assert.match(source, /const restart = useCallback\(\(\) => setRevision\(\(value\) => value \+ 1\), \[\]\)/);
  assert.match(source, /h\(ChatWorkspace, \{ \.\.\.props, key: revision, onRestart: restart \}\)/);
  assert.match(source, /function ChatWorkspace\(\{ t, onClose, onRestart \}\)/);
  assert.match(source, /'data-ark-refresh': 'workspace'/);
  assert.match(source, /onClick: onRestart/);
  assert.match(source, /event\.preventDefault\(\)/);
  assert.match(source, /event\.stopPropagation\(\)/);
  assert.match(source, /onRestart\(\)/);
  assert.match(source, /window\.addEventListener\('keydown', onKeyDown, true\)/);
  assert.match(source, /window\.removeEventListener\('keydown', onKeyDown, true\)/);
  assert.doesNotMatch(source, /const refreshWorkspace = useCallback/);
  assert.doesNotMatch(source, /location\.reload|window\.location\.replace/);
});

test('Default chat view is friendly and raw diagnostics stay inside Technical details', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  assert.match(source, /function ChatConversation/);
  assert.match(source, /function TechnicalDetails\(\{ task, events, streamStatus, t \}\)/);
  assert.match(source, /h\(ChatComposer/);
  assert.match(source, /h\(TechnicalDetails, \{ task, events, streamStatus, t \}\)/);
  const technical = source.match(/function TechnicalDetails[\s\S]*?function eventText/)[0];
  assert.match(technical, /className: 'ark-technical'/);
  assert.match(technical, /h\(EventTimeline, \{ events, task, streamStatus, t \}\)/);
  assert.match(technical, /task\.provider_session_id/);
  assert.match(technical, /payloadText\(task\.error\)/);
  assert.doesNotMatch(source, /className: 'ark-provider'/);
  assert.doesNotMatch(source, /function CreateTaskDialog|function OldWorkspaceSession/);
});

test('Natural chat uses one composer for new sessions and same-session replies', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  assert.match(source, /messages: '\/api\/ark-cloud-agent\/messages'/);
  assert.match(source, /function ChatComposer/);
  assert.match(source, /function ChatConversation/);
  assert.match(source, /function ChatWorkspace/);
  assert.match(source, /event\.key === 'Enter' && !event\.shiftKey/);
  assert.match(source, /\$\{API\.messages\}\?id=\$\{encodeURIComponent\(submittedFromId\)\}/);
  assert.match(source, /const isReply = Boolean\(submittedFromId\)/);
  assert.match(source, /selectedIdRef\.current === submittedFromId/);
  assert.match(source, /h\(ChatComposer, \{ draft, setDraft, onSend: sendChatMessage/);
  assert.match(source, /h\('main', \{ className: 'ark-chat-shell' \}/);
});

test('Chat projection preserves multiple user and Agent turns without Trace noise', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const match = source.match(/function eventText[\s\S]*?\n    function ChatConversation/);
  assert.ok(match);
  const functionSource = match[0].replace(/\n    function ChatConversation$/, '');
  const { chatMessages } = vm.runInNewContext(`(function(){${functionSource};return {chatMessages};})()`);
  const messages = chatMessages(
    { id: 'task-1', prompt: '第一轮', result_summary: '回复二' },
    [
      { id: 1, type: 'user.message', payload: { content: [{ type: 'text', text: '第一轮' }] } },
      { id: 2, type: 'agent.message', message: '回复一' },
      { id: 3, type: 'agent.tool_use', message: '内部工具' },
      { id: 4, type: 'user.message', payload: { content: [{ type: 'text', text: '第二轮' }] } },
      { id: 5, type: 'agent.message', message: '回复二' },
    ],
  );
  assert.deepEqual(JSON.parse(JSON.stringify(messages.map(({ role, text }) => [role, text]))), [
    ['user', '第一轮'], ['agent', '回复一'], ['user', '第二轮'], ['agent', '回复二'],
  ]);
});

test('Workspace restart changes the session key so React unmounts all child effects', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  let declaration;
  const window = { __ModuleLoader__: { load(value) { declaration = value; } } };
  let revision;
  const React = {
    createElement(type, props, ...children) { return { type, props: props || {}, children }; },
    useState(initial) {
      if (revision === undefined) revision = initial;
      return [revision, (update) => { revision = typeof update === 'function' ? update(revision) : update; }];
    },
    useCallback(callback) { return callback; },
    useEffect() {}, useMemo() {}, useRef() {},
  };
  vm.runInNewContext(source, { window, console, URL, URLSearchParams, Headers, Request, Response, fetch });
  const plugin = declaration.factory(() => React);
  let WorkspaceComponent;
  const ctx = {
    locale: { register() { return () => {}; }, bind() { return (key) => key; } },
    slots: {
      inject(_owner, register) { return register(); },
      register(options, component) { if (options.name === 'main') WorkspaceComponent = component; return () => {}; },
    },
    layout: { panelInfo: { getSnapshot: () => ({ activePanelId: null }) }, selectPanel() {} },
    effect(callback) { return callback(); },
  };
  plugin.apply(ctx);
  const first = WorkspaceComponent({ t: (key) => key, onClose() {} });
  assert.equal(first.props.key, 0);
  assert.equal(typeof first.props.onRestart, 'function');
  first.props.onRestart();
  const second = WorkspaceComponent({ t: (key) => key, onClose() {} });
  assert.equal(second.props.key, 1);
  assert.equal(second.type, first.type);
});

test('Diagnostic formatter preserves object, string, Error, and empty values', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const match = source.match(/function payloadText[\s\S]*?\n    }\n\n    function traceDuration/);
  assert.ok(match);
  const functionSource = match[0].replace(/\n    function traceDuration$/, '');
  const format = vm.runInNewContext(`(${functionSource})`);
  assert.equal(format({ code: 'failed', message: 'Trace detail' }), '{\n  "code": "failed",\n  "message": "Trace detail"\n}');
  assert.equal(format('plain error'), 'plain error');
  assert.match(format(new Error('boom')), /Error: boom/);
  assert.equal(format(null), '');
  assert.equal(format(''), '');
  assert.equal(format(undefined), '');
});

function memoryStorage() {
  const data = new Map();
  return {
    data,
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); },
    removeItem(key) { data.delete(key); },
  };
}

function plain(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadWorkspaceHelpers(source, innerWidth = 1000) {
  const match = source.match(/const HISTORY_BREAKPOINT[\s\S]*?(?=\n    const ICONS =)/);
  assert.ok(match, 'workspace UI helpers should exist');
  const window = { innerWidth };
  return vm.runInNewContext(`(function(){${match[0]};return {
    historyIsNarrow, normalizeSelectedId, workspaceUserId, workspaceUiKey,
    readWorkspaceUiState, writeWorkspaceUiState, resolveHistoryOpen,
    historyOpenAfterNavigation, supportsServerSse, isMissingTaskError,
  };})()`, { window });
}

test('Workspace UI persistence is user-scoped and contains only selection and history state', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const helpers = loadWorkspaceHelpers(source);
  const storage = memoryStorage();

  assert.equal(helpers.workspaceUserId({ id: 0 }), '0');
  assert.equal(helpers.workspaceUserId({ id: 'user-1' }), 'user-1');
  assert.equal(helpers.workspaceUserId({ user_id: 'user-2' }), 'user-2');
  assert.equal(helpers.workspaceUserId({}), null);

  helpers.writeWorkspaceUiState('user-1', { selectedId: 'task-1', historyOpen: true }, storage);
  helpers.writeWorkspaceUiState('user-2', { selectedId: 'task-2', historyOpen: false }, storage);
  assert.deepEqual(plain(helpers.readWorkspaceUiState('user-1', storage)), { selectedId: 'task-1', historyOpen: true });
  assert.deepEqual(plain(helpers.readWorkspaceUiState('user-2', storage)), { selectedId: 'task-2', historyOpen: false });

  helpers.writeWorkspaceUiState('user-1', { selectedId: null }, storage);
  assert.deepEqual(plain(helpers.readWorkspaceUiState('user-1', storage)), { selectedId: null, historyOpen: true });
  const serialized = [...storage.data.values()].join('\n');
  assert.match(serialized, /"selectedId":null/);
  assert.match(serialized, /"historyOpen":true/);
  assert.doesNotMatch(serialized, /currentTask|events|tasks|prompt|result_summary/);
  assert.match(helpers.workspaceUiKey('user-1'), /user-1/);

  helpers.writeWorkspaceUiState('user-1', { selectedId: { bad: true }, historyOpen: 'yes' }, storage);
  assert.deepEqual(plain(helpers.readWorkspaceUiState('user-1', storage)), { selectedId: null, historyOpen: true });
  helpers.writeWorkspaceUiState('user-1', { selectedId: 'x'.repeat(257) }, storage);
  assert.equal(helpers.readWorkspaceUiState('user-1', storage).selectedId, null);
  assert.equal(helpers.normalizeSelectedId(42), '42');
  assert.equal(helpers.normalizeSelectedId('  task-42  '), 'task-42');
  assert.equal(helpers.normalizeSelectedId(''), null);
});

test('History breakpoint, navigation, restore, SSE, and missing-task decisions are exact', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const narrow = loadWorkspaceHelpers(source, 800);
  const desktop = loadWorkspaceHelpers(source, 801);
  assert.equal(narrow.historyIsNarrow(), true);
  assert.equal(desktop.historyIsNarrow(), false);

  assert.deepEqual(plain(desktop.resolveHistoryOpen(false, false)), { preference: false, open: false });
  assert.deepEqual(plain(desktop.resolveHistoryOpen(true, false)), { preference: true, open: true });
  assert.deepEqual(plain(desktop.resolveHistoryOpen(null, false)), { preference: true, open: true });
  assert.deepEqual(plain(narrow.resolveHistoryOpen(true, true)), { preference: true, open: false });
  assert.equal(desktop.historyOpenAfterNavigation(false, true), true);
  assert.equal(desktop.historyOpenAfterNavigation(false, false), false);
  assert.equal(narrow.historyOpenAfterNavigation(true, true), false);

  assert.equal(desktop.supportsServerSse({ supportsSse: true }), true);
  for (const value of [undefined, false, 'true', 1, null]) {
    assert.equal(desktop.supportsServerSse({ supportsSse: value }), false);
  }
  assert.equal(desktop.isMissingTaskError({ status: 404 }), true);
  assert.equal(desktop.isMissingTaskError({ status: 400, data: { error: { code: 'invalid_task_id' } } }), true);
  assert.equal(desktop.isMissingTaskError({ status: 400 }), false);
  assert.equal(desktop.isMissingTaskError({ status: 401 }), false);
});

function walkElements(node, visit) {
  if (Array.isArray(node)) {
    for (const child of node) walkElements(child, visit);
    return;
  }
  if (!node || typeof node !== 'object' || !node.type) return;
  visit(node);
  for (const child of node.children || []) walkElements(child, visit);
}

function storedWorkspaceState(storage, userId) {
  const key = [...storage.data.keys()].find((candidate) => candidate.includes(encodeURIComponent(userId)));
  return key ? JSON.parse(storage.data.get(key)) : null;
}

function isHistoryItem(element) {
  return String(element.props.className || '').includes('ark-history-item');
}

async function mountChatWorkspace(source, options = {}) {
  const storage = options.storage || memoryStorage();
  const intervals = new Map();
  const timeouts = new Map();
  const listeners = new Map();
  const eventSources = [];
  const calls = [];
  const state = {
    status: { service: 'ok', authenticated: true, user: { id: 'user-1', name: 'User' }, supportsSse: false },
    tasks: [{ id: 'task-1', title: 'Conversation one', prompt: 'Hello', status: 'succeeded', updated_at: '2026-12-16T00:00:00Z' }],
    task: { id: 'task-1', title: 'Conversation one', prompt: 'Hello', status: 'succeeded' },
    taskStatus: 200,
    eventsStatus: 200,
    createBodies: [],
    createResponse: null,
    ...options.state,
  };
  let nextTimer = 1;

  const jsonResponse = (data, status = 200) => new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

  const fetchImpl = async (input, init = {}) => {
    const url = new URL(String(input), 'http://localhost');
    calls.push({ path: url.pathname, query: url.searchParams, init });
    if (url.pathname === '/api/ark-cloud-agent/status') {
      const status = typeof state.status === 'function' ? await state.status() : state.status;
      return jsonResponse(status);
    }
    if (url.pathname === '/api/ark-cloud-agent/tasks') {
      if (init.method === 'POST') {
        const body = JSON.parse(init.body);
        state.createBodies.push(body);
        const response = typeof state.createResponse === 'function'
          ? await state.createResponse(body, state.createBodies.length)
          : state.createResponse;
        const result = response || {
          status: 201,
          body: { task: { id: `created-task-${state.createBodies.length}`, ...body, status: 'queued' } },
        };
        if (result.status >= 200 && result.status < 300 && result.body?.task) state.task = result.body.task;
        return jsonResponse(result.body, result.status);
      }
      return jsonResponse({ tasks: state.tasks, next_cursor: null });
    }
    if (url.pathname === '/api/ark-cloud-agent/task') {
      if (state.taskStatus !== 200) {
        return jsonResponse({ error: { code: state.taskStatus === 404 ? 'not_found' : 'unauthorized', message: 'task error' } }, state.taskStatus);
      }
      return jsonResponse({ task: state.task });
    }
    if (url.pathname === '/api/ark-cloud-agent/events') {
      if (state.eventsStatus !== 200) return jsonResponse({ error: { message: 'events error' } }, state.eventsStatus);
      return jsonResponse({ events: [], has_more: false, next_after: 0 });
    }
    return jsonResponse({ error: { message: `unexpected ${url.pathname}` } }, 404);
  };

  class FakeEventSource {
    constructor(url, options) {
      this.url = url;
      this.options = options;
      this.closed = false;
      this.listeners = new Map();
      eventSources.push(this);
    }
    addEventListener(name, callback) { this.listeners.set(name, callback); }
    close() { this.closed = true; }
  }

  const window = {
    innerWidth: options.innerWidth ?? 1000,
    localStorage: storage,
    EventSource: FakeEventSource,
    crypto: { randomUUID: options.randomUUID || (() => 'test-idempotency-key') },
    addEventListener(type, callback) {
      const values = listeners.get(type) || [];
      values.push(callback);
      listeners.set(type, values);
    },
    removeEventListener(type, callback) {
      listeners.set(type, (listeners.get(type) || []).filter((value) => value !== callback));
    },
    setInterval(callback, delay) {
      const id = nextTimer++;
      intervals.set(id, { callback, delay });
      return id;
    },
    clearInterval(id) { intervals.delete(id); },
    setTimeout(callback, delay) {
      const id = nextTimer++;
      timeouts.set(id, { callback, delay });
      return id;
    },
    clearTimeout(id) { timeouts.delete(id); },
    open() { return null; },
  };
  const document = { hidden: false };
  const context = {
    window, document, console, URL, URLSearchParams, Headers, Request, Response,
    fetch: fetchImpl, AbortController, setTimeout, clearTimeout, setInterval, clearInterval,
  };

  let declaration;
  window.__ModuleLoader__ = { load(value) { declaration = value; } };
  vm.runInNewContext(source, context);

  let currentRenderer = null;
  const react = {
    createElement(type, props, ...children) { return { type, props: props || {}, children }; },
    useState(initial) {
      const renderer = currentRenderer;
      const index = renderer.index++;
      if (!renderer.hooks[index]) {
        renderer.hooks[index] = {
          kind: 'state',
          value: typeof initial === 'function' ? initial() : initial,
        };
      }
      const hook = renderer.hooks[index];
      const setValue = (update) => {
        const next = typeof update === 'function' ? update(hook.value) : update;
        if (!Object.is(next, hook.value)) {
          hook.value = next;
          renderer.dirty = true;
        }
      };
      return [hook.value, setValue];
    },
    useRef(initial) {
      const renderer = currentRenderer;
      const index = renderer.index++;
      if (!renderer.hooks[index]) renderer.hooks[index] = { kind: 'ref', value: { current: initial } };
      return renderer.hooks[index].value;
    },
    useCallback(callback, deps) {
      const renderer = currentRenderer;
      const index = renderer.index++;
      const previous = renderer.hooks[index];
      if (!previous || !depsEqual(previous.deps, deps)) renderer.hooks[index] = { kind: 'callback', callback, deps };
      return renderer.hooks[index].callback;
    },
    useMemo(callback, deps) {
      const renderer = currentRenderer;
      const index = renderer.index++;
      const previous = renderer.hooks[index];
      if (!previous || !depsEqual(previous.deps, deps)) renderer.hooks[index] = { kind: 'memo', value: callback(), deps };
      return renderer.hooks[index].value;
    },
    useEffect(callback, deps) {
      const renderer = currentRenderer;
      const index = renderer.index++;
      if (!renderer.hooks[index]) renderer.hooks[index] = { kind: 'effect', deps: undefined, cleanup: null };
      renderer.hooks[index].pending = callback;
      renderer.hooks[index].nextDeps = deps;
    },
  };

  function depsEqual(left, right) {
    return Array.isArray(left) && Array.isArray(right)
      && left.length === right.length && left.every((value, index) => Object.is(value, right[index]));
  }

  const plugin = declaration.factory((name) => {
    assert.equal(name, 'react');
    return react;
  });
  let Workspace;
  const ctx = {
    locale: { register() { return () => {}; }, bind() { return (key) => key; } },
    slots: {
      inject(_owner, register) { return register(); },
      register(options, component) { if (options.name === 'main') Workspace = component; return () => {}; },
    },
    layout: { panelInfo: { getSnapshot: () => ({ activePanelId: null }) }, selectPanel() {} },
    effect(callback) { return callback(); },
  };
  plugin.apply(ctx);

  const props = { t: (key) => key, onClose() {}, onRestart() {} };
  currentRenderer = { hooks: [], index: 0, dirty: false };
  const workspaceElement = Workspace(props);
  currentRenderer = null;
  const ChatWorkspace = workspaceElement.type;

  const renderer = { hooks: [], index: 0, dirty: false, element: null, unmounted: false };
  function renderOnce() {
    renderer.dirty = false;
    renderer.index = 0;
    currentRenderer = renderer;
    renderer.element = ChatWorkspace(props);
    currentRenderer = null;
    for (const hook of renderer.hooks) {
      if (hook.kind !== 'effect' || !hook.pending) continue;
      const changed = !hook.initialized || !depsEqual(hook.deps, hook.nextDeps);
      if (changed) {
        if (hook.cleanup) hook.cleanup();
        const cleanup = hook.pending();
        hook.cleanup = typeof cleanup === 'function' ? cleanup : null;
        hook.deps = hook.nextDeps;
        hook.initialized = true;
      }
      hook.pending = null;
      hook.nextDeps = undefined;
    }
  }
  function flush() {
    let rounds = 0;
    do {
      renderOnce();
      rounds += 1;
      assert.ok(rounds < 40, 'component should settle without an effect loop');
    } while (renderer.dirty);
    return renderer.element;
  }
  async function waitFor(predicate, label = 'condition') {
    for (let attempt = 0; attempt < 80; attempt += 1) {
      await new Promise((resolve) => setImmediate(resolve));
      flush();
      if (predicate()) return;
    }
    assert.fail(`timed out waiting for ${label}`);
  }
  function findAll(predicate) {
    const found = [];
    walkElements(renderer.element, (element) => { if (predicate(element)) found.push(element); });
    return found;
  }
  function find(predicate) { return findAll(predicate)[0]; }
  function click(predicate) {
    const element = find(predicate);
    assert.ok(element, 'expected click target');
    element.props.onClick({ preventDefault() {}, stopPropagation() {} });
    flush();
    return element;
  }
  flush();
  return {
    state, storage, calls, eventSources, intervals, timeouts, listeners, renderer, window,
    flush, waitFor, find, findAll, click,
    composer: () => find((element) => element.type?.name === 'ChatComposer'),
    createCalls: () => calls.filter((call) => call.path === '/api/ark-cloud-agent/tasks' && call.init.method === 'POST'),
    historyOpen: () => Boolean(find((element) => element.props.className === 'ark-history')),
    historyItems: () => findAll(isHistoryItem),
    chat: () => find((element) => element.type?.name === 'ChatConversation'),
    taskCalls: () => calls.filter((call) => call.path === '/api/ark-cloud-agent/task'),
    eventsCalls: () => calls.filter((call) => call.path === '/api/ark-cloud-agent/events'),
    stored: (userId = 'user-1') => storedWorkspaceState(storage, userId),
    stateValue: (index) => renderer.hooks[index]?.value,
    unmount() {
      for (const hook of [...renderer.hooks].reverse()) {
        if (hook.kind === 'effect' && hook.cleanup) hook.cleanup();
      }
      renderer.unmounted = true;
    },
  };
}

test('Desktop history stays open across selection/new chat and explicit preference survives remount', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const storage = memoryStorage();
  const first = await mountChatWorkspace(source, { storage, innerWidth: 1000 });
  await first.waitFor(() => first.historyItems().length === 1, 'task list');
  assert.equal(first.historyOpen(), true);
  const historyButton = () => first.find((element) => element.type === 'button' && element.props['aria-label'] === 'history');
  assert.equal(historyButton(), undefined, 'expanded history should not duplicate its toggle in the header');

  first.click(isHistoryItem);
  await first.waitFor(() => first.stored()?.selectedId === 'task-1', 'selected id persistence');
  assert.equal(first.historyOpen(), true, 'selecting a desktop conversation keeps history open');

  first.click((element) => element.props['aria-label'] === 'newChat');
  assert.equal(first.historyOpen(), true, 'new chat keeps desktop history open');
  assert.equal(first.stored().selectedId, null);

  first.click((element) => element.props['aria-label'] === 'closeHistory');
  assert.equal(first.historyOpen(), false);
  assert.equal(first.stored().historyOpen, false);
  assert.ok(historyButton(), 'collapsed history should expose its header toggle');
  first.click((element) => element.type === 'button' && element.props['aria-label'] === 'history');
  assert.equal(first.historyOpen(), true);
  assert.equal(historyButton(), undefined);

  first.click(isHistoryItem);
  await first.waitFor(() => first.taskCalls().length > 0, 'task detail');
  first.unmount();

  const second = await mountChatWorkspace(source, { storage, innerWidth: 1000 });
  await second.waitFor(() => second.chat()?.props.task?.id === 'task-1', 'restored task detail');
  assert.equal(second.historyOpen(), true);
  assert.equal(second.stored().selectedId, 'task-1');
  assert.equal(second.chat().props.task.id, 'task-1');
  second.unmount();
});

test('Cloud Computer brand returns to a new chat and account groups user with connection state', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const workspace = await mountChatWorkspace(source, { innerWidth: 1000 });
  await workspace.waitFor(() => workspace.historyItems().length === 1, 'task list');

  workspace.click(isHistoryItem);
  await workspace.waitFor(() => workspace.stored()?.selectedId === 'task-1', 'selected conversation');
  workspace.click((element) => element.props['data-ark-brand'] === 'home');
  assert.equal(workspace.stored().selectedId, null);
  assert.equal(workspace.chat().props.task, null);

  const account = workspace.find((element) => String(element.props.className || '').includes('ark-account'));
  assert.ok(account, 'account cluster should exist');
  assert.equal(account.props.role, 'group');
  assert.match(account.props['aria-label'], /User.*serviceOk/);
  assert.ok(account.children.some((child) => child?.props?.className === 'ark-user-name ark-account-name'));
  assert.ok(account.children.some((child) => child?.props?.className === 'ark-service'));
  workspace.unmount();
});

test('Narrow history defaults closed and closes only after navigation, despite stored desktop preference', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const storage = memoryStorage();
  const helpers = loadWorkspaceHelpers(source, 800);
  storage.setItem(helpers.workspaceUiKey('user-1'), JSON.stringify({ selectedId: 'task-1', historyOpen: true }));
  const workspace = await mountChatWorkspace(source, { storage, innerWidth: 800 });
  await workspace.waitFor(() => workspace.historyItems().length === 1 || workspace.taskCalls().length > 0, 'ready workspace');
  assert.equal(workspace.historyOpen(), false);

  assert.ok(workspace.find((element) => element.type === 'button' && element.props['aria-label'] === 'history'));
  workspace.click((element) => element.props['aria-label'] === 'history');
  assert.equal(workspace.historyOpen(), true);
  await workspace.waitFor(() => workspace.historyItems().length === 1, 'visible task items');
  workspace.click(isHistoryItem);
  assert.equal(workspace.historyOpen(), false);
  assert.equal(workspace.stored().historyOpen, true, 'automatic drawer close does not overwrite explicit preference');

  workspace.click((element) => element.props['aria-label'] === 'history');
  assert.equal(workspace.historyOpen(), true);
  workspace.click((element) => element.props['aria-label'] === 'newChat');
  assert.equal(workspace.historyOpen(), false);
  workspace.unmount();
});

test('404 clears the restored selection once and 401 preserves storage while clearing memory', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const storage = memoryStorage();
  const helpers = loadWorkspaceHelpers(source);
  storage.setItem(helpers.workspaceUiKey('user-1'), JSON.stringify({ selectedId: 'missing-task', historyOpen: true }));
  const missing = await mountChatWorkspace(source, {
    storage,
    state: { task: { id: 'missing-task' }, taskStatus: 404 },
  });
  await missing.waitFor(() => missing.stored()?.selectedId === null, '404 selection cleanup');
  await missing.waitFor(() => missing.chat()?.props.task === null, 'new conversation after 404');
  assert.equal(missing.taskCalls().length, 1);
  assert.equal(missing.intervals instanceof Map, true);
  assert.equal([...missing.intervals.values()].some(({ delay }) => delay === 3000), false, 'detail polling is cleaned up');
  await new Promise((resolve) => setImmediate(resolve));
  missing.flush();
  assert.equal(missing.taskCalls().length, 1, 'no repeated detail requests after invalidation');
  missing.unmount();

  const invalidStorage = memoryStorage();
  invalidStorage.setItem(helpers.workspaceUiKey('user-1'), JSON.stringify({ selectedId: { bad: true }, historyOpen: true }));
  const invalid = await mountChatWorkspace(source, { storage: invalidStorage });
  await invalid.waitFor(() => invalid.historyItems().length === 1, 'task list with malformed saved id');
  assert.equal(invalid.taskCalls().length, 0, 'malformed saved id is cleared without a detail request');
  assert.equal(invalid.stored().selectedId, null);
  invalid.unmount();

  const unauthorizedStorage = memoryStorage();
  unauthorizedStorage.setItem(helpers.workspaceUiKey('user-1'), JSON.stringify({ selectedId: 'task-1', historyOpen: true }));
  const unauthorized = await mountChatWorkspace(source, {
    storage: unauthorizedStorage,
    state: { taskStatus: 401, eventsStatus: 200 },
  });
  await unauthorized.waitFor(() => unauthorized.find((element) => element.props.className === 'ark-login'), 'login phase');
  assert.deepEqual(plain(unauthorized.stored('user-1')), { selectedId: 'task-1', historyOpen: true });
  assert.deepEqual(plain(unauthorized.stateValue(5)), [], 'tasks are cleared from memory');
  assert.equal(unauthorized.stateValue(11), null, 'selected id is cleared from memory');
  assert.equal(unauthorized.stateValue(13), null, 'current task is cleared from memory');
  assert.deepEqual(plain(unauthorized.stateValue(14)), [], 'events are cleared from memory');

  unauthorized.state.taskStatus = 200;
  const statusTimer = [...unauthorized.intervals.entries()].find(([, value]) => value.delay === 30000);
  assert.ok(statusTimer);
  statusTimer[1].callback();
  await unauthorized.waitFor(() => unauthorized.taskCalls().length > 0 && unauthorized.chat()?.props.task?.id === 'task-1', 'restore after re-authentication');
  assert.equal(unauthorized.stored().selectedId, 'task-1');
  unauthorized.unmount();
});

test('EventSource is created only for explicit supportsSse true and otherwise polls', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const storage = memoryStorage();
  const helpers = loadWorkspaceHelpers(source);
  storage.setItem(helpers.workspaceUiKey('user-1'), JSON.stringify({ selectedId: 'task-1', historyOpen: true }));

  const polling = await mountChatWorkspace(source, { storage, state: { status: { service: 'ok', authenticated: true, user: { id: 'user-1' } } } });
  await polling.waitFor(() => polling.eventsCalls().length > 0 && polling.chat()?.props.streamStatus === 'polling', 'polling status');
  assert.equal(polling.eventSources.length, 0);
  polling.unmount();

  const sse = await mountChatWorkspace(source, {
    storage,
    state: { status: { service: 'ok', authenticated: true, user: { id: 'user-1' }, supportsSse: true } },
  });
  await sse.waitFor(() => sse.eventSources.length === 1, 'EventSource creation');
  assert.match(sse.eventSources[0].url, /stream=1/);
  sse.eventSources[0].onopen();
  sse.flush();
  assert.equal(sse.chat().props.streamStatus, 'live');
  sse.unmount();
});

function renderChatError(workspace) {
  const notice = workspace.find((element) => element.type?.name === 'ErrorNotice');
  return notice ? notice.type(notice.props) : null;
}

function findRendered(root, predicate) {
  let result;
  walkElements(root, (element) => { if (!result && predicate(element)) result = element; });
  return result;
}

test('428 keeps login, draft and idempotency key, then only the manual action retries successfully', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const authorizationUrl = 'https://example.test/lark/authorize?state=safe';
  let uuid = 0;
  const workspace = await mountChatWorkspace(source, {
    randomUUID: () => `idempotency-${++uuid}`,
    state: {
      createResponse(_body, attempt) {
        if (attempt === 1) {
          return {
            status: 428,
            body: { error: {
              code: 'lark_authorization_required',
              message: 'backend authorization detail',
              details: JSON.stringify({ authorization_url: authorizationUrl }),
            } },
          };
        }
        return {
          status: 201,
          body: { task: {
            id: 'task-after-authorization', title: 'Authorized task', prompt: 'Preserve this exact draft',
            status: 'queued', created_at: '2026-12-24T00:00:00Z', updated_at: '2026-12-24T00:00:00Z',
          } },
        };
      },
    },
  });
  await workspace.waitFor(() => workspace.historyItems().length === 1, 'ready workspace');
  const draft = 'Preserve this exact draft';
  workspace.composer().props.setDraft(draft);
  workspace.flush();
  await workspace.composer().props.onSend();
  workspace.flush();

  assert.equal(workspace.createCalls().length, 1);
  const firstPayload = JSON.parse(workspace.createCalls()[0].init.body);
  assert.equal(firstPayload.prompt, draft);
  assert.match(firstPayload.idempotency_key, /^idempotency-/);
  assert.equal(workspace.composer().props.draft, draft, '428 must not clear the composer draft');
  assert.equal(workspace.find((element) => element.props.className === 'ark-login'), undefined, '428 must not enter login phase');
  assert.match(workspace.find((element) => String(element.props.className || '').includes('ark-account')).props['aria-label'], /User.*serviceOk/);

  for (const timer of workspace.timeouts.values()) await timer.callback();
  await new Promise((resolve) => setImmediate(resolve));
  workspace.flush();
  assert.equal(workspace.createCalls().length, 1, '428 must not schedule an automatic create retry');

  const notice = renderChatError(workspace);
  assert.ok(notice, '428 should render an authorization error notice');
  const link = findRendered(notice, (element) => element.type === 'a');
  assert.equal(link.props.href, authorizationUrl);
  assert.equal(link.props.className, 'ark-button ark-button-primary');
  assert.equal(link.props.target, '_blank');
  assert.equal(link.props.rel, 'noopener noreferrer');
  const retry = findRendered(notice, (element) => element.type === 'button');
  assert.ok(retry, '428 should render a manual retry action');
  assert.equal(retry.props.className, 'ark-button ark-button-secondary');
  assert.ok(!JSON.stringify([...workspace.storage.data.values()]).includes(authorizationUrl), 'authorization URL is memory-only');

  retry.props.onClick();
  await workspace.waitFor(() => workspace.createCalls().length === 2, 'manual authorization retry');
  await workspace.waitFor(() => workspace.chat()?.props.task?.id === 'task-after-authorization', 'created task after retry');
  const secondPayload = JSON.parse(workspace.createCalls()[1].init.body);
  assert.deepEqual(secondPayload, firstPayload, 'manual retry must reuse the exact draft payload and idempotency key');
  assert.equal(workspace.composer().props.draft, '', 'successful retry follows the normal draft cleanup');
  assert.equal(workspace.find((element) => element.props.className === 'ark-login'), undefined);
  workspace.unmount();
});

test('Lark authorization details support objects and malicious URLs are never rendered', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const match = source.match(/function safeHttpUrl[\s\S]*?(?=\n    function eventTone)/);
  assert.ok(match);
  const { larkAuthorizationUrl } = vm.runInNewContext(`(function(){${match[0]};return { larkAuthorizationUrl };})()`, { URL });
  const objectError = {
    status: 428,
    data: { error: { code: 'lark_authorization_required', details: { authorization_url: 'http://example.test/authorize' } } },
  };
  assert.equal(larkAuthorizationUrl(objectError), 'http://example.test/authorize');
  assert.equal(larkAuthorizationUrl({ ...objectError, status: 400 }), null);
  assert.equal(larkAuthorizationUrl({
    status: 428,
    data: { error: { code: 'lark_authorization_required', details: '{bad json' } },
  }), null);

  const maliciousUrl = 'javascript:alert(1)';
  const workspace = await mountChatWorkspace(source, {
    state: {
      createResponse() {
        return {
          status: 428,
          body: { error: {
            code: 'lark_authorization_required',
            message: `unsafe backend detail ${maliciousUrl}`,
            details: { authorization_url: maliciousUrl },
          } },
        };
      },
    },
  });
  await workspace.waitFor(() => workspace.historyItems().length === 1, 'ready workspace');
  workspace.composer().props.setDraft('Do not lose this draft');
  workspace.flush();
  await workspace.composer().props.onSend();
  workspace.flush();

  const notice = renderChatError(workspace);
  assert.ok(notice);
  assert.equal(findRendered(notice, (element) => element.type === 'a'), undefined, 'unsafe schemes must not produce an authorization link');
  assert.doesNotMatch(JSON.stringify(notice), /javascript:|alert\(1\)|unsafe backend detail/, 'raw 428 diagnostics must not expose a rejected URL');
  assert.equal(workspace.composer().props.draft, 'Do not lose this draft');
  assert.equal(workspace.createCalls().length, 1);
  workspace.unmount();
});

test('Trace overview prioritizes task, time, usage and output before raw events', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  assert.match(source, /function TraceOverview\(\{ task, events, t \}\)/);
  assert.match(source, /h\(TraceOverview, \{ task, events, t \}\)/);
  assert.match(source, /h\('summary', null, h\('span', null, t\('events'\)\)/);
  const technical = source.match(/function TechnicalDetails[\s\S]*?function eventText/)[0];
  assert.ok(technical.indexOf('h(TraceOverview') < technical.indexOf("className: 'ark-technical-meta'"));
  assert.ok(technical.indexOf('h(TraceOverview') < technical.indexOf('h(EventTimeline'));
  for (const key of ['traceTask', 'traceTime', 'traceUsage', 'traceOutput']) {
    assert.match(source, new RegExp(`t\\('${key}'\\)`));
  }
  assert.match(source, /container-name:ark-cloud/);
  assert.match(source, /@container ark-cloud \(max-width:700px\)/);
  assert.match(source, /session\.usage is\s+\/\/ cumulative|session\.usage is/);
  assert.match(source, /readTraceUsage\(payload\?\.model_usage\)/);
  assert.match(source, /task\.result_summary \|\| eventText\(agentEvents\[agentEvents\.length - 1\]\) \|\| ''/);
  assert.doesNotMatch(source, /eventText\(agentEvents\[agentEvents\.length - 1\]\) \|\| task\.error/);
});

test('Trace timing and token aggregation use only recorded values', async () => {
  const source = await readFile(path.join(root, 'src/client.js'), 'utf8');
  const match = source.match(/function traceDuration[\s\S]*?(?=\n    function progressMessage)/);
  assert.ok(match);
  const helpers = vm.runInNewContext(`(function(){${match[0]};return { traceDuration, traceTokenUsage, currentTurnEvents };})()`, {
    dateValue(value) {
      if (!value) return null;
      const date = new Date(value);
      return Number.isFinite(date.getTime()) ? date : null;
    },
  });
  assert.equal(helpers.traceDuration('2026-12-26T00:00:00Z', '2026-12-26T00:00:01.500Z'), '1.5s');
  assert.equal(helpers.traceDuration('2026-12-26T00:00:00Z', null), null);
  assert.deepEqual(JSON.parse(JSON.stringify(helpers.traceTokenUsage([
    { payload: { model_usage: { inputTokens: 10, outputTokens: 2, totalTokens: 12 } } },
    { payload: { model_usage: { prompt_tokens: 5, completion_tokens: 3, total_tokens: 8 } } },
    { type: 'session.usage', payload: { usage: { input_tokens: 999, output_tokens: 999 } } },
  ]))), { inputTokens: 15, outputTokens: 5, totalTokens: 20 });
  assert.equal(helpers.traceTokenUsage([{ payload: {} }]), null);
  const oldEvents = [
    { provider_event_id: 'old-message', type: 'agent.message', created_at: '2026-12-26T00:00:01Z' },
    { provider_event_id: 'old-idle', type: 'session.status_idle', created_at: '2026-12-26T00:00:02Z' },
  ];
  const newEvents = [
    { provider_event_id: 'new-user', type: 'user.message', created_at: '2026-12-26T00:01:00Z' },
    { provider_event_id: 'new-message', type: 'agent.message', created_at: '2026-12-26T00:01:03Z' },
  ];
  const events = [...oldEvents, ...newEvents];
  const task = {
    turn_started_at: '2026-12-26T00:00:59Z', turn_anchor_event_id: 'old-idle',
  };
  assert.deepEqual(JSON.parse(JSON.stringify(helpers.currentTurnEvents(task, events))), newEvents);
  assert.deepEqual(JSON.parse(JSON.stringify(helpers.currentTurnEvents({ ...task, turn_anchor_event_id: null }, events))), newEvents);
  assert.deepEqual(JSON.parse(JSON.stringify(helpers.currentTurnEvents(task, oldEvents))), []);
});
