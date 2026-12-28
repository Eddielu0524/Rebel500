#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const ROOT = resolve(new URL('../../../../', import.meta.url).pathname);
const STATE = resolve(ROOT, 'output/verify-rebel-studio/session.json');
const ARTIFACTS = resolve(ROOT, 'output/verify-rebel-studio');
const APP_URL = process.env.REBEL_STUDIO_URL || 'http://127.0.0.1:5173/';
const DEBUG_PORT = Number(process.env.REBEL_STUDIO_DEBUG_PORT || 9223);

function usage() {
  console.error(`Usage:
  node chrome-drive.mjs launch
  node chrome-drive.mjs doctor
  node chrome-drive.mjs drive-accessory
  node chrome-drive.mjs cleanup`);
  process.exit(2);
}

function readState() {
  if (!existsSync(STATE)) throw new Error('No verification session. Run launch first.');
  return JSON.parse(readFileSync(STATE, 'utf8'));
}

function writeState(state) {
  mkdirSync(dirname(STATE), { recursive: true });
  writeFileSync(STATE, JSON.stringify(state, null, 2));
}

async function waitFor(fn, label, timeoutMs = 20000) {
  const start = Date.now();
  let last;
  while (Date.now() - start < timeoutMs) {
    try {
      const value = await fn();
      if (value) return value;
    } catch (error) {
      last = error;
    }
    await delay(150);
  }
  throw new Error(`${label} timed out${last ? `: ${last.message}` : ''}`);
}

async function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve);
    ws.addEventListener('error', reject);
  });
  let nextId = 0;
  const pending = new Map();
  ws.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    }
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  return { ws, send };
}

async function pageSession() {
  const state = readState();
  const targets = await waitFor(async () => {
    const response = await fetch(`http://127.0.0.1:${state.debugPort}/json/list`);
    if (!response.ok) return null;
    const list = await response.json();
    return list.find(target => target.type === 'page' && target.url.startsWith(APP_URL.replace(/\/$/, ''))) || list.find(target => target.type === 'page');
  }, 'Chrome page target');
  const session = await cdp(targets.webSocketDebuggerUrl);
  await session.send('Runtime.enable');
  await session.send('Page.enable');
  return session;
}

async function evaluate(session, expression) {
  const result = await session.send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.text || 'Evaluation failed');
  }
  return result.result.value;
}

async function launch() {
  mkdirSync(ARTIFACTS, { recursive: true });
  const page = await fetch(APP_URL).catch(() => null);
  if (!page?.ok) throw new Error(`Studio is not reachable at ${APP_URL}. Start it with npm run dev.`);
  const html = await page.text();
  if (!html.includes('REBEL 500')) throw new Error(`Unexpected document at ${APP_URL}`);

  const userDataDir = resolve(ARTIFACTS, `chrome-profile-${Date.now()}`);
  mkdirSync(userDataDir, { recursive: true });
  const chrome = spawn('google-chrome', [
    '--headless=new',
    '--no-first-run',
    '--no-default-browser-check',
    `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--window-size=1440,900',
    APP_URL,
  ], { stdio: 'ignore', detached: true });
  chrome.unref();

  writeState({
    appUrl: APP_URL,
    debugPort: DEBUG_PORT,
    chromePid: chrome.pid,
    userDataDir,
    startedAt: new Date().toISOString(),
  });

  const session = await pageSession();
  await waitFor(async () => evaluate(session, 'Boolean(window.rebelStudio?.getStatus?.().ready)'), '3D studio ready', 30000);
  session.ws.close();
  console.log(JSON.stringify({ ok: true, appUrl: APP_URL, chromePid: chrome.pid }, null, 2));
}

async function doctor() {
  const state = readState();
  const page = await fetch(state.appUrl);
  const html = await page.text();
  const session = await pageSession();
  const status = await evaluate(session, 'window.rebelStudio ? window.rebelStudio.getStatus() : null');
  session.ws.close();
  const report = {
    appUrl: state.appUrl,
    httpOk: page.ok,
    titlePresent: html.includes('REBEL 500'),
    chromePid: state.chromePid,
    studioReady: Boolean(status?.ready),
    status,
  };
  console.log(JSON.stringify(report, null, 2));
  if (!report.httpOk || !report.titlePresent || !report.studioReady) process.exit(1);
}

async function driveAccessory() {
  mkdirSync(ARTIFACTS, { recursive: true });
  const session = await pageSession();
  await waitFor(async () => evaluate(session, 'Boolean(window.rebelStudio?.getStatus?.().ready)'), '3D studio ready', 30000);
  const before = await evaluate(session, 'window.rebelStudio.getConfig()');
  await evaluate(session, `document.querySelector('[data-part="saddlebags"]').click()`);
  const after = await waitFor(async () => {
    const config = await evaluate(session, 'window.rebelStudio.getConfig()');
    const status = await evaluate(session, 'window.rebelStudio.getStatus()');
    return config.parts.includes('saddlebags') && status.parts.saddlebags ? { config, status } : null;
  }, 'saddlebags installed');
  const pressed = await evaluate(session, `document.querySelector('[data-part="saddlebags"]').getAttribute("aria-pressed")`);
  const screenshot = await session.send('Page.captureScreenshot', { format: 'png' });
  const shotPath = resolve(ARTIFACTS, 'saddlebags.png');
  writeFileSync(shotPath, Buffer.from(screenshot.data, 'base64'));
  const proof = {
    feature: 'accessories',
    action: 'click 加裝雙側皮革馬鞍包',
    beforeParts: before.parts,
    afterParts: after.config.parts,
    visible: after.status.parts.saddlebags,
    ariaPressed: pressed,
    screenshot: shotPath,
  };
  writeFileSync(resolve(ARTIFACTS, 'saddlebags.json'), JSON.stringify(proof, null, 2));
  session.ws.close();
  if (!after.config.parts.includes('saddlebags') || pressed !== 'true') {
    throw new Error('Accessory install did not stick');
  }
  console.log(JSON.stringify(proof, null, 2));
}

async function cleanup() {
  if (!existsSync(STATE)) {
    console.log(JSON.stringify({ ok: true, cleaned: false }, null, 2));
    return;
  }
  const state = readState();
  if (state.chromePid) {
    try { process.kill(state.chromePid, 'SIGTERM'); } catch {}
    await waitFor(async () => {
      try { process.kill(state.chromePid, 0); return false; }
      catch { return true; }
    }, 'Chrome exit', 10000).catch(() => {
      try { process.kill(state.chromePid, 'SIGKILL'); } catch {}
    });
  }
  if (state.userDataDir && existsSync(state.userDataDir)) {
    await waitFor(async () => {
      try {
        rmSync(state.userDataDir, { recursive: true, force: true });
        return !existsSync(state.userDataDir);
      } catch {
        return false;
      }
    }, 'Chrome profile cleanup', 10000);
  }
  rmSync(STATE, { force: true });
  const evidence = ['saddlebags.png', 'saddlebags.json'].filter(name => existsSync(resolve(ARTIFACTS, name)));
  console.log(JSON.stringify({ ok: true, cleaned: true, evidence }, null, 2));
}

const command = process.argv[2];
const commands = { launch, doctor, 'drive-accessory': driveAccessory, cleanup };
if (!commands[command]) usage();
try {
  await commands[command]();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
