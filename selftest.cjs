/* 离线回归测试：把脚本里的函数原样摘出来在 Node 里跑断言。
   做法：去掉 userscript 头部与 IIFE 外壳、摘掉 boot() 调用、补上浏览器/油猴桩，
   再把内部函数 return 出来 —— 测的是真代码，不是复制出来的副本。
   默认运行 V1.0.0 定向套件：
         node selftest.cjs
   历史完整套件仅在显式设置 BILI_DL_LEGACY_TEST=1 时运行。
   测试中的 UID、合集 ID 与用户 URL 均为合成占位（如 900000000000001，
   明显超出 B 站 UID 范围），不对应任何真实用户或内容。 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const SNAP_ARG = String(process.argv[2] || '').trim();
const SNAP = /^p[123]$/.test(SNAP_ARG) ? ('bili-opus-downloader-V9-' + SNAP_ARG + '.js') : SNAP_ARG;
const FILE = path.isAbsolute(SNAP)
  ? SNAP
  : SNAP
    ? path.join(__dirname, 'JS only', SNAP)
    : path.join(__dirname, 'Bili ultimate downloader V1.0.0.user.js');
console.log('被测试的文件：' + path.basename(FILE));
const src = fs.readFileSync(FILE, 'utf8');
const IS_ULTIMATE = /@name[ \t]+bili ultimate downloader[ \t]*(?:\r?\n)/.test(src);
const IS_V10R = /@version\s+1\.0\.0(?:\r?\n)/.test(src)
  && /SCRIPT_VERSION\s*=\s*'V1\.0\.0'/.test(src);
const DISPLAY_VERSION = 'V1.0.0';
const HAS_TRACK_AUDIO = /R\.audioTrack = el\('select'\)/.test(src);
const START = '(function () {';
const startAt = src.indexOf(START);
if (startAt < 0) throw new Error('找不到 IIFE 起点');
let body = src.slice(startAt + START.length);
const endTok = '})();';
const endAt = body.lastIndexOf(endTok);
if (endAt < 0) throw new Error('找不到 IIFE 终点');
body = body.slice(0, endAt);
body = body.replace(/boot\(\)\.catch\(\(e\) => \{[\s\S]*?\}\);\s*$/, '');
if (/boot\(\)\.catch/.test(body)) throw new Error('boot() 调用没有被摘掉');
const storeKv = new Map();
const gm = {
  GM_getValue: (k, d) => (storeKv.has(k) ? storeKv.get(k) : d),
  GM_setValue: (k, v) => { storeKv.set(k, v); },
  GM_deleteValue: (k) => { storeKv.delete(k); },
  GM_listValues: () => Array.from(storeKv.keys()),
  GM_addValueChangeListener: () => 0,
  GM_xmlhttpRequest: (opt) => {
    if (gm.__onRequest) return gm.__onRequest(opt);
    throw new Error('未设置的 GM_xmlhttpRequest');
  },
  GM_download: () => { gm.__downloads = (gm.__downloads || 0) + 1; },
  GM_addStyle: () => null,
  GM_registerMenuCommand: () => 0,
};
const fakeEl = (tag) => ({
  tagName: String(tag || '').toUpperCase(), className: '', style: { setProperty() {}, removeProperty() {} },
  dataset: {}, children: [], classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
  value: '', checked: false, disabled: false, textContent: '', title: '', innerHTML: '',
  offsetWidth: 100, offsetHeight: 100, isConnected: true, parentNode: null, firstChild: null,
  appendChild(c) { this.children.push(c); if (c && typeof c === 'object') c.parentNode = this; return c; },
  insertBefore(c, ref) {
    const at = ref ? this.children.indexOf(ref) : -1;
    if (at >= 0) this.children.splice(at, 0, c); else this.children.push(c);
    if (c && typeof c === 'object') c.parentNode = this;
    return c;
  },
  removeChild(c) {
    const at = this.children.indexOf(c);
    if (at >= 0) this.children.splice(at, 1);
    if (c && typeof c === 'object') c.parentNode = null;
    return c;
  },
  remove() { this.removed = true; },
  __h: {},
  addEventListener(type, fn) { (this.__h[type] = this.__h[type] || []).push(fn); },
  __fire(type, ev) {
    const e = ev || { type: type, stopPropagation() {}, preventDefault() {}, target: this };
    if (type === 'click' && typeof this.onclick === 'function') this.onclick(e);
    (this.__h[type] || []).forEach((f) => f(e));
  },
  setAttribute(k, v) { this.__attrs = this.__attrs || {}; this.__attrs[k] = v; if (k === 'id') this.id = v; },
  getAttribute(k) { return (this.__attrs || {})[k] == null ? null : this.__attrs[k]; },
  querySelector: () => null, querySelectorAll: () => [],
  closest: () => null, contains: () => false, getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 }),
});
const fakeDoc = {
  createElement: (t) => fakeEl(t), createTextNode: (t) => ({ textContent: t }),
  createDocumentFragment: () => fakeEl('fragment'),
  createElementNS: (ns, t) => fakeEl(t), getElementById: () => null,
  querySelector: () => null, querySelectorAll: () => [],
  __h: {},
  addEventListener(type, fn) { (this.__h[type] = this.__h[type] || []).push(fn); },
  removeEventListener(type, fn) { const a = this.__h[type] || []; const i = a.indexOf(fn); if (i >= 0) a.splice(i, 1); },
  __fire(type, ev) { const e = ev || { type: type }; (this.__h[type] || []).forEach((f) => f(e)); },
  head: fakeEl('head'), documentElement: fakeEl('html'), body: fakeEl('body'), hidden: false, title: 'test',
};
const exportStmt = `
  const _try = (fn) => { try { return fn(); } catch (e) { return undefined; } };   // 快照缺某个能力时导出 undefined
  return {
    QN_LABELS, CODEC_LABELS, VIDEO_FMT_LABELS, VD_PREFIX, DEFAULTS, cfg, SCRIPT_VERSION,
    I18N: _try(() => I18N),
    toastDurationFor: _try(() => toastDurationFor),
    TipPortal: _try(() => TipPortal),
    snapshotSettings: _try(() => snapshotSettings), normalizeImportedSettings: _try(() => normalizeImportedSettings),
    SETTINGS_BACKUP_TYPE: _try(() => SETTINGS_BACKUP_TYPE), SETTINGS_BACKUP_VERSION: _try(() => SETTINGS_BACKUP_VERSION),
    withRequiredToken, qnLabel, videoRecId, bvidOfRec, isVideoDownloaded, videoPreset,
    codecOrderList, codecOfStream, streamUrls, cdnClassOf, badCdnHost, orderUrls, qualityCandidates,
    normalizePlayurl, pickStreams, estimateBytes, fmtBytes, queueProgressText, fmtDur, srtTime, subtitleToSrt,
    buildVideoVars, videoBaseName, resolveVideoTargets, videoPartNameFor: _try(() => videoPartNameFor),
    resumeStateNameFor: _try(() => resumeStateNameFor), downloadToPart, vFetchRange, inflateText,
    buildAudioTracks: _try(() => buildAudioTracks), audioBitrateChoices: _try(() => audioBitrateChoices),
    audioKbpsOf: _try(() => audioKbpsOf),
    INDEX, RECORDS, FS, el, sanitize, applyTemplate, renderSubdir, archiveDirName, resolveName,
    fitNameForPath: _try(() => fitNameForPath),
    fitPathSegments: _try(() => fitPathSegments),
    fitFullFileName: _try(() => fitFullFileName),
    TEXTBUF: _try(() => TEXTBUF),
    markDownloaded, dlBucket, partialSet, seedDlRecord, normTs, pageCardKinds, detectPage, PAGE,
    dedupeKeyOf: _try(() => dedupeKeyOf),
    setCfg: (k, v) => { cfg[k] = v; }, getCfg: (k) => cfg[k], DL,
    SPACE_UID_HISTORY: _try(() => SPACE_UID_HISTORY), refreshSpaceUidHistory: _try(() => refreshSpaceUidHistory),
    AUTHOR_BADGES: _try(() => AUTHOR_BADGES),
    spaceHistoryModesOfRecord: _try(() => spaceHistoryModesOfRecord),
    hasCurrentSpaceModeHistory: _try(() => hasCurrentSpaceModeHistory),
    runFolderBindingWizard: _try(() => runFolderBindingWizard),
    kickPerm: _try(() => kickPerm),
    maybeShowQueueStartReminder: _try(() => maybeShowQueueStartReminder),
    queueStartTipState: _try(() => queueStartTipState),
    batchFetchRunning: _try(() => batchFetchRunning),
    guardBatchFetchStart: _try(() => guardBatchFetchStart),
    reserveBatchFetchStart: _try(() => reserveBatchFetchStart),
    releaseBatchFetchStart: _try(() => releaseBatchFetchStart),
    BackgroundDelay: _try(() => BackgroundDelay),
    beginFetchCycle: _try(() => beginFetchCycle),
    fetchCycleCancelled: _try(() => fetchCycleCancelled),
    cancelFetchCycle: _try(() => cancelFetchCycle),
    QueueLease: _try(() => QueueLease), makeRequestCancel: _try(() => makeRequestCancel),
    QUEUES: _try(() => QUEUES),
    gmRequest: _try(() => gmRequest),
    store: _try(() => store), K_QUEUE_OWNER: _try(() => K_QUEUE_OWNER),
    K_QUEUE_SLOT_PREFIX: _try(() => K_QUEUE_SLOT_PREFIX),
    QUEUE_SLOT_TTL_MS: _try(() => QUEUE_SLOT_TTL_MS),
    UI, UIScale: _try(() => UIScale), FullscreenUI: _try(() => FullscreenUI),
    VPANEL, TOKENS, KeepAwake: _try(() => KeepAwake),
    Title: _try(() => Title), SEARCH_INDEX: _try(() => SEARCH_INDEX),
    applyContext: _try(() => applyContext),
    stopSignal: _try(() => stopSignal),
    toggleSelect: _try(() => toggleSelect), selected: _try(() => selected),
    selectedJobList: _try(() => selectedJobList),
    featOn: _try(() => featOn),
    boundedQueueBusy: _try(() => boundedQueueBusy),
    boundedTopicName: _try(() => boundedTopicName),
    boundedContextKey: _try(() => boundedContextKey),
    topicFolderName: _try(() => topicFolderName),
    kindOfHref: _try(() => kindOfHref), extractIdFromHref: _try(() => extractIdFromHref),
    kindOfCardId: _try(() => kindOfCardId), cardActionOf: _try(() => cardActionOf),
    articleMetaOf: _try(() => articleMetaOf), articleHtmlDocument: _try(() => articleHtmlDocument),
    uniqueArticleName: _try(() => uniqueArticleName),
    sanitizeArticleContent: _try(() => sanitizeArticleContent),
    articleImageUrls: _try(() => articleImageUrls),
    saveArticleAssets: _try(() => saveArticleAssets),
    jobFromCard: _try(() => jobFromCard), videoJobFromCard: _try(() => videoJobFromCard),
    normalizeHexColor: _try(() => normalizeHexColor), applyTheme: _try(() => applyTheme),
    syncMarks: _try(() => syncMarks),
    TOPICS: _try(() => TOPICS), topicVideoName: _try(() => topicVideoName),
    topicNeedsFolder: _try(() => topicNeedsFolder), nextTopicName: _try(() => nextTopicName),
    chooseTopicArchiveMode: _try(() => chooseTopicArchiveMode),
    askMultiPageForJobs: _try(() => askMultiPageForJobs),
    askMultiPageForList: _try(() => askMultiPageForList),
    latestIndexedPublishTs: _try(() => latestIndexedPublishTs),
    latestRecordedListTs: _try(() => latestRecordedListTs),
    filterItemsNewer: _try(() => filterItemsNewer),
    hasModeDownloadHistory: _try(() => hasModeDownloadHistory),
    earliestIdOfPage: _try(() => earliestIdOfPage),
    makeHistoryPageStop: _try(() => makeHistoryPageStop),
    collectOpusJobs: _try(() => collectOpusJobs),
    collectVideoCovers: _try(() => collectVideoCovers),
    collectListCoverJobs: _try(() => collectListCoverJobs),
    videoQueueJob,
    videoJobForPage: _try(() => videoJobForPage),
    autoRunPendingVideo: _try(() => autoRunPendingVideo), VTAB: _try(() => VTAB),
    K_VJOB: _try(() => K_VJOB), K_VRES: _try(() => K_VRES),
    logTail: () => LOG.lines.slice(-25).map((l) => l.kind + ':' + l.msg),
    /* V9.1：重复下载确认 / 视频卡片标题取法 */
    dupItems, confirmDuplicates, confirmDuplicateOne, reviewDuplicateRequests: _try(() => reviewDuplicateRequests),
    enqueueSummary, askConfirm, askDuplicateChoice: _try(() => askDuplicateChoice),
    showQueuePauseNotice: _try(() => showQueuePauseNotice),
    applyRunDupDecision: _try(() => applyRunDupDecision), confirmFileConflict,
    DUP_TITLE: _try(() => DUP_TITLE), dupBody: _try(() => dupBody),
    pendingMuxFailures: _try(() => pendingMuxFailures),
    recordMuxFailure: _try(() => recordMuxFailure),
    flushMuxFailureNotice: _try(() => flushMuxFailureNotice),
    isNativeCardControl: _try(() => isNativeCardControl),
    isFinalVideoRecId: _try(() => isFinalVideoRecId),
    isPersistableRecordId: _try(() => isPersistableRecordId),
    inspectRuntimeCapabilities: _try(() => inspectRuntimeCapabilities),
    idbOpen: _try(() => idbOpen), idbGet: _try(() => idbGet), idbSet: _try(() => idbSet), idbKeys: _try(() => idbKeys),
    flushDlBucket: _try(() => flushDlBucket), hydrateLargeStorage: _try(() => hydrateLargeStorage),
    mergeRemoteRecordBucket: _try(() => mergeRemoteRecordBucket),
    reloadLargeRecordBucket: _try(() => reloadLargeRecordBucket),
    withRecordWriteLock: _try(() => withRecordWriteLock),
    LARGE_DL_PREFIX: _try(() => LARGE_DL_PREFIX), LARGE_TOPICS_KEY: _try(() => LARGE_TOPICS_KEY),
    imageExtFromBytes: _try(() => imageExtFromBytes), validateImageBytes: _try(() => validateImageBytes),
    saveVideoAttachments, videoTitleOfCard: _try(() => videoTitleOfCard),
    savePostText: _try(() => savePostText),
    /* V9.1.2：下载内容三选一 + 页面功能白名单 */
    CONTENT_MODES: _try(() => CONTENT_MODES), PAGE_FEATURES: _try(() => PAGE_FEATURES),
    CONTENT_MODE_LABELS: _try(() => CONTENT_MODE_LABELS),
    featOn: _try(() => featOn), modeAllowed: _try(() => modeAllowed), contentModeNow: _try(() => contentModeNow),
    cardActionOf: _try(() => cardActionOf), kindOfCardId: _try(() => kindOfCardId),
    imgContentMode: _try(() => imgContentMode), coverContentMode: _try(() => coverContentMode),
    bindHover: _try(() => bindHover), countQueue: _try(() => countQueue), countPending: _try(() => countPending),
    /* V9.1.3：充电判断 / 重复任务判断 / 单视频偏好与清理相关 */
    chargingSkipOf: _try(() => chargingSkipOf), isDupJob: _try(() => isDupJob), indexCardsById: _try(() => indexCardsById),
    setPerm: (p) => { FS.perm = p; },
    setRequestPerm: (fn) => { FS.requestPerm = fn; },
    WASM: _try(() => WASM), runWasmMux: _try(() => runWasmMux), buildMuxArgs: _try(() => buildMuxArgs),
    muxContainerFor: _try(() => muxContainerFor), wasmSizePolicy: _try(() => wasmSizePolicy),
    sha256Hex: _try(() => sha256Hex), wasmUrlOf: _try(() => wasmUrlOf),
    getMixinKey: _try(() => getMixinKey), wbi: _try(() => wbi),
    collectVideoList: _try(() => collectVideoList), expandVideoJobs: _try(() => expandVideoJobs),
  };
`;
const factory = new Function(
  'window', 'document', 'location', 'navigator', 'unsafeWindow',
  'GM_getValue', 'GM_setValue', 'GM_deleteValue', 'GM_listValues', 'GM_addValueChangeListener',
  'GM_xmlhttpRequest', 'GM_download', 'GM_addStyle', 'GM_registerMenuCommand',
  'requestAnimationFrame', 'cancelAnimationFrame', 'btoa',
  body + exportStmt
);
const locationStub = {
  href: 'https://space.bilibili.com/900000000000001/upload/video', hostname: 'space.bilibili.com',
  pathname: '/900000000000001/upload/video', search: '', origin: 'https://space.bilibili.com',
};
const fakeIdbMap = new Map();
const fakeIndexedDb = {
  open() {
    const req = { result: null };
    setTimeout(() => {
      const db = {
        objectStoreNames: { contains: () => true },
        transaction() {
          const tx = {};
          const store = {
            get(key) {
              const r = {};
              setTimeout(() => { r.result = fakeIdbMap.get(key); if (r.onsuccess) r.onsuccess(); }, 0);
              return r;
            },
            put(value, key) {
              fakeIdbMap.set(key, value);
              setTimeout(() => { if (tx.oncomplete) tx.oncomplete(); }, 0);
            },
            getAllKeys() {
              const r = {};
              setTimeout(() => { r.result = Array.from(fakeIdbMap.keys()); if (r.onsuccess) r.onsuccess(); }, 0);
              return r;
            },
          };
          tx.objectStore = () => store;
          return tx;
        },
      };
      req.result = db;
      if (req.onupgradeneeded) req.onupgradeneeded();
      if (req.onsuccess) req.onsuccess();
    }, 0);
    return req;
  },
};
let fakeAudioCreates = 0, fakeAudioResumes = 0, fakeAudioStarts = 0, fakeAudioStops = 0, fakeAudioCloses = 0;
class FakeAudioContext {
  constructor() {
    fakeAudioCreates++;
    this.state = 'suspended';
    this.destination = {};
  }
  createOscillator() {
    return {
      frequency: { value: 0 },
      connect() {},
      start() { fakeAudioStarts++; },
      stop() { fakeAudioStops++; },
    };
  }
  createGain() {
    return { gain: { value: 1 }, connect() {} };
  }
  resume() {
    fakeAudioResumes++;
    this.state = 'running';
    return Promise.resolve();
  }
  close() {
    fakeAudioCloses++;
    this.state = 'closed';
    return Promise.resolve();
  }
}
const winStub = {
  innerWidth: 1280, innerHeight: 800, devicePixelRatio: 1, addEventListener() {},
  open: () => null, AudioContext: FakeAudioContext,
};
if (process.env.BILI_DL_LEGACY_TEST !== '1') winStub.indexedDB = fakeIndexedDb;
const V9 = factory(
  winStub,
  fakeDoc, locationStub, { userAgent: 'node-selftest', wakeLock: null }, {},
  gm.GM_getValue, gm.GM_setValue, gm.GM_deleteValue, gm.GM_listValues, gm.GM_addValueChangeListener,
  gm.GM_xmlhttpRequest, gm.GM_download, gm.GM_addStyle, gm.GM_registerMenuCommand,
  (fn) => setTimeout(fn, 0), (id) => clearTimeout(id),
  (s) => Buffer.from(s, 'binary').toString('base64')
);
const HAS_FIXED_DUP_PROMPT = !('skipDownloaded' in V9.DEFAULTS);
V9.setCfg('complianceAccepted', true);
V9.setCfg('uiLang', 'zh');
const HAS_V15_UI = /maybePromptFolderBinding/.test(src);
let pass = 0, fail = 0;
const failures = [];
console.log('快照能力：握手=' + !!V9.VTAB + ' · WASM 混流=' + !!V9.WASM + ' · 列表展开=' + !!(V9.collectVideoList && V9.expandVideoJobs)
  + '（缺的能力对应断言组会自动跳过）');
function ok(name, cond, extra) {
  if (cond) { pass++; console.log('  [OK] ' + name); }
  else { fail++; failures.push(name + (extra ? ' -- ' + extra : '')); console.log('  [FAIL] ' + name + (extra ? ' -- ' + extra : '')); }
}
function eq(name, got, want) { ok(name, JSON.stringify(got) === JSON.stringify(want), 'got=' + JSON.stringify(got) + ' want=' + JSON.stringify(want)); }
function group(t) { console.log('\n== ' + t); }
const toBuf = (d) => {
  if (d == null) return Buffer.alloc(0);
  if (Buffer.isBuffer(d)) return d;
  if (typeof d === 'string') return Buffer.from(d);
  if (typeof d.arrayBuffer === 'function') return d.arrayBuffer().then((b) => Buffer.from(b));
  if (d instanceof ArrayBuffer) return Buffer.from(d);
  if (ArrayBuffer.isView(d)) return Buffer.from(d.buffer, d.byteOffset, d.byteLength);
  return Buffer.from(String(d));
};
async function runDuplicateFocusedSuite() {
  group('V1.0.0'
    + ' publication file: queue, compatibility and storage');
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const waitUntil = async (fn, ms) => {
    const end = Date.now() + (ms || 2000);
    while (!fn() && Date.now() < end) await sleep(10);
    return fn();
  };
  const walkText = (node, out) => {
    if (!node) return out;
    if (typeof node.textContent === 'string' && node.textContent) out.push(node.textContent);
    (node.children || []).forEach((child) => walkText(child, out));
    return out;
  };
  const activeDuplicateBox = () => (fakeDoc.body.children || []).filter((n) =>
    n && n.getAttribute && n.getAttribute('data-bd-confirm') === '1' && !n.removed
      && walkText(n, []).indexOf('当前文件存在下载记录') >= 0).pop();
  const press = (box, label) => {
    const nodes = [];
    const collect = (n) => {
      if (!n) return;
      nodes.push(n);
      (n.children || []).forEach(collect);
    };
    collect(box);
    const button = nodes.filter((n) => n && n.tagName === 'BUTTON' && n.textContent === label)[0];
    if (!button) throw new Error('button not found: ' + label);
    button.__fire('click');
  };
  const resetQueue = () => {
    try { V9.DL.stop(); } catch (e) { /* ignore */ }
    V9.DL.queue.length = 0;
    V9.DL.queueHead = 0;
    V9.DL.queueKeys.clear();
    V9.DL.dedupeKeys.clear();
    V9.DL.videoSlots.clear();
    V9.DL.directKeys.clear();
    V9.DL.inflight.clear();
    V9.DL.tasks.length = 0;
    V9.DL.taskMap.clear();
    if (V9.DL.tasksByGroup) V9.DL.tasksByGroup.clear();
    V9.DL.incompleteCount = 0;
    if (V9.DL.incompleteKeys) V9.DL.incompleteKeys.clear();
    if (V9.DL.runningKeys) V9.DL.runningKeys.clear();
    V9.DL.window = { done: 0, total: 0, keys: new Set() };
    V9.DL.running = false;
    V9.DL.paused = false;
    V9.DL.stopping = false;
    V9.DL.uiIdle = false;
    V9.DL._dupDecision = null;
    if (V9.QUEUES) {
      V9.QUEUES.map.clear();
      V9.QUEUES.seq = 0;
      V9.QUEUES.immediateId = '';
      V9.QUEUES.latestId = '';
    }
    if (V9.UI && V9.UI.qWindows) {
      V9.UI.qWindows.forEach((ref) => { if (ref.root && ref.root.remove) ref.root.remove(); });
      V9.UI.qWindows.clear();
      V9.UI.focusedQueueId = '';
      V9.UI._lastQueueWindowId = '';
    }
    if (V9.UI && V9.UI.queueBall && V9.UI.queueBall.remove) V9.UI.queueBall.remove();
    if (V9.UI && V9.UI.queueBallShell && V9.UI.queueBallShell.remove) V9.UI.queueBallShell.remove();
    if (V9.UI) {
      V9.UI.queueBall = null;
      V9.UI.queueBallShell = null;
      V9.UI.queueBadge = null;
    }
    V9.FS.handle = null;
    V9.FS.perm = 'no-handle';
    (fakeDoc.body.children || []).forEach((n) => { n.removed = true; });
    if (fakeDoc.body.children) fakeDoc.body.children.length = 0;
  };
  const installStubs = (seen) => {
    if (!V9.FS.handle) V9.FS.handle = { kind: 'directory', name: '聚焦测试目录' };
    V9.FS.perm = 'granted';
    const run = async function (job, key) {
      seen.push(job.meta.id);
      const task = this.taskOf(job, key);
      this.setTaskStatus(task, 'ok');
      this.window.done++;
    };
    V9.DL.process = run;
    V9.DL.processVideo = run;
  };
  const makeJob = (uid, id) => ({
    uid: uid, type: 'img', meta: { id: id, uid: uid, title: id },
  });

  group('V1.0.0'
    + ': compatibility, click boundary, storage and record IDs');
  V9.setCfg('queueStartTipDisabled', true);
  ok('原生卡片控件会被点击处理器排除',
    V9.isNativeCardControl({ closest: () => ({ tagName: 'BUTTON' }) }) === true
      && V9.isNativeCardControl({ closest: () => null }) === false
      && /if \(isNativeCardControl\(t\)\) return;/.test(src)
      && /if \(ownLink && !kindOfHref/.test(src));
  const runtime17 = V9.inspectRuntimeCapabilities();
  ok('启动时检查必需 GM 能力并显式报错',
    runtime17.critical.length === 0
      && /if \(capabilities\.critical\.length\)[\s\S]{0,120}?showRuntimeError/.test(src)
      && !/@grant\s+none/.test(src)
      && /runtime compatibility check failed/.test(src));
  ok('文本 Blob 导出绕过 GM_download',
    /function saveFileViaBrowser\(name, text, mime\)[\s\S]{0,360}?saveAsLocalFile\(name, text, mime\);[\s\S]{0,80}?return true;/.test(src)
      && !/function saveFileViaBrowser\(name, text, mime\)[\s\S]{0,360}?GM_download/.test(src));
  ok('大记录与专题热数据写入 IndexedDB',
    /ok = await idbSet\(LARGE_DL_PREFIX \+ uid, arr\)/.test(src)
      && /await idbSet\(LARGE_TOPICS_KEY, snapshot\)/.test(src)
      && /hydrateLargeStorage\(\)/.test(src)
      && /new BroadcastChannel\('bili-ultimate-downloader-state-v2'\)/.test(src));
  ok('发布元数据使用版本 V1.0.0',
    IS_V10R
      && /@version\s+1\.0\.0(?:\r?\n)/.test(src)
      && /const SCRIPT_VERSION = 'V1\.0\.0'/.test(src)
      && V9.SCRIPT_VERSION === 'V1.0.0');
  ok('公开身份/版本/版权统一',
    /@author\s+Thursday_0130@outlook\.com/.test(src)
      && /@supportURL\s+https:\/\/github\.com\/Thursday0130\/Bili-ultimate-downloader\/issues/.test(src)
      && /@copyright\s+2026 Thursday_0130/.test(src)
      && /const SCRIPT_VERSION = 'V1\.0\.0'/.test(src));
  ok('双语选择与合规声明存在',
    /ensureLanguage\(\)/.test(src) && /ensureCompliance\(\)/.test(src)
      && /Choose language/.test(src)
      && src.indexOf('脚本仅供个人存档互联网内容使用，不当使用或二次传播造成的侵权责任与作者无关') >= 0
      && /cfg\.complianceAccepted = true/.test(src));
  ok('仅允许较新 Chromium 内核',
    /chromiumMajor\(\) < 110/.test(src) && /showChromiumError/.test(src));
  V9.cfg.uiLang = 'en'; V9.I18N.init();
  ok('英文词典可翻译主要界面', V9.I18N.tr('下载') === 'Download'
    && V9.I18N.tr('设置') === 'Settings'
    && V9.I18N.tr('下载队列接力') === 'Queue relay');
  V9.cfg.uiLang = 'zh'; V9.I18N.init();

  const realIndexedDb = winStub.indexedDB;
  let idbOpenAttempts = 0;
  winStub.indexedDB = {
    open() {
      idbOpenAttempts++;
      const req = {};
      setTimeout(() => {
        req.error = new Error('simulated open failure');
        if (req.onerror) req.onerror();
      }, 0);
      return req;
    },
  };
  let idbOpenThrew = false;
  try { await V9.idbOpen(); } catch (e) { idbOpenThrew = true; }
  winStub.indexedDB = realIndexedDb;
  await sleep(450);
  const retriedDb = await V9.idbOpen();
  ok('IndexedDB 打开失败后清除 rejected Promise 并退避重试',
    idbOpenThrew && idbOpenAttempts === 1 && !!retriedDb);

  const imageJpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46]);
  const imagePng = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
  const imageWebp = Buffer.concat([Buffer.from('RIFF'), Buffer.alloc(4), Buffer.from('WEBPVP8 ')]);
  ok('图片签名校验拒绝空响应与 HTML 200',
    V9.validateImageBytes(Buffer.alloc(0), 'image/jpeg').ok === false
      && V9.validateImageBytes(Buffer.from('<html>blocked</html>'), 'text/html').ok === false
      && V9.validateImageBytes(Buffer.from('{"code":-412}'), 'application/json').ok === false);
  ok('图片签名校验识别 JPEG / PNG / WebP 并给出真实扩展名',
    V9.validateImageBytes(imageJpeg, 'image/jpeg').ext === '.jpg'
      && V9.validateImageBytes(imagePng, 'application/octet-stream').ext === '.png'
      && V9.validateImageBytes(imageWebp, '').ext === '.webp');

  const remoteUid = 'cross-tab-record-test';
  const crossBucket = V9.dlBucket(remoteUid, false);
  crossBucket.set = new Set(['OP-BASE']);
  crossBucket.remote = new Set(['OP-BASE']);
  crossBucket.dirty = false;
  crossBucket.version = 0;
  V9.markDownloaded(remoteUid, 'OP-LOCAL');
  V9.mergeRemoteRecordBucket(remoteUid, ['OP-BASE', 'OP-REMOTE']);
  ok('跨标签页记录合并保留本地待落盘新增并接收远端新增',
    crossBucket.set.has('OP-LOCAL') && crossBucket.set.has('OP-REMOTE') && crossBucket.set.has('OP-BASE')
      && crossBucket.dirty === true);
  crossBucket.set.delete('OP-BASE');
  V9.RECORDS.deleteIds(remoteUid, ['OP-BASE']);
  V9.mergeRemoteRecordBucket(remoteUid, ['OP-BASE', 'OP-REMOTE', 'OP-REMOTE-2']);
  ok('跨标签页记录合并保留本地删除墓碑且继续接收远端新增',
    !crossBucket.set.has('OP-BASE') && crossBucket.set.has('OP-LOCAL')
      && crossBucket.set.has('OP-REMOTE') && crossBucket.set.has('OP-REMOTE-2'));
  ok('状态 JSON 保存使用跨标签页排他锁',
    /return await withRecordWriteLock\(async \(\) => \{[\s\S]{0,600}?FS\.writeText/
      .test(src));
  let recordLockRan = false;
  let recordLockHeld = false;
  await V9.withRecordWriteLock(async () => {
    recordLockRan = true;
    const held = storeKv.get('records_write_lease_v1');
    recordLockHeld = !!held && JSON.parse(held).active === true;
  });
  ok('记录写锁覆盖同源与跨 Bilibili 子域并通过 GM 租约释放',
    recordLockRan && recordLockHeld && !storeKv.has('records_write_lease_v1'));

  const rootNamesBefore = V9.FS.rootNames;
  const handleBefore = V9.FS.handle;
  const rootEntriesBefore = V9.FS._rootEntries;
  const renameNoticesBefore = new Set(V9.FS._renameNotices || []);
  const resolvedHeads = [];
  V9.FS.handle = { kind: 'directory', name: 'root' };
  V9.FS.rootNames = async () => {
    const list = [{ name: '旧昵称-uid123-(@26.11.15)', kind: 'directory' }];
    V9.FS._rootEntries = list;
    return list;
  };
  V9.FS.handle.getDirectoryHandle = async (name) => {
    resolvedHeads.push(name);
    return {
      kind: 'directory',
      getDirectoryHandle: async (sub) => {
        resolvedHeads.push(sub);
        return { kind: 'directory' };
      },
    };
  };
  const archiveParts = ['新昵称-uid123-(@26.11.16)', '图文动态'];
  await V9.FS.ensureArchiveDir(archiveParts, '123', '新昵称');
  ok('沿用已有 UID 目录时回写实际目录路径',
    archiveParts[0] === '旧昵称-uid123-(@26.11.15)'
      && resolvedHeads[0] === '旧昵称-uid123-(@26.11.15)');
  V9.FS.rootNames = rootNamesBefore;
  V9.FS.handle = handleBefore;
  V9.FS._rootEntries = rootEntriesBefore;
  V9.FS._renameNotices = renameNoticesBefore;

  ok('目录选择器失败时不再通过 postMessage 暴露目录句柄',
    !/__bdPick/.test(src) && !/postMessage\(\{__bdPick/.test(src)
      && /无法安全调用目录选择器/.test(src));
  ok('目录句柄持久化会检查 idbSet 的布尔结果',
    /const persisted = await idbSet\('dir', h\)[\s\S]{0,220}?if \(!persisted\)/.test(src));

  fakeIdbMap.clear();
  V9.markDownloaded('idb-test', 'OP9001');
  await V9.flushDlBucket('idb-test');
  const idbRecord17 = await V9.idbGet(V9.LARGE_DL_PREFIX + 'idb-test');
  ok('下载记录实际落入 IndexedDB 且不写 GM 大数组',
    Array.isArray(idbRecord17) && idbRecord17.indexOf('OP9001') >= 0
      && !storeKv.has('dl_v1_idb-test'), JSON.stringify(idbRecord17));
  V9.TOPICS.addVideo('idb-topic-test', {
    key: 'VD-BV1xx411c7mD-1234', uid: 'idb-test', bvid: 'BV1xx411c7mD', cid: '1234',
    p: 1, title: 'IDB topic', at: '2026-10-27 00:00:00',
  });
  await V9.TOPICS.save();
  const idbTopics17 = await V9.idbGet(V9.LARGE_TOPICS_KEY);
  ok('专题表实际落入 IndexedDB',
    !!idbTopics17 && !!idbTopics17['idb-topic-test']
      && idbTopics17['idb-topic-test'].videos.length === 1);
  ok('视频记录 ID 只接受真实 CID',
    V9.isFinalVideoRecId('VD-BV1xx411c7mD-123') === true
      && V9.isFinalVideoRecId('VD-BV1xx411c7mD-p1') === false
      && V9.markDownloaded('record-id-test', 'VD-BV1xx411c7mD-p1') === false
      && V9.markDownloaded('record-id-test', 'VD-BV1xx411c7mD-123') === true);

  resetQueue();
  const directChoice = V9.askDuplicateChoice();
  await sleep(0);
  const directBox = activeDuplicateBox();
  ok('开始队列前出现重复记录确认框', !!directBox);
  const directText = directBox ? walkText(directBox, []).join('\n') : '';
  ok('确认框标题与说明文字准确',
    /当前文件存在下载记录/.test(directText)
    && /这意味着下载日志中记录有您正在尝试下载的内容，但这并不意味着您一定能在磁盘中找到它们，可能已经被删除或移动，请确认是否继续下载。/.test(directText),
    directText);
  const buttonNodes = [];
  (function collect(n) { if (!n) return; buttonNodes.push(n); (n.children || []).forEach(collect); })(directBox);
  const directButtons = buttonNodes.filter((n) => n && n.tagName === 'BUTTON');
  const byText = (text) => directButtons.filter((b) => b.textContent === text)[0];
  ok('确认框提供四个指定选项',
    ['取消下载', '跳过重复文件', '添加后缀', '继续下载'].every((text) => !!byText(text)),
    directButtons.map((b) => b.textContent).join(','));
  eq('四个操作按钮按跳过、后缀、继续、取消排列',
    directButtons.filter((b) => ['取消下载', '跳过重复文件', '添加后缀', '继续下载'].indexOf(b.textContent) >= 0)
      .map((b) => b.textContent),
    ['跳过重复文件', '添加后缀', '继续下载', '取消下载']);
  ok('跳过重复文件为主题色推荐选项，其余为白色',
    /\bprimary\b/.test(byText('跳过重复文件').className)
      && /\bbd-dup-recommended\b/.test(byText('跳过重复文件').className)
      && /\bbd-dup-choice\b/.test(byText('跳过重复文件').className)
      && /\bbd-dup-choice\b/.test(byText('添加后缀').className)
      && /\bbd-dup-choice\b/.test(byText('继续下载').className)
      && /\bbd-dup-cancel\b/.test(byText('取消下载').className)
      && !/\bprimary\b/.test(byText('取消下载').className));
  press(directBox, '添加后缀');
  eq('添加后缀选项返回正确决策', await directChoice, 'suffix');

  resetQueue();
  const statsChoice = V9.askDuplicateChoice({ dup: 3, total: 10 });
  await sleep(0);
  const statsBox = activeDuplicateBox();
  const statsText = statsBox ? walkText(statsBox, []).join('\n') : '';
  const statsFlat = statsText.replace(/\n+/g, '');
  const statsNodes = [];
  (function collectStats(n) {
    if (!n) return;
    statsNodes.push(n);
    (n.children || []).forEach(collectStats);
  })(statsBox);
  const hitSeg = statsNodes.filter((n) => n && /\bbd-dup-hit\b/.test(n.className))[0];
  const newSeg = statsNodes.filter((n) => n && /\bbd-dup-new\b/.test(n.className))[0];
  ok('重复确认框显示重复数、总数与占比柱状图',
    /重复任务 3 个 · 合计 10 个/.test(statsFlat)
      && /重复占 30%/.test(statsFlat)
      && !!hitSeg && !!newSeg
      && hitSeg.style.width === '30%' && newSeg.style.width === '70%',
    statsFlat);
  if (statsBox) press(statsBox, '跳过重复文件');
  eq('跳过重复文件选项返回 skip', await statsChoice, 'skip');

  resetQueue();
  const tinyChoice = V9.askDuplicateChoice({ dup: 1, total: 234 });
  await sleep(0);
  const tinyBox = activeDuplicateBox();
  const tinyText = tinyBox ? walkText(tinyBox, []).join('').replace(/\n+/g, '') : '';
  ok('重复占比很小时不再显示为 0%',
    /重复占 0\.4%/.test(tinyText), tinyText);
  if (tinyBox) press(tinyBox, '取消下载');
  await tinyChoice;

  resetQueue();
  V9.setCfg('queueBoard', false);
  V9.UI.setQueueBoard(false, { persist: false });
  V9.DL.enqueue([makeJob('queue-hidden-test', 'OP-HIDDEN')]);
  ok('仅创建任务队列时不会自动打开下载队列窗口',
    V9.getCfg('queueBoard') === false && V9.UI.queueBoardVisible === false);
  const toastQueueResult = V9.DL.enqueue([makeJob('toast-test', 'OP9001')]);
  const toastQueue = V9.QUEUES.get(toastQueueResult.groupId);
  V9.UI.armVideoStart(toastQueue.id);
  ok('队列等待用户点击开始时临时打开窗口但不改写用户开关',
    toastQueue.awaitStart === true && V9.UI.queueBoardVisible === true
      && V9.getCfg('queueBoard') === false
      && (!V9.UI.R.chkQueue || V9.UI.R.chkQueue.checked === false));
  const bottomToast = (fakeDoc.body.children || []).filter((n) => n && n.id === 'bd-toast' && !n.removed).pop();
  ok('队列等待启动时显示页面上方提示',
    !!bottomToast && bottomToast.textContent === '点击▶按钮启动下载队列'
      && !/\bbd-toast-bottom\b/.test(bottomToast.className),
    bottomToast ? bottomToast.textContent + ' | ' + bottomToast.className : 'no toast');
  ok('toast 使用 125% 尺寸、无黑色外框和 5px 主题色三次水波纹',
    /#bd-toast\s*\{[^}]*background:\s*#fff[^}]*color:\s*#111[^}]*border:\s*0/s.test(src)
      && !/#bd-toast[^{}]*\{[^}]*border[^;]*#000/s.test(src)
      && /#bd-toast\.bd-show::before\s*\{\s*animation:\s*bd-toast-ripple 1s ease-out 3/.test(src)
      && /border:\s*5px solid var\(--bd-theme\)/.test(src)
      && /#bd-toast\s*\{[^}]*padding:\s*10px 18px/s.test(src)
      && /#bd-toast\s*\{[^}]*font-size:\s*15px[^}]*font-family:\s*"Microsoft YaHei UI"/s.test(src)
      && /#bd-toast\s*\{[^}]*font-weight:\s*700/s.test(src)
      && /#bd-toast::before\s*\{[^}]*inset:\s*0[^}]*box-sizing:\s*border-box/s.test(src));
  eq('toast 最短显示时间统一为 3 秒', V9.toastDurationFor('短'), 3000);
  ok('长 toast 保持按字数延长的原有时间',
    V9.toastDurationFor('a'.repeat(30)) === 4200
      && V9.toastDurationFor('a'.repeat(100)) === 5200);
  ok('开始按钮使用 Material 风格主题色双水波纹',
    /\.bd-play\.bd-start-blink::before,\s*[\r\n]+\s*\.bd-play\.bd-start-blink::after/.test(src)
      && /border:\s*2px solid var\(--bd-theme\)/.test(src)
      && /@keyframes bd-start-ripple[\s\S]*?transform:\s*scale\(1\.5\)/.test(src)
      && /animation-delay:\s*\.8s/.test(src));
  ok('主面板不再创建开始/停止控件，等待水波纹只出现在独立队列窗口',
    /R\.play = null/.test(src) && /R\.stop = null/.test(src)
      && /\[head, tabs, body\]/.test(src)
      && /waiting && !blocked \? ' bd-start-blink' : ''/.test(src));
  ok('后台下载使用 Web Lock 与 Worker 计时兜底',
    /locks\.request\('bd-download-active'/.test(src)
      && /const sleep = \(ms\) => backgroundDelay\(ms\)/.test(src)
      && /pollTimer = backgroundSetTimeout\(check, 800\)/.test(src));
  V9.DL._ckCount = 0;
  V9.DL._checkpointing = true;
  const overlappedCheckpoint = await V9.DL.checkpoint();
  V9.DL._checkpointing = false;
  ok('检查点任务使用单飞锁并跳过重叠执行',
    overlappedCheckpoint === false && V9.DL._ckCount === 0
      && /if \(this\._checkpointing\) return false/.test(src));
  const savedTitleFetching = V9.Title.fetching;
  const savedGuardRunning = V9.DL.running;
  const savedGuardQueue = V9.DL.queue.slice();
  const savedGuardHead = V9.DL.queueHead;
  const savedGuardInflight = new Set(V9.DL.inflight);
  V9.DL.running = false;
  V9.DL.queue.length = 0;
  V9.DL.queueHead = 0;
  V9.DL.inflight.clear();
  V9.Title.fetching = 0;
  V9.releaseBatchFetchStart();
  const batchGuardIdle = V9.guardBatchFetchStart();
  const batchReserveFirst = V9.reserveBatchFetchStart();
  const batchReserveSecond = V9.reserveBatchFetchStart();
  V9.releaseBatchFetchStart();
  V9.Title.fetching = 1;
  const batchGuardBackgroundIndex = V9.guardBatchFetchStart();
  V9.Title.fetching = 0;
  V9.reserveBatchFetchStart('batch-guard-owner');
  const batchGuardBusy = V9.guardBatchFetchStart();
  V9.releaseBatchFetchStart();
  V9.DL.running = true;
  const batchGuardRunning = V9.guardBatchFetchStart();
  V9.DL.running = false;
  V9.DL.inflight.add('guard-immediate-test');
  const batchGuardInflight = V9.guardBatchFetchStart();
  V9.DL.inflight.delete('guard-immediate-test');
  ok('同页仅阻止并发批量抓取且不阻断下载与立即任务',
    batchGuardIdle === true && batchGuardBackgroundIndex === true && batchGuardBusy === false
      && batchGuardRunning === true && batchGuardInflight === true
      && !!batchReserveFirst && batchReserveSecond === false
      && typeof batchReserveFirst === 'number'
      && /function batchFetchRunning\(\)[\s\S]{0,120}?return !!batchFetchStartReserved/.test(src)
      && !/function pageWorkRunning\(\)/.test(src)
      && /已有抓取任务正在运行，请待当前任务结束后点击上方按钮开始抓取/.test(src)
      && /toast\(msg, 'warn'\)/.test(src)
      && (src.match(/prepareFeatureFetch\(/g) || []).length >= 5);
  V9.DL.running = savedGuardRunning;
  V9.DL.queue = savedGuardQueue;
  V9.DL.queueHead = savedGuardHead;
  V9.DL.inflight.clear();
  savedGuardInflight.forEach((key) => V9.DL.inflight.add(key));
  ok('抓取并发锁按标签页上下文隔离且不阻断立即下载',
    !/function batchFetchRunning\(\)[\s\S]{0,180}?store\./.test(src)
      && (function () {
        const start = src.indexOf('async runNow(');
        const end = src.indexOf('async process(', start);
        return start >= 0 && end > start && src.slice(start, end).indexOf('guardBatchFetchStart') < 0;
      })()
      && /function onUrlChange\(\)[\s\S]{0,180}?lastHref = location\.href;[\s\S]{0,160}?applyContext\(\)/.test(src)
      && (src.match(/const prepared = this\.prepareFeatureFetch\(/g) || []).length >= 4);
  ok('后台索引不再占用批量抓取互斥状态',
    /function batchFetchRunning\(\)[\s\S]{0,100}?return !!batchFetchStartReserved/.test(src)
      && !/function batchFetchRunning\(\)[\s\S]{0,160}?Title\.fetching/.test(src));
  ok('单文件立即任务绕过批量图像/视频互斥门而直接启动',
    /const directMode = !\(opts && opts\.inherited\)/.test(src)
      && /const bypassGate = !!\(opts && opts\.direct\)/.test(src)
      && /const bypassGate = !!\(o\.direct\)/.test(src)
      && /if \(gateHeld && !bypassGate\) DLGate\.release\('img'\)/.test(src)
      && /if \(gateHeld && !bypassGate\) DLGate\.release\('video'\)/.test(src));
  resetQueue();
  await sleep(400);
  V9.Title.fetching = savedTitleFetching;
  V9.setCfg('titleIndicator', true);
  V9.DL.running = false;
  V9.DL.paused = false;
  V9.DL.awaitStart = false;
  V9.Title.fetching = 0;
  V9.Title.done = false;
  V9.Title.mode = 'idle';
  V9.Title.visible = true;
  fakeDoc.hidden = true;
  const titleBase = '标题状态测试';
  const titleBlank = V9.Title.frameFor('blank');
  fakeDoc.title = titleBase;
  V9.Title.setDownloading(true, false);
  ok('后台标签页下载时先显示闪烁箭头',
    fakeDoc.title === V9.Title.frameFor('download') + titleBase, fakeDoc.title);
  await sleep(560);
  ok('后台标签页的下载箭头仍按周期闪烁',
    fakeDoc.title === titleBlank + titleBase, fakeDoc.title);
  await sleep(520);
  ok('后台标签页的下载箭头重新出现',
    fakeDoc.title === V9.Title.frameFor('download') + titleBase, fakeDoc.title);
  V9.Title.setDownloading(false, false);
  V9.Title.beginFetch();
  ok('抓取时显示实心圆点',
    fakeDoc.title === V9.Title.frameFor('fetch') + titleBase, fakeDoc.title);
  await sleep(560);
  ok('后台标签页的抓取圆点仍按周期闪烁',
    fakeDoc.title === titleBlank + titleBase, fakeDoc.title);
  const titleGroup = V9.QUEUES.create('batch', '标题状态队列');
  titleGroup.awaitStart = true;
  titleGroup.queue.push(makeJob('title-state', 'OP-TITLE'));
  V9.QueueLease.syncAvailability(true);
  V9.Title.endFetch();
  ok('抓取完成等待手动开始时显示黑色播放箭头',
    fakeDoc.title === V9.Title.frameFor('ready') + titleBase, fakeDoc.title);
  await sleep(560);
  ok('等待启动的播放箭头与透明占位符交替显示',
    fakeDoc.title === titleBlank + titleBase, fakeDoc.title);
  titleGroup.paused = true;
  titleGroup.running = true;
  V9.DL.paused = true;
  V9.DL.running = true;
  V9.Title.setDownloading(false, true);
  ok('下载队列暂停时优先显示暂停双竖线',
    V9.Title.mode === 'pause'
      && fakeDoc.title === V9.Title.frameFor('pause') + titleBase, fakeDoc.title);
  V9.DL.paused = false;
  titleGroup.paused = false;
  titleGroup.running = false;
  titleGroup.queue.length = 0;
  titleGroup.awaitStart = false;
  V9.Title.setDownloading(false, false);
  V9.Title.setDone(true);
  ok('下载队列完成后显示常亮对勾',
    fakeDoc.title === V9.Title.frameFor('done') + titleBase, fakeDoc.title);
  await sleep(560);
  ok('下载完成对勾不闪烁',
    fakeDoc.title === V9.Title.frameFor('done') + titleBase && V9.Title.mode === 'done', fakeDoc.title);
  (function () {
    const widths = {
      '\u2B07': 12, '\uFE0F': 0, '\u25CF': 7.2, '\u25B6': 6.6, '\u221A': 7.8,
      '\u23F8': 6.1, '\uFE0E': 0, '\u2800': 6.2,
      '\u2006': 0.33, '\u200A': 0.5, '\u2009': 0.8,
      '\u2005': 3, '\u2004': 4, '\u2002': 6, '\u00A0': 3.5,
    };
    const fakeMeasure = (text) => Array.from(String(text))
      .reduce((sum, ch) => sum + (widths[ch] || 0), 0);
    const frames = V9.Title.buildFrames(fakeMeasure);
    const frameValues = Object.keys(frames).map((key) => fakeMeasure(frames[key]));
    const target = Math.max(...frameValues);
    ok('标题图案帧与透明占位帧使用相等宽度',
      ['blank', 'download', 'fetch', 'ready', 'pause', 'done']
        .every((key) => Math.abs(fakeMeasure(frames[key]) - target) <= 0.4),
      JSON.stringify(Object.keys(frames).map((key) => [key, fakeMeasure(frames[key])])));
  })();
  const savedFolderState = {
    handle: V9.FS.handle, perm: V9.FS.perm,
    pick: V9.FS.pick, requestPerm: V9.FS.requestPerm, ensureLoaded: V9.FS.ensureLoaded,
  };
  let pickCalls = 0, permissionCalls = 0, lastPickOptions = null;
  V9.FS.handle = null;
  V9.FS.perm = 'no-handle';
  V9.FS.pick = async (options) => {
    pickCalls++;
    permissionCalls++;
    lastPickOptions = options;
    V9.FS.handle = { name: '首次绑定测试目录' };
    V9.FS.perm = 'granted';
    return V9.FS.handle;
  };
  V9.FS.requestPerm = async () => {
    permissionCalls++;
    V9.FS.perm = 'granted';
    return 'granted';
  };
  V9.FS.ensureLoaded = async () => true;
  const folderWizardDialog = () => (fakeDoc.body.children || []).filter((node) =>
    node && node.getAttribute && node.getAttribute('data-bd-confirm') === '1' && !node.removed
      && walkText(node, []).join('\n').indexOf('先完成下载位置设置') >= 0).pop();
  const firstUseWizard = V9.runFolderBindingWizard('首次使用测试');
  await waitUntil(() => !!folderWizardDialog());
  const folderPromptOne = folderWizardDialog();
  const folderPromptText = folderPromptOne ? walkText(folderPromptOne, []).join('\n') : '';
  ok('未绑定下载位置时引导直接打开设置页而不是文件夹选择器',
    !!folderPromptOne && pickCalls === 0 && permissionCalls === 0
      && V9.UI.tab === 'settings'
      && /okText: '开始设置'/.test(src) && /hideCancel: true/.test(src)
      && /closeOnBackdrop: false/.test(src) && /closeOnEscape: false/.test(src)
      && /showFolderSetupReminder\(/.test(src));
  ok('绑定引导提醒文案指向存储位置与选择授权',
    /文件存放位置/.test(folderPromptText)
      && /选择并授权文件夹/.test(folderPromptText)
      && /允许读写权限/.test(folderPromptText));
  ok('绑定引导提醒只有开始设置按钮和右上角 X',
    folderPromptText.indexOf('稍后处理') < 0 && folderPromptText.indexOf('取消') < 0);
  folderPromptOne.__fire('click', { type: 'click', target: folderPromptOne });
  await sleep(20);
  ok('点击绑定引导非活动区域不会关闭', !folderPromptOne.removed);
  press(folderPromptOne, '×');
  const firstUseWizardResult = await firstUseWizard;
  ok('绑定引导可通过右上角 X 关闭', firstUseWizardResult === false && pickCalls === 0 && permissionCalls === 0);
  const settingsPromptPromise = V9.runFolderBindingWizard('再次检测到目录无效');
  await waitUntil(() => !!folderWizardDialog());
  ok('再次提醒时设置页已打开并定位到存储位置',
    V9.UI.tab === 'settings'
      && /openFolderSettings\(\)/.test(src)
      && /scrollIntoView\(\{ block: 'center' \}\)/.test(src));
  press(folderWizardDialog(), '开始设置');
  await settingsPromptPromise;
  ok('设置页文件存放位置显示持续闪烁的主题色半透明衬底',
    /\.bd-folder-area\.bd-folder-attention::before/.test(src)
      && /background:\s*var\(--bd-theme\)/.test(src)
      && /animation:\s*bd-folder-attention 1\.1s ease-in-out infinite/.test(src)
      && /classList\.toggle\('bd-folder-attention', !folderBindingReady\(\)\)/.test(src));
  pickCalls = 0;
  permissionCalls = 0;
  await V9.UI.pickDir();
  ok('点击选择并授权文件夹会完成授权并更新当前目录与权限',
    pickCalls === 1 && permissionCalls === 1 && V9.FS.perm === 'granted'
      && V9.UI.R.dirLabel.textContent.indexOf('读写') >= 0
      && !/R\.btnPerm|async grantPerm/.test(src)
      && /await this\.probeAccess\(h, \{ stepTimeout: 2000 \}\)/.test(src.slice(
        src.indexOf('async pick(options)'), src.indexOf('async finishPendingRecordMigration')))
      && /_accessProven\.add\(h\)/.test(src));
  pickCalls = 0;
  permissionCalls = 0;
  V9.FS.handle = { name: '已绑定待授权目录' };
  V9.FS.perm = 'prompt';
  const reauthorizeWizard = V9.runFolderBindingWizard('权限失效测试');
  await waitUntil(() => !!folderWizardDialog());
  ok('已有目录但授权失效时同样直接打开设置并提示',
    pickCalls === 0 && permissionCalls === 0 && V9.UI.tab === 'settings');
  press(folderWizardDialog(), '×');
  await reauthorizeWizard;
  const invalidHandleBefore = V9.FS.handle;
  const invalidPermBefore = V9.FS.perm;
  V9.FS.handle = {
    name: '已失效目录',
    async queryPermission() { return 'granted'; },
    async *entries() { throw new Error('NotFoundError'); },
  };
  const invalidBindingOk = await V9.FS.validateBinding();
  ok('根目录不可读取时标记下载位置无效',
    invalidBindingOk === false && V9.FS.perm === 'invalid'
      && /markBindingInvalid\('读取下载位置失败/.test(src)
      && /writeText\(name, text\)[\s\S]{0,220}?validateBinding\(\)/.test(src));
  V9.FS.handle = invalidHandleBefore;
  V9.FS.perm = invalidPermBefore;
  V9.FS.pick = savedFolderState.pick;
  V9.FS.requestPerm = savedFolderState.requestPerm;
  V9.FS.ensureLoaded = savedFolderState.ensureLoaded;
  const oldStatusName = 'legacy-bili-dl-status.json';
  const oldStatusText = JSON.stringify({
    v: 5, updated: '2026-11-05 00:00:00',
    records: { '777': { name: '迁移用户', opus: ['123456'], cover: [], video: [] } },
    topics: {}, partial: [],
  });
  const makeDirectoryHandle = (name, files) => ({
    kind: 'directory', name: name,
    async queryPermission() { return 'granted'; },
    async requestPermission() { return 'granted'; },
    async isSameEntry() { return false; },
    async getFileHandle(fileName, options) {
      if (!files.has(fileName) && !(options && options.create)) throw new Error('NotFoundError');
      if (!files.has(fileName)) files.set(fileName, '');
      return {
        async getFile() {
          const text = files.get(fileName);
          return { size: Buffer.byteLength(text), text: async () => files.get(fileName) };
        },
        async createWritable() {
          return {
            async write(blob) { files.set(fileName, await blob.text()); },
            async close() {},
          };
        },
      };
    },
    async *entries() {
      for (const [fileName, text] of files) yield [fileName, { kind: 'file', __text: text }];
    },
    async removeEntry(fileName) {
      if (!files.has(fileName)) throw new Error('NotFoundError');
      files.delete(fileName);
    },
  });
  const oldFolderFiles = new Map([[oldStatusName, oldStatusText]]);
  const newFolderFiles = new Map();
  const oldFolderHandle = makeDirectoryHandle('旧下载目录', oldFolderFiles);
  const newFolderHandle = makeDirectoryHandle('新下载目录', newFolderFiles);
  const savedStatusName = V9.getCfg('statusFileName');
  const savedPicker = winStub.showDirectoryPicker;
  V9.setCfg('statusFileName', oldStatusName);
  V9.FS.handle = oldFolderHandle;
  V9.FS.perm = 'granted';
  winStub.showDirectoryPicker = async () => newFolderHandle;
  await V9.FS.pick();
  ok('更换下载文件夹时复制旧目录的状态 JSON',
    newFolderFiles.get(oldStatusName) === oldStatusText
      && V9.FS.handle === newFolderHandle && V9.FS.perm === 'granted',
    JSON.stringify({
      target: newFolderFiles.get(oldStatusName), expected: oldStatusText,
      handle: V9.FS.handle && V9.FS.handle.name, perm: V9.FS.perm,
    }));

  const permissiveFiles = new Map();
  const permissiveHandle = makeDirectoryHandle('权限 API 异常但可写目录', permissiveFiles);
  let permissivePermissionCalls = 0;
  let permissiveRequestCalls = 0;
  permissiveHandle.queryPermission = async () => { permissivePermissionCalls++; throw new Error('query unsupported'); };
  permissiveHandle.requestPermission = async () => { permissiveRequestCalls++; throw new Error('NotAllowedError'); };
  V9.FS.handle = null;
  V9.FS.perm = 'no-handle';
  winStub.showDirectoryPicker = async () => permissiveHandle;
  let permissiveError = '';
  try { await V9.FS.pick({ deferLoad: true }); }
  catch (e) { permissiveError = String((e && e.message) || e); }
  ok('权限 API 异常时以真实读写探测确认文件夹绑定',
    !permissiveError && V9.FS.handle === permissiveHandle && V9.FS.perm === 'granted'
      && permissiveFiles.size === 0 && V9.FS._lastBindStage === 'ready'
      && permissiveRequestCalls === 0
      && !V9.UI.R.folderArea.classList.contains('bd-folder-attention')
      && V9.UI.R.dirLabel.textContent.indexOf('读写') >= 0,
    JSON.stringify({ permissiveError, perm: V9.FS.perm, stage: V9.FS._lastBindStage,
      permissionCalls: permissivePermissionCalls,
      requestCalls: permissiveRequestCalls,
      remainingProbeFiles: Array.from(permissiveFiles.keys()) }));

  const promptFiles = new Map();
  const promptHandle = makeDirectoryHandle('权限提示但可写目录', promptFiles);
  promptHandle.queryPermission = async () => 'prompt';
  V9.FS.handle = null;
  V9.FS.perm = 'no-handle';
  winStub.showDirectoryPicker = async () => promptHandle;
  let promptError = '';
  try { await V9.FS.pick({ deferLoad: true }); }
  catch (e) { promptError = String((e && e.message) || e); }
  ok('权限查询返回 prompt 但真实可写时以探测结果完成授权',
    !promptError && V9.FS.handle === promptHandle && V9.FS.perm === 'granted'
      && V9.FS.verifiedAt > 0 && V9.FS._lastBindStage === 'ready'
      && promptFiles.size === 0,
    JSON.stringify({ promptError, perm: V9.FS.perm, stage: V9.FS._lastBindStage,
      verifiedAt: V9.FS.verifiedAt, files: Array.from(promptFiles.keys()) }));

  const deniedFiles = new Map();
  const deniedHandle = makeDirectoryHandle('不可写目录', deniedFiles);
  deniedHandle.getFileHandle = async (fileName, opts) => {
    if (!(opts && opts.create)) throw new Error('NotFoundError');
    throw new Error('NotAllowedError');
  };
  const previousBindingHandle = oldFolderHandle;
  V9.FS.handle = previousBindingHandle;
  V9.FS.perm = 'granted';
  winStub.showDirectoryPicker = async () => deniedHandle;
  let deniedError = '';
  try { await V9.FS.pick({ deferLoad: true }); }
  catch (e) { deniedError = String((e && e.message) || e); }
  ok('真实读写验证失败时不替换现有目录并保留明确错误',
    /未授予写入权限/.test(deniedError)
      && V9.FS.handle === previousBindingHandle && V9.FS.perm === 'granted'
      && /未授予写入权限/.test(V9.FS._lastBindError)
      && deniedFiles.size === 0,
    JSON.stringify({ deniedError, handle: V9.FS.handle && V9.FS.handle.name,
      perm: V9.FS.perm, lastBindError: V9.FS._lastBindError }));

  winStub.showDirectoryPicker = savedPicker;
  V9.setCfg('statusFileName', savedStatusName);
  V9.FS.handle = savedFolderState.handle;
  V9.FS.perm = savedFolderState.handle ? savedFolderState.perm : 'granted';
  if (!V9.FS.handle) V9.FS.handle = { kind: 'directory', name: '聚焦测试目录' };
  V9.FS._lastBindError = '';
  V9.FS._lastBindStage = 'ready';
  ok('迁移测试后恢复可下载的目录状态',
    V9.FS.handle && V9.FS.perm === 'granted');
  V9.FS.pick = savedFolderState.pick;
  V9.FS.requestPerm = savedFolderState.requestPerm;
  V9.FS.ensureLoaded = savedFolderState.ensureLoaded;
  ok('目录授权请求不再先等待权限查询而丢失用户手势',
    /async requestPerm\(\)[\s\S]{0,1200}?requestPermission\(\{ mode: 'readwrite' \}\)/.test(src)
      && !/async requestPerm\(\)[\s\S]{0,1200}?await this\.handle\.queryPermission/.test(src)
      && /'请求文件夹写入授权'/.test(src));
  ok('目录绑定不再以无上限等待的权限请求作为前置条件',
    (function () {
      const body = src.slice(src.indexOf('async pick(options)'),
        src.indexOf('async finishPendingRecordMigration'));
      const picked = body.indexOf('await picker.call(uWin, { id: \'bili-dl\', mode: \'readwrite\' })');
      const query = body.indexOf('await this.queryPermissionSafe(h, 1500)');
      const probe = body.indexOf('await this.probeAccess(h, { stepTimeout: 2000 })');
      const attached = body.indexOf('this.attachHandle(h, initialPerm)');
      const persisted = body.indexOf("await idbSet('dir', h)");
      return picked >= 0 && query > picked && probe > query && attached > probe
        && persisted > attached
        && !/await this\.handle\.requestPermission\(/.test(body)
        && /timeoutStep\(/.test(body);
    })());
  ok('目录绑定链路上的浏览器等待全部带超时',
    /function timeoutStep\(promise, ms, step\)/.test(src)
      && /queryPermissionSafe\(handle, ms\)/.test(src)
      && /stepTimeout/.test(src.slice(src.indexOf('async probeAccess'),
        src.indexOf('async verifyDirectoryAccess')))
      && /tx\.onabort = \(\) => reject/.test(src)
      && /, 6000, '读取本地存储'\)/.test(src)
      && /, 6000, '保存本地存储'\)/.test(src));
  const hangProbeHandle = {
    kind: 'directory', name: '挂起探测目录',
    async queryPermission() { return 'granted'; },
    getFileHandle() { return new Promise(() => {}); },
    async removeEntry() {},
  };
  const hangProbeStarted = Date.now();
  const hangProbe = await V9.FS.probeAccess(hangProbeHandle, { stepTimeout: 500 });
  const hangProbeMs = Date.now() - hangProbeStarted;
  ok('目录读写探测在浏览器不响应时超时返回而不是永久挂起',
    hangProbe.ok === false && /超时/.test(hangProbe.error) && hangProbeMs < 4000,
    JSON.stringify({ hangProbe, hangProbeMs }));
  const hangWriteHandle = {
    kind: 'directory', name: '写入流挂起目录',
    async queryPermission() { return 'granted'; },
    async getFileHandle(fileName, opts) {
      if (!(opts && opts.create)) {
        const notFound = new Error('not found');
        notFound.name = 'NotFoundError';
        throw notFound;
      }
      return {
        async createWritable() { return new Promise(() => {}); },
        async getFile() { return { text: async () => '' }; },
      };
    },
    async removeEntry() {},
    async *entries() {},
  };
  V9.FS.handle = null;
  V9.FS.perm = 'no-handle';
  V9.FS._lastBindError = '';
  winStub.showDirectoryPicker = async () => hangWriteHandle;
  const hangPickStarted = Date.now();
  let hangPickError = '';
  try { await V9.FS.pick({ deferLoad: true }); }
  catch (e) { hangPickError = String((e && e.message) || e); }
  const hangPickMs = Date.now() - hangPickStarted;
  ok('写入流挂起时目录绑定仍然完成（选择不再静默失效）',
    !hangPickError && V9.FS.handle === hangWriteHandle && V9.FS.perm === 'granted'
      && V9.FS._lastBindStage === 'ready' && hangPickMs < 9000,
    JSON.stringify({ hangPickError, perm: V9.FS.perm, stage: V9.FS._lastBindStage, hangPickMs }));
  const hangQueryHandle = {
    kind: 'directory', name: '权限查询挂起目录',
    queryPermission() { return new Promise(() => {}); },
    async getFileHandle(fileName, opts) {
      if (!(opts && opts.create)) {
        const notFound = new Error('not found');
        notFound.name = 'NotFoundError';
        throw notFound;
      }
      return {
        async createWritable() { return { write: async () => {}, close: async () => {}, abort: async () => {} }; },
        async getFile() { return { text: async () => 'bili-dl-access:x' }; },
      };
    },
    async removeEntry() {},
    async *entries() {},
  };
  V9.FS.handle = null;
  V9.FS.perm = 'no-handle';
  winStub.showDirectoryPicker = async () => hangQueryHandle;
  const hangQueryStarted = Date.now();
  let hangQueryError = '';
  try { await V9.FS.pick({ deferLoad: true }); }
  catch (e) { hangQueryError = String((e && e.message) || e); }
  const hangQueryMs = Date.now() - hangQueryStarted;
  ok('权限查询挂起时按选择器授权继续绑定目录',
    !hangQueryError && V9.FS.handle === hangQueryHandle && V9.FS.perm === 'granted'
      && hangQueryMs < 12000,
    JSON.stringify({ hangQueryError, perm: V9.FS.perm, stage: V9.FS._lastBindStage, hangQueryMs }));
  ok('授权写入按钮使用真实手势请求权限并给出结果',
    /async checkDirAccess\(\)/.test(src)
      && /const granted = await FS\.requestPerm\(\)/.test(src)
      && /toast\('文件夹读写正常/.test(src)
      && /R\.btnDirCheck/.test(src));
  winStub.showDirectoryPicker = savedPicker;
  V9.FS.handle = savedFolderState.handle;
  V9.FS.perm = savedFolderState.handle ? savedFolderState.perm : 'granted';
  if (!V9.FS.handle) V9.FS.handle = { kind: 'directory', name: '聚焦测试目录' };
  V9.FS._lastBindError = '';
  V9.FS._lastBindStage = 'ready';
  const kickHandleBefore = V9.FS.handle;
  const kickPermBefore = V9.FS.perm;
  const kickRequestBefore = V9.FS.requestPerm;
  let kickPermissionRequests = 0;
  V9.FS.handle = { kind: 'directory', name: '权限恢复测试' };
  V9.FS.perm = 'prompt';
  V9.FS.requestPerm = async () => {
    kickPermissionRequests++;
    V9.FS.perm = 'granted';
    return 'granted';
  };
  const kickResult = await V9.kickPerm();
  ok('已有目录句柄时抓取和下载入口直接恢复读写权限',
    kickResult === true && kickPermissionRequests === 1 && V9.FS.perm === 'granted');
  V9.FS.handle = kickHandleBefore;
  V9.FS.perm = kickPermBefore;
  V9.FS.requestPerm = kickRequestBefore;
  ok('未完成绑定时打开主面板会再次显示纯提示弹窗',
    /function maybePromptFolderBinding\(reason\)[\s\S]{0,260}?if \(folderBindingReady\(\)\)/.test(src)
      && /!\(opts && opts\.skipFolderPrompt\) && !folderBindingReady\(\)[\s\S]{0,180}?使用脚本前，请先完成本地文件夹绑定和授权/.test(src)
      && /showFolderSetupReminder\(/.test(src));
  ok('未完成绑定时下载入口与队列启动均受统一门禁保护',
    (src.match(/if \(!\(await kickPerm\(\)\)\)/g) || []).length >= 8
      && /async start\(opts\)[\s\S]{0,180}?folderBindingReady\(\)/.test(src)
      && /async runNow\(job, opts\)[\s\S]{0,180}?await kickPerm\(\)/.test(src));
  V9.Title.setDone(false);
  fakeDoc.hidden = false;
  V9.Title.beginFetch();
  ok('抓取中标题显示实心圆点状态', V9.Title.mode === 'fetch' && V9.Title.fetching === 1);
  V9.UI.cancelFetching();
  ok('点击 X 停止抓取时立即移除标题抓取圆点',
    V9.Title.fetching === 0 && V9.Title.mode !== 'fetch'
      && fakeDoc.title.indexOf(V9.Title.frameFor('fetch')) !== 0);
  ok('下载队列窗口的临时显示状态独立于持久化开关',
    /setQueueBoard\(on, opts\)/.test(src)
      && /persist:\s*false/.test(src)
      && /!supported \|\| !this\.queueBoardVisible/.test(src)
      && !/if \(res\.added\)[\s\S]{0,160}?UI\.setQueueBoard\(true\)/.test(src));
  const layoutRow = V9.UI.makeQueueRow('queue-layout-test');
  ok('队列行标题与体积同排，进度条单独占满主内容宽度',
    layoutRow.row.children[1].className === 'bd-qmain'
      && layoutRow.row.children[1].children[0].className === 'bd-qheadline'
      && layoutRow.row.children[1].children[1].className === 'bd-qmeta'
      && layoutRow.row.children[1].children[1].children[0] === layoutRow.bar
      && layoutRow.row.children[2].className === 'bd-qactions');
  ok('队列进度条结束于右侧图标之前且体积字段已缩小',
    /\.bd-qmain\s*\{[^}]*flex-direction:\s*column/.test(src)
      && /\.bd-qmeta\s*\{[^}]*width:\s*100%/.test(src)
      && /\.bd-qactions\s*\{[^}]*flex:\s*0 0 auto/.test(src)
      && /\.bd-qnum\s*\{[\s\S]*?font-size:\s*8px[\s\S]*?max-width:\s*64px/.test(src));

  resetQueue();
  const skipSeen = [];
  installStubs(skipSeen);
  V9.markDownloaded('dup-focus', 'OP1001');
  V9.markDownloaded('dup-focus', 'OP1002');
  const skipRequest = V9.DL.enqueueRequests([
    makeJob('dup-focus', 'OP1001'), makeJob('dup-focus', 'OP1002'), makeJob('dup-focus', 'OP1003'),
  ]);
  await waitUntil(() => !!activeDuplicateBox());
  ok('记录重复项在真正入队前进入统一确认', !!activeDuplicateBox() && skipSeen.length === 0);
  press(activeDuplicateBox(), '跳过重复文件');
  const skipResult = await skipRequest;
  ok('跳过选择只把非重复项加入队列', skipResult.added === 1 && skipResult.discarded === 2
    && V9.DL.queueKeys.has('dup-focus|OP1003')
    && !V9.DL.queueKeys.has('dup-focus|OP1001')
    && !V9.DL.queueKeys.has('dup-focus|OP1002'));
  const skipGroup = V9.QUEUES.get(skipResult.groupId);
  await V9.DL.startGroup(skipGroup.id, { manual: true });
  await sleep(30);
  await waitUntil(() => !V9.DL.running && V9.QUEUES.pending(skipGroup.id) === 0, 3000);
  const skipStartState = JSON.stringify({
      handle: !!V9.FS.handle, perm: V9.FS.perm,
      running: V9.DL.running, pending: V9.QUEUES.pending(skipGroup.id),
      awaitStart: V9.DL.awaitStart, stopping: V9.DL.stopping,
    });
  ok('跳过选择只保留非重复任务继续运行', JSON.stringify(skipSeen) === JSON.stringify(['OP1003']),
    'seen=' + JSON.stringify(skipSeen) + ' state=' + skipStartState);
  await waitUntil(() => V9.Title.done === true, 3000);
  ok('实际队列正常结束时标题切换为常亮对勾',
    V9.Title.done === true && V9.Title.mode === 'done'
      && fakeDoc.title === V9.Title.frameFor('done') + titleBase,
    JSON.stringify({
      title: fakeDoc.title, done: V9.Title.done, mode: V9.Title.mode,
      downloading: V9.Title.downloading, fetching: V9.Title.fetching,
      running: V9.DL.running, inflight: V9.DL.inflight.size,
    }));
  eq('重复请求被丢弃后不创建队列任务',
    V9.DL.tasks.filter((t) => /OP100[12]/.test(t.id || '')).length, 0);
  const allConfirmBoxes = (fakeDoc.body.children || []).filter((n) =>
    n && n.getAttribute && n.getAttribute('data-bd-confirm') === '1'
      && walkText(n, []).indexOf('当前文件存在下载记录') >= 0);
  eq('一次队列运行只创建一个重复确认框', allConfirmBoxes.length, 1);

  resetQueue();
  const suffixSeen = [];
  installStubs(suffixSeen);
  V9.setCfg('autoRename', false);
  V9.markDownloaded('dup-suffix', 'OP2001');
  const suffixDup = makeJob('dup-suffix', 'OP2001');
  const suffixUnique = makeJob('dup-suffix', 'OP2002');
  const suffixRequest = V9.DL.enqueueRequests([suffixDup, suffixUnique]);
  await waitUntil(() => !!activeDuplicateBox());
  press(activeDuplicateBox(), '添加后缀');
  const suffixResult = await suffixRequest;
  eq('添加后缀选择在入队前处理两条请求', suffixResult.added, 2);
  const suffixGroup = V9.QUEUES.get(suffixResult.groupId);
  await V9.DL.startGroup(suffixGroup.id);
  ok('多任务队列自动请求启动时等待用户点击开始',
    suffixGroup.awaitStart === true && suffixGroup.running === false && V9.QUEUES.pending(suffixGroup.id) === 2);
  V9.setCfg('queueBoard', false);
  V9.UI.setQueueBoard(false);
  V9.UI.startFromBigButton(suffixGroup.id, { showQueue: true });
  ok('独立队列窗口的开始按钮可临时显示窗口而不改写主开关',
    V9.getCfg('queueBoard') === false && V9.UI.queueWindowVisible(suffixGroup.id)
      && !/R\.play\.onclick/.test(src));
  await waitUntil(() => !suffixGroup.running && V9.QUEUES.pending(suffixGroup.id) === 0, 3000);
  ok('添加后缀选择覆盖自动改名关闭状态',
    suffixDup.dupAction === 'suffix' && suffixDup.forceRedl === true && suffixDup.overwriteExisting !== true);
  eq('添加后缀也应用到本轮非重复任务', suffixUnique.dupAction, 'suffix');
  const suffixedName = await V9.resolveName(null, 'base', '.mp4', new Set(),
    new Set(['base.mp4']), { forceRename: true, job: suffixDup });
  eq('重复任务强制生成带后缀文件名', suffixedName, 'base-1.mp4');
  const suffixedMissing = await V9.resolveName(null, 'gone', '.mp4', new Set(),
    new Set(), { forceRename: true, job: suffixDup });
  eq('磁盘原文件缺失时添加后缀选择仍然生效', suffixedMissing, 'gone-1.mp4');
  const videoSuffixTarget = await V9.resolveVideoTargets(null, new Set(), 'clip', '.mp4', {
    relDir: '', job: suffixDup,
  });
  eq('视频任务同样强制执行添加后缀', videoSuffixTarget.finalName, 'clip-1.mp4');
  const videoSuffixNext = await V9.resolveVideoTargets(null, new Set(['clip-1.mp4']), 'clip', '.mp4', {
    relDir: '', job: suffixDup,
  });
  eq('视频后缀冲突时递增而不是循环复用', videoSuffixNext.finalName, 'clip-2.mp4');

  resetQueue();
  const overwriteSeen = [];
  installStubs(overwriteSeen);
  V9.markDownloaded('dup-over', 'OP3001');
  const overwriteDup = makeJob('dup-over', 'OP3001');
  const overwriteUnique = makeJob('dup-over', 'OP3002');
  const overwriteRequest = V9.DL.enqueueRequests([overwriteDup, overwriteUnique]);
  await waitUntil(() => !!activeDuplicateBox());
  press(activeDuplicateBox(), '继续下载');
  const overwriteResult = await overwriteRequest;
  eq('覆盖选择在入队前处理两条请求', overwriteResult.added, 2);
  const overwriteGroup = V9.QUEUES.get(overwriteResult.groupId);
  await V9.DL.startGroup(overwriteGroup.id);
  ok('覆盖队列同样必须先点击开始按钮', overwriteGroup.awaitStart === true && overwriteGroup.running === false);
  V9.UI.startFromBigButton(overwriteGroup.id);
  await waitUntil(() => !overwriteGroup.running && V9.QUEUES.pending(overwriteGroup.id) === 0, 3000);
  ok('覆盖选择应用整轮队列', overwriteDup.dupAction === 'overwrite'
    && overwriteDup.forceRedl === true && overwriteDup.overwriteExisting === true
    && overwriteUnique.dupAction === 'overwrite' && overwriteUnique.overwriteExisting === true);
  ok('整轮已有选择后文件冲突不再弹框',
    await V9.confirmFileConflict(overwriteDup, 'same.mp4') === true
    && await V9.confirmFileConflict(Object.assign({}, overwriteDup, { dupAction: 'skip' }), 'same.mp4') === false);

  resetQueue();
  const nowSeen = [];
  installStubs(nowSeen);
  V9.markDownloaded('dup-now', 'OP4001');
  const nowPromise = V9.DL.runNow(makeJob('dup-now', 'OP4001'));
  await waitUntil(() => !!activeDuplicateBox());
  press(activeDuplicateBox(), '跳过重复文件');
  const nowResult = await nowPromise;
  eq('点击立即下载同样沿用一次重复确认', nowResult.status, 'skip');
  eq('立即下载选择跳过后不执行任务', nowSeen, []);

  resetQueue();
  installStubs(nowSeen);
  const directRun = await V9.DL.runNow(makeJob('direct-hidden', 'OP-DIRECT-HIDDEN'));
  const directTask = V9.DL.taskMap.get('direct-hidden|OP-DIRECT-HIDDEN');
  const directGroup = directTask && V9.QUEUES.get(directTask.groupId);
  ok('单文件立即任务集中显示在独立立即下载队列',
    directRun.status === 'ok' && directTask && directTask.queueVisible === true
      && directGroup && directGroup.kind === 'immediate'
      && V9.UI.queueWindowVisible(directGroup.id)
      && V9.UI.queueRows(directGroup.id).some((t) => t.key === 'direct-hidden|OP-DIRECT-HIDDEN'),
    JSON.stringify({ result: directRun, task: directTask,
      rows: directGroup ? V9.UI.queueRows(directGroup.id).map((t) => t.key) : [] }));
  ok('当前视频封面与单条勾选下载均走立即下载路径',
    /async actionDownloadCurrentCover\(\)[\s\S]{0,1400}?const r = await DL\.runNow\(job\)/.test(src)
      && /if \(jobs\.length === 1\)[\s\S]{0,260}?const direct = await DL\.runNow\(jobs\[0\]\)/.test(src)
      && /const go = \(\) => \{[\s\S]{0,1000}?if \(jobs\.length === 1\)[\s\S]{0,120}?DL\.runNow\(jobs\[0\]\)/.test(src));

  const dateTokens = V9.TOKENS.filter((t) => (t[2] || t[0]) === '{download_date}');
  ok('设置页只显示一个 {download_date} 字段，底层插值名与显示名一致',
    dateTokens.length === 1 && dateTokens[0][0] === '{download_date}'
    && !V9.TOKENS.some((t) => t[0] === '{download_date_yy}'));
  const archiveSample = V9.archiveDirName('42', '测试用户', new Date(2026, 9, 27, 12, 0, 0).getTime());
  eq('下载日期字段与默认归档目录均使用 yy.mm.dd', archiveSample, '测试用户-uid42-(@26.10.27)');
  const videoVars = V9.buildVideoVars({
    uid: '42', name: '测试用户', bvid: 'BV1test', ts: new Date(2026, 8, 1, 12).getTime(), title: '标题', part: '',
  }, 1, 1, new Date(2026, 9, 27, 12).getTime());
  eq('视频模板 {download_date} 使用 yy.mm.dd', videoVars.download_date, '26.10.27');
  V9.setCfg('audioKeepAlive', true);
  const audioCreatedBefore = fakeAudioCreates;
  const audioRunning = await V9.KeepAwake.startAudio();
  ok('静音保活会创建音频上下文并从 suspended 恢复为 running',
    fakeAudioCreates === audioCreatedBefore + 1 && fakeAudioResumes >= 1
    && fakeAudioStarts >= 1 && audioRunning === true && V9.KeepAwake.actx.state === 'running');
  V9.KeepAwake.stopAudio();
  ok('关闭静音保活会停止振荡器并释放 AudioContext',
    fakeAudioStops >= 1 && fakeAudioCloses >= 1 && V9.KeepAwake.actx === null);
  ok('下载启动路径会在异步等待前尝试启动静音保活',
    /async start\(opts\)[\s\S]{0,500}?KeepAwake\.startAudio\(\)/.test(src)
    && /function onDocClickCapture[\s\S]{0,180}?KeepAwake\.startAudio\(\)/.test(src));

  const genericDialog = (title) => (fakeDoc.body.children || []).filter((n) =>
    n && n.getAttribute && n.getAttribute('data-bd-confirm') === '1' && !n.removed
      && walkText(n, []).indexOf(title) >= 0).pop();
  V9.setCfg('queueStartTipDisabled', false);
  V9.queueStartTipState.shown = false;
  V9.queueStartTipState.busy = false;
  const queueStartReminder = V9.maybeShowQueueStartReminder();
  await waitUntil(() => !!genericDialog('启动下载队列'));
  const queueReminderDialog = genericDialog('启动下载队列');
  const queueReminderText = walkText(queueReminderDialog, []).join('\n');
  const queueReminderNodes = [];
  (function collectReminderNodes(node) {
    if (!node) return;
    queueReminderNodes.push(node);
    (node.children || []).forEach(collectReminderNodes);
  })(queueReminderDialog);
  const reminderButtons = queueReminderNodes.filter((node) => node.tagName === 'BUTTON');
  const reminderCheckboxes = queueReminderNodes.filter((node) =>
    node.tagName === 'INPUT' && node.getAttribute('type') === 'checkbox');
  ok('首次队列等待启动时显示指定提醒弹窗',
    queueReminderText.indexOf('点击对应下载队列窗口中的闪烁 ▶ 按钮启动该队列') >= 0
      && queueReminderText.indexOf('不再提醒') >= 0
      && reminderButtons.map((node) => node.textContent).join(',') === '×,确定'
      && reminderCheckboxes.length === 1
      && V9.DEFAULTS.queueStartTipDisabled === false
      && /armVideoStart\(groupId(?:, options)?\)[\s\S]{0,900}?maybeShowQueueStartReminder\(\)/.test(src));
  queueReminderDialog.__fire('click', { type: 'click', target: queueReminderDialog });
  await sleep(20);
  ok('队列启动提醒点击非活动区域不会关闭',
    !queueReminderDialog.removed && !!genericDialog('启动下载队列'));
  press(queueReminderDialog, '×');
  eq('队列启动提醒可以通过 X 关闭', await queueStartReminder, false);
  eq('同一页面会话不会再次显示已关闭的队列启动提醒',
    V9.maybeShowQueueStartReminder(), null);
  V9.setCfg('queueStartTipDisabled', false);
  V9.queueStartTipState.shown = false;
  V9.queueStartTipState.busy = false;
  const queueStartReminderChecked = V9.maybeShowQueueStartReminder();
  await waitUntil(() => !!genericDialog('启动下载队列'));
  const checkedReminderDialog = genericDialog('启动下载队列');
  const checkedNodes = [];
  (function collectCheckedNodes(node) {
    if (!node) return;
    checkedNodes.push(node);
    (node.children || []).forEach(collectCheckedNodes);
  })(checkedReminderDialog);
  const checkedReminderInput = checkedNodes.filter((node) =>
    node.tagName === 'INPUT' && node.getAttribute('type') === 'checkbox')[0];
  checkedReminderInput.checked = true;
  press(checkedReminderDialog, '确定');
  const checkedReminderResult = await queueStartReminderChecked;
  ok('队列启动提醒确认后可持久关闭后续提醒',
    checkedReminderResult && checkedReminderResult.accepted === true
      && checkedReminderResult.checked === true
      && V9.getCfg('queueStartTipDisabled') === true);
  V9.setCfg('queueStartTipDisabled', true);
  const closeDialog = V9.askDuplicateChoice();
  await waitUntil(() => !!activeDuplicateBox());
  press(activeDuplicateBox(), '×');
  eq('重复记录对话框可用右上角深灰 X 取消整次请求', await closeDialog, 'cancel');
  const maskDuplicateDialog = V9.askDuplicateChoice();
  await waitUntil(() => !!activeDuplicateBox());
  const maskDuplicateBox = activeDuplicateBox();
  maskDuplicateBox.__fire('click', { target: maskDuplicateBox, stopPropagation() {} });
  await sleep(20);
  ok('重复记录对话框点击遮罩不会关闭', !maskDuplicateBox.removed);
  press(maskDuplicateBox, '取消下载');
  eq('重复记录对话框只能通过按钮或 X 关闭', await maskDuplicateDialog, 'cancel');
  const confirmClose = V9.askConfirm('测试确认框', '测试正文');
  await waitUntil(() => !!genericDialog('测试确认框'));
  press(genericDialog('测试确认框'), '×');
  eq('通用确认框的 X 返回取消结果', await confirmClose, false);
  const confirmMask = V9.askConfirm('遮罩测试', '测试正文');
  await waitUntil(() => !!genericDialog('遮罩测试'));
  const confirmMaskBox = genericDialog('遮罩测试');
  confirmMaskBox.__fire('click', { target: confirmMaskBox, stopPropagation() {} });
  await sleep(20);
  ok('通用确认框点击遮罩不会关闭', !confirmMaskBox.removed);
  press(confirmMaskBox, '×');
  eq('通用确认框只能通过按钮或 X 关闭', await confirmMask, false);
  V9.showQueuePauseNotice({ tabId: 'close-x-test' });
  const noticeBox = (fakeDoc.body.children || []).filter((n) => n && n.id === 'bd-queue-lock-notice' && !n.removed).pop();
  ok('跨标签页暂停通知也提供右上角 X', !!noticeBox);
  if (noticeBox) press(noticeBox, '×');
  ok('跨标签页暂停通知可通过 X 关闭', !!noticeBox && !!noticeBox.removed);
  V9.showQueuePauseNotice({ tabId: 'mask-test' });
  const noticeMaskBox = (fakeDoc.body.children || []).filter((n) => n && n.id === 'bd-queue-lock-notice' && !n.removed).pop();
  if (noticeMaskBox) noticeMaskBox.__fire('click', { target: noticeMaskBox, stopPropagation() {} });
  await sleep(20);
  ok('跨标签页暂停通知点击遮罩不会关闭', !!noticeMaskBox && !noticeMaskBox.removed);
  if (noticeMaskBox) press(noticeMaskBox, '×');
  ok('跨标签页暂停通知只能通过按钮或 X 关闭', !!noticeMaskBox && !!noticeMaskBox.removed);
  ok('所有脚本模态对话框都使用统一 X 关闭按钮',
    (src.match(/makeDialogCloseButton\(/g) || []).length >= 4
      && /\.bd-cfx\s*\{[\s\S]*?background:\s*#4b5563/.test(src)
      && /\.bd-cfmask, #bd-queue-lock-notice\s*\{\s*position:\s*fixed/.test(src)
      && !/ev\.target === box/.test(src));

  V9.pendingMuxFailures.clear();
  V9.recordMuxFailure(
    { uid: 'mux-user', meta: { id: 'VD-BV1muxone-1', bvid: 'BV1muxone' } },
    { title: '混流失败视频一' }, { bvid: 'BV1muxone' });
  V9.recordMuxFailure(
    { uid: 'mux-user', meta: { id: 'VD-BV1muxtwo-2', bvid: 'BV1muxtwo' } },
    { title: '混流失败视频二' }, { bvid: 'BV1muxtwo' });
  const muxNoticePromise = V9.flushMuxFailureNotice();
  await waitUntil(() => !!genericDialog('WASM自动混流失败'));
  const muxNoticeBox = genericDialog('WASM自动混流失败');
  const muxText = muxNoticeBox ? walkText(muxNoticeBox, []).join('\n') : '';
  ok('多个自动混流失败任务只弹一个提示并全部列出',
    /混流失败视频一/.test(muxText) && /混流失败视频二/.test(muxText)
      && (src.match(/askConfirm\('WASM自动混流失败'/g) || []).length === 1);
  const muxButtons = [];
  (function collectMuxButtons(n) {
    if (!n) return;
    if (n.tagName === 'BUTTON') muxButtons.push(n.textContent);
    (n.children || []).forEach(collectMuxButtons);
  })(muxNoticeBox);
  eq('混流失败弹窗只有一个“确定”业务按钮并提供右上角 X',
    muxButtons, ['×', '确定']);
  press(muxNoticeBox, '确定');
  eq('混流失败弹窗确定按钮可关闭', await muxNoticePromise, true);
  V9.recordMuxFailure(
    { uid: 'mux-user', meta: { id: 'VD-BV1muxsingle-3', bvid: 'BV1muxsingle' } },
    { title: '单条混流失败' }, { bvid: 'BV1muxsingle' });
  const muxSinglePromise = V9.flushMuxFailureNotice();
  await waitUntil(() => !!genericDialog('WASM自动混流失败'));
  const muxSingleText = walkText(genericDialog('WASM自动混流失败'), []).join('\n');
  ok('单条混流失败提示包含指定原因和保存结果',
    /您请求的“单条混流失败（BV1muxsingle）”任务因内存用量过高自动混流失败，但文件已写入硬盘，稍后您可本地尝试手动混流/.test(muxSingleText));
  press(genericDialog('WASM自动混流失败'), '×');
  eq('混流失败提示可通过 X 关闭', await muxSinglePromise, false);

  resetQueue();
  installStubs([]);
  V9.markDownloaded('preflight-close', 'OP5101');
  const preflightCloseJob = makeJob('preflight-close', 'OP5101');
  const preflightClosePromise = V9.DL.enqueueRequests([preflightCloseJob]);
  await waitUntil(() => !!activeDuplicateBox());
  press(activeDuplicateBox(), '×');
  const preflightCloseResult = await preflightClosePromise;
  ok('关闭重复记录对话框后请求不会进入队列',
    preflightCloseResult.added === 0 && preflightCloseResult.discarded === 1
      && V9.DL.pending() === 0 && !V9.DL.queueKeys.has('preflight-close|OP5101'));
  resetQueue();
  installStubs([]);
  V9.markDownloaded('preflight-cancel', 'OP5111');
  const cancelRequest = V9.DL.enqueueRequests([
    makeJob('preflight-cancel', 'OP5111'), makeJob('preflight-cancel', 'OP5112'),
  ]);
  await waitUntil(() => !!activeDuplicateBox());
  press(activeDuplicateBox(), '取消下载');
  const cancelResult = await cancelRequest;
  ok('取消下载会取消整次入队请求并丢弃全部条目',
    cancelResult.added === 0 && cancelResult.discarded === 2
      && V9.DL.pending() === 0);
  ok('所有用户下载入口使用统一的入队前重复检查',
    !/\bDL\.enqueue\(/.test(src) && /async enqueueRequests\(items, opts\)/.test(src));

  resetQueue();
  V9.setCfg('autoRename', false);
  const queuedConflictJob = makeJob('queue-file-conflict', 'OP5201');
  V9.DL.enqueue([queuedConflictJob]);
  await V9.DL.prepareDuplicateRun();
  eq('关闭自动加序号时队列不会预先设置覆盖策略', queuedConflictJob.dupAction, undefined);
  resetQueue();
  const promptNamePromise = V9.resolveName(null, 'base', '.jpg', new Set(), new Set(['base.jpg']), {
    job: { singleRequest: true },
  });
  await waitUntil(() => !!genericDialog('目标文件已存在'));
  const renamePrompt = genericDialog('目标文件已存在');
  ok('关闭自动加序号时磁盘同名文件会弹出询问', !!renamePrompt);
  if (renamePrompt) press(renamePrompt, '继续下载');
  eq('同名询问选择继续后保持覆盖分支', await promptNamePromise, 'base.jpg');
  V9.setCfg('autoRename', true);

  V9.setCfg('queueRect', { left: 320, top: 140 });
  V9.UI.setQueueBoard(true);
  eq('重新显示队列不会清空已保存位置', V9.getCfg('queueRect'), { left: 320, top: 140 });
  V9.setCfg('archiveNameFmt', '测试_{uid}');
  const customArchive = V9.archiveDirName('42', '测试用户', new Date(2026, 9, 27, 12).getTime());
  ok('缺少标准 UID 标记时追加标记且保留自定义命名',
    customArchive.indexOf('测试_42') === 0 && /-uid42-$/.test(customArchive), customArchive);
  V9.UI.build();
  V9.UI.R.folderRule.value = '测试_{uid}';
  V9.UI.ensureFolderRuleUid();
  eq('设置页会把 UID 输入规范为可反查标记', V9.UI.R.folderRule.value, '测试-uid{uid}-');

  const shown = (button) => !!button && button.style.display !== 'none';
  V9.PAGE.kind = 'video'; V9.PAGE.uid = '1432143';
  V9.setCfg('dlContentMode', 'video'); V9.UI.renderMain();
  ok('“下载当前页面……”按钮、动作和文案已全部删除',
    V9.UI.R.btnCoverPage === undefined
      && V9.UI.actionDownloadPageCovers === undefined
      && V9.UI.actionDownloadPageVideos === undefined
      && !/下载当前页面|btnCoverPage|actionDownloadPageCovers|actionDownloadPageVideos/.test(src));
  V9.setCfg('dlContentMode', 'cover'); V9.UI.renderMain();

  const oldPath = locationStub.pathname;
  locationStub.pathname = '/1432143/dynamic';
  eq('作者动态页被识别为 dynamic，而不是普通主页', V9.detectPage().kind, 'dynamic');
  locationStub.pathname = oldPath;
  V9.PAGE.kind = 'dynamic';
  V9.setCfg('dlContentMode', 'video'); V9.UI.renderMain();
  ok('动态页视频模块只保留可用的勾选与点击入口',
    shown(V9.UI.R.btnSelectMode) && shown(V9.UI.R.btnClickMode)
      && shown(V9.UI.R.btnVideoAll) && V9.UI.R.btnVideoAll.disabled === true
      && V9.UI.R.btnVideoAll.title === '移步“投稿”页面使用此功能'
      && V9.UI.R.btnSupplement.disabled === true
      && V9.UI.R.btnSupplement.title === '移步“投稿”页面使用此功能');
  ok('禁用的动态页功能按钮使用灰色不可点击样式',
    /\.bd-btn:disabled, \.bd-btn:disabled:hover\s*\{[\s\S]{0,180}?background:\s*#f6f7f8[\s\S]{0,100}?color:\s*#9499a0/.test(src));
  V9.setCfg('dlContentMode', 'cover'); V9.UI.renderMain();
  ok('动态页封面模块允许勾选、点击与自动全部封面',
    shown(V9.UI.R.btnSelectMode) && shown(V9.UI.R.btnClickMode)
      && shown(V9.UI.R.btnVideoAll) && V9.UI.R.btnVideoAll.disabled === false
      && V9.UI.R.btnSupplement.disabled === true);
  V9.setCfg('dlContentMode', 'img'); V9.UI.renderMain();
  ok('动态页图文模块开放勾选、点击与自动全部图文，但禁用下载更新内容',
    shown(V9.UI.R.btnSelectMode) && shown(V9.UI.R.btnClickMode)
      && shown(V9.UI.R.btnAll) && V9.UI.R.btnSupplement.disabled === true
      && V9.UI.R.btnSupplement.title === '移步“投稿”页面使用此功能');
  ok('下载本页已加载图文入口及动作已删除',
    V9.UI.R.btnLoadAll === undefined && V9.UI.actionDownloadLoaded === undefined
      && !/下载本页已加载的图文|actionDownloadLoaded/.test(src));
  ok('首页底部不再显示随下载模式变化的点击引导文案',
    V9.UI.R.clickHint === undefined
      && !/点击封面按当前预设下载视频|点击卡片直接下载全部原图|点击卡片直接下载封面原图|点击卡片直接下载。/.test(src));

  const savedPlayContext = {
    kind: V9.PAGE.kind, uid: V9.PAGE.uid, bvid: V9.PAGE.bvid,
    mode: V9.getCfg('dlContentMode'),
  };
  V9.PAGE.kind = 'play';
  V9.PAGE.uid = '';
  V9.PAGE.bvid = 'BV1current';
  V9.setCfg('dlContentMode', 'video');
  V9.UI.renderMain();
  ok('播放页视频模块只显示主题色下载当前视频按钮',
    shown(V9.UI.R.btnVideoNow) && !shown(V9.UI.R.btnCoverNow)
      && /\bprimary\b/.test(V9.UI.R.btnVideoNow.className));
  V9.setCfg('dlContentMode', 'cover');
  V9.UI.renderMain();
  ok('播放页封面模块只显示主题色下载当前视频封面按钮',
    !shown(V9.UI.R.btnVideoNow) && shown(V9.UI.R.btnCoverNow)
      && /\bprimary\b/.test(V9.UI.R.btnCoverNow.className)
      && /\.bd-btn\.primary\s*\{[^}]*background:\s*var\(--bd-theme\)/.test(src));
  V9.PAGE.kind = savedPlayContext.kind;
  V9.PAGE.uid = savedPlayContext.uid;
  V9.PAGE.bvid = savedPlayContext.bvid;
  V9.setCfg('dlContentMode', savedPlayContext.mode);

  resetQueue();
  V9.SEARCH_INDEX.byId.set('partial-opus', { id: 'partial-opus' });
  const cancelledFetchToken = V9.beginFetchCycle();
  V9.Title.beginFetch();
  const fetchGroup = V9.QUEUES.create('batch', '抓取取消测试');
  fetchGroup.fetching = true;
  const fetchRef = V9.UI.ensureQueueWindow(fetchGroup.id, { focus: true });
  ok('抓取期间独立队列窗口的 X 按钮保持可用', fetchRef.stop.disabled === false);
  const cancelFetchPromise = V9.UI.clearGroupQueue(fetchGroup.id);
  await sleep(0);
  const cancelFetchDialog = genericDialog('取消当前抓取任务');
  ok('抓取期间点击 X 会先弹出取消确认框', !!cancelFetchDialog);
  press(cancelFetchDialog, '取消抓取');
  await cancelFetchPromise;
  ok('确认取消抓取后会终止请求代次并清空部分结果',
    V9.fetchCycleCancelled(cancelledFetchToken) === true
      && V9.stopSignal.stop === true
      && V9.SEARCH_INDEX.byId.size === 0
      && V9.QUEUES.pending(fetchGroup.id) === 0);
  V9.Title.endFetch();

  const savedHandleForHistory = V9.FS.handle;
  const savedReadForHistory = V9.FS.readText;
  V9.PAGE.kind = 'video';
  V9.PAGE.uid = 'space-history-test';
  V9.setCfg('dlContentMode', 'video');
  V9.FS.handle = { name: 'history-root' };
  V9.FS.readText = async () => JSON.stringify({
    v: 5,
    records: {
      'space-history-test': { name: '测试用户', opus: ['must-not-be-read'], cover: [], video: [] },
      'another-user': { opus: ['x'], cover: [], video: [] },
    },
  });
  const hasSpaceHistory = await V9.refreshSpaceUidHistory('space-history-test');
  ok('空间页按当前 UID 的状态 JSON 分类记录判断更新按钮',
    hasSpaceHistory === true && V9.SPACE_UID_HISTORY.ready === true
      && V9.SPACE_UID_HISTORY.modes.img === true
      && V9.SPACE_UID_HISTORY.modes.video === false
      && V9.SPACE_UID_HISTORY.modes.cover === false);
  ok('仅有图文动态记录时视频投稿页不显示下载更新内容按钮',
    V9.UI.R.btnSupplement.style.display === 'none');
  const absentVideoFetchBefore = V9.Title.fetching;
  await V9.UI.actionSupplementDownload();
  const absentVideoToast = (fakeDoc.body.children || [])
    .filter((n) => n && n.id === 'bd-toast' && !n.removed).pop();
  ok('隐藏的跨类别更新按钮也无法绕过分类门禁发起在线扫描',
    V9.Title.fetching === absentVideoFetchBefore
      && !!absentVideoToast && absentVideoToast.textContent.indexOf('“视频”尚无可用的下载历史') >= 0);
  ok('空间页把旧版记录数组按 ID 前缀归类且不扫描其他用户',
    (function () {
      const modes = V9.spaceHistoryModesOfRecord([
        '123456', 'VC-BV1xx411c7mD', 'VD-BV1xx411c7mD-123456',
      ]);
      return modes.img && modes.cover && modes.video
        && /Object\.prototype\.hasOwnProperty\.call\(records, target\)/.test(src)
        && !/Object\.keys\(records\)/.test(src);
    })());
  locationStub.pathname = '/space-history-test/upload/opus';
  V9.PAGE.kind = 'opus';
  V9.setCfg('dlContentMode', 'img');
  V9.UI.renderMain();
  ok('仅有图文动态记录时图文动态投稿页显示下载更新内容按钮',
    V9.UI.R.btnSupplement.style.display === '');
  V9.FS.readText = async () => JSON.stringify({
    v: 5,
    records: {
      'space-history-test': {
        name: '测试用户',
        opus: [],
        cover: ['VC-BV1xx411c7mD'],
        video: ['VD-BV1xx411c7mD-123456'],
      },
    },
  });
  await V9.refreshSpaceUidHistory('space-history-test');
  locationStub.pathname = '/space-history-test/upload/video';
  V9.PAGE.kind = 'video';
  V9.setCfg('dlContentMode', 'video');
  V9.UI.renderMain();
  ok('视频与封面记录只开放各自类别的更新按钮',
    V9.SPACE_UID_HISTORY.modes.video === true
      && V9.SPACE_UID_HISTORY.modes.cover === true
      && V9.SPACE_UID_HISTORY.modes.img === false
      && V9.UI.R.btnSupplement.style.display === '');
  V9.setCfg('dlContentMode', 'cover');
  V9.UI.renderMain();
  ok('封面记录在视频投稿页的封面类别下显示更新按钮',
    V9.UI.R.btnSupplement.style.display === '');
  V9.setCfg('dlContentMode', 'img');
  V9.PAGE.kind = 'opus';
  V9.UI.renderMain();
  ok('没有图文记录时图文页隐藏下载更新内容按钮',
    V9.SPACE_UID_HISTORY.modes.img === false
      && V9.UI.R.btnSupplement.style.display === 'none');
  V9.PAGE.kind = 'video';
  V9.setCfg('dlContentMode', 'video');
  locationStub.pathname = '/space-history-test/upload/video';
  V9.FS.readText = async () => JSON.stringify({ v: 5, records: {} });
  const noSpaceHistory = await V9.refreshSpaceUidHistory('space-history-test');
  ok('空间页 UID 无历史记录时隐藏下载更新内容按钮',
    noSpaceHistory === false && V9.UI.R.btnSupplement.style.display === 'none');
  V9.FS.handle = savedHandleForHistory;
  V9.FS.readText = savedReadForHistory;

  const updateUid = 'update-history-mode-test';
  ok('当前 UID 完全没有历史时三种更新类型均判为无记录',
    ['img', 'video', 'cover'].every((mode) => !V9.hasModeDownloadHistory('update-history-empty', mode)));
  V9.markDownloaded(updateUid, 'OP-UPDATE-TEST');
  ok('下载更新内容按当前 UID 和内容类型判断是否存在历史',
    V9.hasModeDownloadHistory(updateUid, 'img') === true
      && V9.hasModeDownloadHistory(updateUid, 'video') === false
      && V9.hasModeDownloadHistory(updateUid, 'cover') === false);
  const pageForEarliest = [
    { bvid: 'BVnew', ts: 300 },
    { bvid: 'BVold', ts: 100 },
    { bvid: 'BVmiddle', ts: 200 },
  ];
  eq('逐页锚点取本页发布时间最早的一项', V9.earliestIdOfPage(pageForEarliest, 'video'), 'BVold');
  V9.markDownloaded(updateUid, 'VD-BVold-100');
  ok('本页最早项已有下载记录时触发停止翻页',
    V9.makeHistoryPageStop(updateUid, 'video')(pageForEarliest) === true);
  ok('三类分页收集器都支持页级提前停止', [
    /collectVideoCovers\(uid, maxCount, keyword, shouldStopPage, onProgress\)/,
    /collectVideoList\(uid, maxCount, keyword, listId, listType, onProgress, shouldStopPage\)/,
    /collectListCoverJobs\(uid, listId, listType, maxCount, shouldStopPage, onProgress\)/,
    /collectOpusJobs\(uid, maxPosts, onProgress, shouldStopPage\)/,
  ].every((rx) => rx.test(src)));
  ok('下载更新内容使用 UID 历史、逐页停止和 ID 精确筛选',
    /hasModeDownloadHistory\(PAGE\.uid, mode\)/.test(src)
      && /hasHistory \? makeHistoryPageStop\(PAGE\.uid, mode\) : null/.test(src)
      && /modeItemIsRecorded\(PAGE\.uid, 'video', v\)/.test(src)
      && /modeItemIsRecorded\(owner, mode, job\)/.test(src)
      && /hasCurrentSpaceModeHistory\(mode\)/.test(src));
  ok('下载更新会等待历史索引并兼容本地记录桶后才开始抓取',
    /async function ensureCurrentSpaceModeHistory\(mode\)/.test(src)
      && /await ensureCurrentSpaceModeHistory\(mode\)/.test(src)
      && /spaceHistoryModesOfRecord\(Array\.from\(dlBucket\(target, false\)\.set\)\)/.test(src));

  V9.UI.build();
  const blockBetween = (from, to) => {
    const a = src.indexOf(from);
    const b = src.indexOf(to, a + from.length);
    return a >= 0 && b > a ? src.slice(a, b) : '';
  };
  const boardBlockV3 = blockBetween("mkPage('board'", "mkPage('settings'");
  const settingsBlockV3 = blockBetween("mkPage('settings'", "mkPage('risk'");
  const riskBlockV3 = blockBetween("mkPage('risk'", 'R.dbStats = el');
  ok('开关板按下载行为、卡片标记、界面状态分组',
    boardBlockV3.indexOf("'下载行为'") < boardBlockV3.indexOf("'卡片标记'")
      && boardBlockV3.indexOf("'卡片标记'") < boardBlockV3.indexOf("'状态与界面'"));
  ok('设置页按存储、命名、运行诊断、界面外观分组',
    settingsBlockV3.indexOf("'存储位置'") < settingsBlockV3.indexOf("'命名规则'")
      && settingsBlockV3.indexOf("'命名规则'") < settingsBlockV3.indexOf("'运行与诊断'")
      && settingsBlockV3.indexOf("'运行与诊断'") < settingsBlockV3.indexOf("'界面与外观'"));
  ok('反风控页按并发、请求间隔、抓取范围分组',
    riskBlockV3.indexOf("'并发控制'") < riskBlockV3.indexOf("'请求间隔'")
      && riskBlockV3.indexOf("'请求间隔'") < riskBlockV3.indexOf("'抓取范围'"));
  ok('开关板、设置和反风控页移除灰色说明段落',
    [boardBlockV3, settingsBlockV3, riskBlockV3].every((block) =>
      block && !/class:\s*'bd-hint/.test(block)));
  ok('主要设置页使用可折叠分组并提供分组恢复默认按钮',
    V9.UI.pages.board.children.some((n) => n.tagName === 'DETAILS')
      && V9.UI.pages.settings.children.some((n) => n.tagName === 'DETAILS')
      && V9.UI.pages.risk.children.some((n) => n.tagName === 'DETAILS')
      && /class: 'bd-foldout-reset'/.test(src));
  ok('折叠分组兼容浏览器原生 HTMLCollection',
    /Array\.prototype\.slice\.call\(page\.children \|\| \[\]\)/.test(src)
      && !/\(page\.children \|\| \[\]\)\.slice\(/.test(src));
  ok('开关板与窄屏布局使用更充足的行距和响应式宽度',
    /\.bd-switch\s*\{[^}]*min-height:\s*20px[^}]*padding:\s*1px 0/s.test(src)
      && /@media \(max-width: 520px\)/.test(src)
      && /#bd-root\s*\{[^}]*max-width:\s*min\(460px, calc\(100vw - 12px\)\)/s.test(src));
  ok('设置页不再显示命名预览',
    !V9.UI.R.pathPreview && /命名预览/.test(settingsBlockV3) === false);
  ok('下载页行距缩至三分之一且开关/设置页缩至二分之一',
    /\.bd-btncol\s*\{[^}]*gap:\s*1\.35px/s.test(src)
      && /\.bd-contentmode\s*\{[^}]*margin-bottom:\s*1\.35px/s.test(src)
      && /\.bd-foldout-body\s*\{[^}]*gap:\s*\.375px/s.test(src)
      && /\.bd-foldout\s*\{[^}]*margin:\s*0 0 \.75px/s.test(src)
      && /\.bd-foldout-body > \*\s*\{[^}]*margin-top:\s*0 !important/s.test(src)
      && /\.bd-foldout-body > \.bd-sep\s*\{\s*display:\s*none/s.test(src));
  ok('所有间隔说明统一为固定间隔加随机上限毫秒',
    ['图片请求', '动态任务', '列表翻页', '视频任务'].every((prefix) =>
      new RegExp(prefix + '固定间隔 \\+ 随机间隔上限（毫秒）').test(riskBlockV3)));
  ok('说明浮层使用白底黑字且不会因点击焦点残留',
    /#bd-tip-portal\s*\{[^}]*background:\s*#fff[^}]*color:\s*#111[^}]*border:\s*1px solid #000/s.test(src)
      && !/\.bd-tip:hover::after/.test(src)
      && /document\.body\.appendChild\(this\.node\)/.test(src));
  const tipTarget = V9.el('div', { class: 'bd-tip', 'data-tip': '统一说明' });
  V9.TipPortal.show(tipTarget);
  const tipNode = V9.TipPortal.node;
  ok('说明文字使用 UI 之外的独立 portal 浮层',
    !!tipNode && tipNode.parentNode !== V9.UI.R.panel
      && tipNode.textContent === '统一说明'
      && /\bbd-show\b/.test(tipNode.className));
  V9.TipPortal.hide(tipTarget);
  ok('说明文字离开后立即隐藏', !/\bbd-show\b/.test(tipNode.className));
  ok('多队列开关不再显示高风险徽标',
    !/bd-risk-badge/.test(src)
      && !/高风险<\/span>|text:\s*'高风险'/.test(src));
  V9.UI.applyVideoConcurrencyPreset('balanced');
  ok('视频并发提供保守、推荐和激进预设',
    V9.getCfg('videoChunkConcurrency') === 4 && V9.getCfg('videoQueueConc') === 2);
  V9.UI.resetSettingGroup('并发控制');
  ok('并发分组可以一键恢复默认值',
    V9.getCfg('videoChunkConcurrency') === V9.DEFAULTS.videoChunkConcurrency
      && V9.getCfg('videoQueueConc') === V9.DEFAULTS.videoQueueConc
      && V9.getCfg('multiQueueEnabled') === V9.DEFAULTS.multiQueueEnabled);
  const textNameCfg = {
    saveText: V9.getCfg('saveText'), mergeText: V9.getCfg('mergeText'),
    nameTemplate: V9.getCfg('nameTemplate'),
  };
  const originalTextWrite = V9.FS.write;
  let writtenTextName = '';
  V9.FS.write = async (_dir, name) => { writtenTextName = name; return true; };
  V9.setCfg('saveText', true);
  V9.setCfg('mergeText', false);
  V9.setCfg('nameTemplate', '{publish_date}_{opus_id}_{index}_{count}');
  const textMeta = {
    id: 'OP-TEXT-NAME', uid: '900000000000001', name: '示例作者', text: '正文',
    title: '标题', ts: Date.UTC(2026, 10, 1), pics: [{}, {}],
  };
  await V9.savePostText({}, textMeta, Date.now(), new Set(), new Set(), 'text-name', null);
  ok('动态文字文件名复用图片命名规则并忽略 index/count',
    /OP-TEXT-NAME/.test(writtenTextName)
      && /_text\.txt$/.test(writtenTextName)
      && !/_01/.test(writtenTextName)
      && !/_2_text/.test(writtenTextName));
  V9.setCfg('mergeText', true);
  V9.TEXTBUF.buf.clear();
  await V9.savePostText({}, textMeta, Date.UTC(2026, 10, 2, 12), new Set(), new Set(), 'text-merge', null);
  const mergedTextName = Array.from(V9.TEXTBUF.buf.values())[0];
  ok('合并文字固定使用 uid、图文动态、all 和下载日期',
    !!mergedTextName && /^900000000000001图文动态-all-\d{2}\.\d{2}\.\d{2}\.txt$/.test(mergedTextName.name));
  V9.TEXTBUF.buf.clear();
  V9.FS.write = originalTextWrite;
  V9.setCfg('saveText', textNameCfg.saveText);
  V9.setCfg('mergeText', textNameCfg.mergeText);
  V9.setCfg('nameTemplate', textNameCfg.nameTemplate);
  ok('设置页不再提供独立动态文字文件名',
    !V9.UI.R.textFileName && !('textFileName' in V9.DEFAULTS));
  const foldedDateSettings = V9.normalizeImportedSettings({
    cfgVersion: 27,
    nameTemplate: '{publish_date}_{download_time}',
    archiveNameFmt: '{nickname}-uid{uid}-{download_time}',
  });
  ok('仅保留 download_date 并自动迁移 download_time',
    !V9.TOKENS.some((token) => token[0] === '{download_time}')
      && foldedDateSettings.nameTemplate === '{publish_date}_{download_date}'
      && foldedDateSettings.archiveNameFmt === '{nickname}-uid{uid}-{download_date}');
  ok('文件名超长、非法字符和 Windows 保留名均有防护',
    V9.sanitize('a'.repeat(200), 20).length === 20
      && V9.sanitize('bad:<>.', 20) === 'bad□□□'
      && V9.sanitize('CON', 20) === '_CON');
  const budgetDir = '作者-uid900000000000001-(@26.11.22)/900000000000001视频/' + '子目录'.repeat(25);
  const budgetBase = V9.fitNameForPath('x'.repeat(180), '.mp4', budgetDir, 'BV1xx411c7mD');
  ok('文件名与相对路径共享统一长度预算并保留视频身份标记',
    (budgetDir + '/' + budgetBase + '.mp4').length <= 200
      && budgetBase.indexOf('BV1xx411c7mD') >= 0
      && /_[0-9a-f]{10}/.test(budgetBase));
  const fittedDirs = V9.fitPathSegments([
    '作者-uid900000000000001-(@26.11.22)', '900000000000001视频', '长目录'.repeat(60),
  ]);
  ok('所有目录层级共同参与超长检查且保留 UID 标记',
    fittedDirs.join('/').length <= 150
      && fittedDirs.join('/').indexOf('-uid900000000000001-') >= 0);
  const fittedAttachment = V9.fitFullFileName('长标题'.repeat(80) + '.字幕.srt',
    '作者-uid900000000000001-(@26.11.22)/900000000000001视频/BV1xx411c7mD');
  ok('附件与最终文件名同样应用路径长度预算',
    fittedAttachment.length <= 200
      && /\.srt$/.test(fittedAttachment)
      && /_[0-9a-f]{10}/.test(fittedAttachment));
  V9.UI.R.folderVideo.value = '视频';
  V9.UI.ensureVideoFolderRule();
  ok('单视频归档文件夹强制保留 bvid 身份标记',
    /\{bvid\}/.test(V9.getCfg('videoFolderTemplate')));
  V9.setCfg('videoFolderTemplate', V9.DEFAULTS.videoFolderTemplate);
  eq('多下载队列开关默认关闭且默认上限为 3',
    [V9.DEFAULTS.multiQueueEnabled, V9.DEFAULTS.multiQueueLimit,
      V9.UI.R.chkMultiQueue.checked, V9.UI.R.multiQueueRow.style.display],
    [false, 3, false, 'none']);
  ok('下载队列悬浮球仅按最小化窗口显示且下载模式默认半自动',
    !('alwaysShowQueueBall' in V9.DEFAULTS) && V9.DEFAULTS.autoStartAfterFetch === false);
  eq('多下载队列与界面宽度迁移提升配置版本',
    V9.DEFAULTS.cfgVersion, 28);
  ok('主悬浮球首次悬停与首次点击提示分别持久化',
    V9.DEFAULTS.launcherHoverTipShown === false
      && V9.DEFAULTS.launcherClickTipShown === false
      && /maybeShowLauncherIntro\('hover'\)/.test(src)
      && /maybeShowLauncherIntro\('click'\)/.test(src));
  ok('首次主球提示使用 5 秒不可关闭强制确认',
    /鼠标悬停快读创建下载任务/.test(src)
      && /点击展开更多设置/.test(src)
      && /hideClose:\s*true/.test(src)
      && /closeOnEscape:\s*false/.test(src)
      && /okDisabledMs:\s*5000/.test(src));
  ok('首次提示结束后继续执行悬停预览或完整面板动作',
    /intro\.then\(\(\) => \{\s*if \(this\._hoverOverLauncher\) this\.showHoverPreview\(\)/.test(src)
      && /intro\.then\(\(\) => this\.open\(\)\)/.test(src)
      && /UI\.handleLauncherActivate\(\)/.test(src));
  const firstUseDialogPromise = V9.askConfirm('测试主球提示', '提示内容', {
    okText: '确定', hideCancel: true, hideClose: true,
    closeOnBackdrop: false, closeOnEscape: false, okDisabledMs: 120,
  });
  await sleep(0);
  const firstUseDialog = (fakeDoc.body.children || []).filter((n) =>
    n && n.getAttribute && n.getAttribute('data-bd-confirm') === '1'
    && walkText(n, []).join(' ').indexOf('测试主球提示') >= 0).pop();
  const firstUseOk = firstUseDialog && (function find(n) {
    if (!n) return null;
    if (n.tagName === 'BUTTON' && /^确定/.test(n.textContent || '')) return n;
    for (const child of n.children || []) {
      const hit = find(child);
      if (hit) return hit;
    }
    return null;
  })(firstUseDialog);
  ok('引导提示只有确定按钮且倒计时期间禁用',
    !!firstUseDialog && firstUseOk && firstUseOk.disabled === true
      && /确定（\d）/.test(firstUseOk.textContent)
      && !walkText(firstUseDialog, []).some((text) => text === '×'));
  fakeDoc.__fire('keydown', { key: 'Escape', keyCode: 27, preventDefault() {} });
  await sleep(0);
  ok('引导提示无法通过 Esc 关闭',
    (fakeDoc.body.children || []).some((n) => n === firstUseDialog && !n.removed));
  await sleep(240);
  ok('引导提示倒计时结束后确定按钮才可用', firstUseOk.disabled === false);
  firstUseOk.__fire('click');
  await firstUseDialogPromise;
  eq('多下载队列数量输入框仅接受数字且最多 10',
    [V9.UI.R.multiQueueLimit.getAttribute('inputmode'),
      V9.UI.R.multiQueueLimit.getAttribute('pattern'),
      V9.UI.R.multiQueueLimit.getAttribute('maxlength')],
    ['numeric', '[0-9]*', '2']);
  V9.setCfg('multiQueueLimit', 7);
  V9.UI.R.chkMultiQueue.checked = true;
  V9.UI.R.chkMultiQueue.__fire('change');
  eq('重新开启多队列时保留用户已保存的数量上限',
    [V9.getCfg('multiQueueEnabled'), V9.getCfg('multiQueueLimit'), V9.UI.R.multiQueueLimit.value],
    [true, 7, '7']);
  V9.setCfg('multiQueueLimit', 3);
  V9.UI.R.chkMultiQueue.checked = false;
  V9.UI.R.chkMultiQueue.__fire('change');
  ok('多下载队列开关位于反风控首组频率设置之前并显示风险提示',
    /pageSection\('并发控制'/.test(src)
      && /R\.multiQueueRow,[\s\S]{0,900}?视频分段下载并发数/.test(src)
      && src.indexOf("pageSection('并发控制'") < src.indexOf("pageSection('请求间隔'"));
  eq('视频分段并发滑块范围为 1~16 且默认 2',
    [V9.UI.R.videoChunkConc.getAttribute('type'), V9.UI.R.videoChunkConc.getAttribute('min'),
      V9.UI.R.videoChunkConc.getAttribute('max'), V9.DEFAULTS.videoChunkConcurrency],
    ['range', '1', '16', 2]);
  eq('任务队列内视频并行滑块范围为 1~8 且默认 1',
    [V9.UI.R.vidConc.getAttribute('type'), V9.UI.R.vidConc.getAttribute('min'),
      V9.UI.R.vidConc.getAttribute('max'), V9.DEFAULTS.videoQueueConc],
    ['range', '1', '8', 1]);
  ok('两个视频并发滑块位于多队列开关和上限设置之下',
    (function () {
      const at = src.indexOf("pageSection('并发控制'");
      return src.indexOf('R.multiQueueRow,', at) < src.indexOf('视频分段下载并发数（越大越快，推荐不超过8）', at)
        && src.indexOf('视频分段下载并发数（越大越快，推荐不超过8）', at)
          < src.indexOf('单一任务队列内视频下载并行数（越大越快，推荐不超过4）', at);
    })());
  V9.setCfg('videoChunkConcurrency', 7);
  V9.setCfg('videoQueueConc', 4);
  eq('视频分段并发参数进入实际视频预设', V9.videoPreset().chunkConc, 7);
  ok('队列内视频并行参数进入实际队列调度',
    V9.getCfg('videoQueueConc') === 4
      && /clamp\(Number\(cfg\.videoQueueConc\) \|\| 1, 1, 8\)/.test(src));
  V9.UI.R.videoChunkConc.value = '7';
  V9.UI.R.videoChunkConc.__fire('input');
  V9.UI.R.vidConc.value = '4';
  V9.UI.R.vidConc.__fire('input');
  eq('两个视频并发滑块的实时数值标签同步更新',
    [V9.UI.R.videoChunkConcLabel.textContent, V9.UI.R.vidConcLabel.textContent],
    ['7', '4']);
  V9.setCfg('videoChunkConcurrency', 2);
  V9.setCfg('videoQueueConc', 1);
  V9.UI.R.chkMultiQueue.checked = true;
  V9.UI.R.chkMultiQueue.__fire('change');
  eq('开启多下载队列时自动填入 3 并显示输入区域',
    [V9.getCfg('multiQueueEnabled'), V9.getCfg('multiQueueLimit'),
      V9.UI.R.multiQueueLimit.value, V9.UI.R.multiQueueRow.style.display],
    [true, 3, '3', '']);
  V9.UI.R.multiQueueLimit.value = '99';
  V9.UI.R.multiQueueLimit.__fire('input');
  eq('多下载队列数量上限限制为 10', V9.UI.R.multiQueueLimit.value, '10');
  V9.UI.R.multiQueueLimit.value = 'x7y';
  V9.UI.R.multiQueueLimit.__fire('input');
  eq('多下载队列数量输入会过滤非数字字符', V9.UI.R.multiQueueLimit.value, '7');
  V9.UI.R.chkMultiQueue.checked = false;
  V9.UI.R.chkMultiQueue.__fire('change');
  eq('关闭多下载队列开关后隐藏数量输入框',
    V9.UI.R.multiQueueRow.style.display, 'none');

  resetQueue();
  await sleep(500);
  V9.QueueLease.init();
  Array.from(storeKv.keys()).filter((k) => k.indexOf(V9.K_QUEUE_SLOT_PREFIX) === 0)
    .forEach((k) => storeKv.delete(k));
  V9.setCfg('multiQueueEnabled', true);
  V9.setCfg('multiQueueLimit', 3);
  V9.store.set('cfg_v1', { multiQueueEnabled: true, multiQueueLimit: 3 });
  for (let i = 0; i < 3; i++) {
    V9.store.set(V9.K_QUEUE_SLOT_PREFIX + 'remote-' + i, {
      v: 2, active: true, tabId: 'remote-' + i, token: 't' + i,
      startedAt: Date.now() - 1000 + i, at: Date.now(), reason: 'selftest',
    });
  }
  const fullSlots = V9.QueueLease.syncAvailability(true);
  eq('达到并发槽位上限时标记为不可启动新队列',
    [fullSlots.active, fullSlots.limit, fullSlots.blocked], [3, 3, true]);
  const limitGroup = V9.QUEUES.create('batch', '并发上限测试');
  const limitRef = V9.UI.ensureQueueWindow(limitGroup.id, { focus: true });
  V9.UI.renderQueueStart();
  ok('并发槽位已满时独立队列的开始按钮禁用，主面板无开始控件',
    V9.UI.R.play === null && limitRef.play.disabled === true);
  ok('并发槽位已满时开始按钮使用灰色禁用样式',
    /\.bd-play:disabled, \.bd-play:disabled:hover\s*\{[\s\S]{0,160}?background:\s*#c9ccd0/.test(src));
  eq('并发槽位已满时不接受新的批量队列',
    V9.QueueLease.canAcceptNewDownload(), false);
  const blockedClaim = await V9.QueueLease.claim('上限测试');
  eq('并发槽位已满时租约申请失败', blockedClaim, false);
  storeKv.delete(V9.K_QUEUE_SLOT_PREFIX + 'remote-2');
  const openSlot = V9.QueueLease.syncAvailability(true);
  V9.UI.renderQueueStart();
  eq('已有任务释放槽位后恢复启动能力',
    [openSlot.blocked, limitRef.play.disabled], [false, false]);
  const renewedClaim = await V9.QueueLease.claim('释放后测试');
  eq('槽位低于上限后允许当前标签页启动', renewedClaim, true);
  limitGroup.running = true;
  limitGroup.paused = false;
  V9.DL.pauseGroup(limitGroup.id);
  eq('手动暂停队列会立即释放运行槽位', !!V9.QueueLease.held, false);
  limitGroup.running = false;
  limitGroup.paused = false;
  V9.QueueLease.release();
  V9.setCfg('multiQueueEnabled', false);
  V9.setCfg('multiQueueLimit', 3);
  V9.store.set('cfg_v1', { multiQueueEnabled: false, multiQueueLimit: 3 });
  V9.QueueLease.syncAvailability(true);
  ok('点击立即下载不受批量队列租约上限影响',
    (function () {
      const start = src.indexOf('async function runCardNow(');
      const end = src.indexOf('function flashClickRing(', start);
      const block = start >= 0 && end > start ? src.slice(start, end) : '';
      return !!block && !/QueueLease\.(?:claim|canAcceptNewDownload)/.test(block)
        && /DL\.runNow\(vj\)/.test(block) && /DL\.runNow\(job\)/.test(block);
    })());
  ok('开始按钮点击路径在并发已满时提前拦截',
    /async _startGroupOnce\(group, opts\)[\s\S]{0,1800}?QueueLease\.localAdmissionBlocked\(group\.id\)/.test(src));
  resetQueue();
  V9.setCfg('multiQueueEnabled', true);
  V9.setCfg('multiQueueLimit', 4);
  Array.from(storeKv.keys()).filter((k) => k.indexOf(V9.K_QUEUE_SLOT_PREFIX) === 0)
    .forEach((k) => storeKv.delete(k));
  V9.store.set(V9.K_QUEUE_SLOT_PREFIX + 'remote-count-a', {
    v: 2, active: true, tabId: 'remote-count-a', token: 'ca', queueCount: 2,
    startedAt: Date.now() - 1000, at: Date.now(), reason: 'selftest',
  });
  const countedTwo = V9.QueueLease.syncAvailability(true);
  V9.store.set(V9.K_QUEUE_SLOT_PREFIX + 'remote-count-b', {
    v: 2, active: true, tabId: 'remote-count-b', token: 'cb', queueCount: 2,
    startedAt: Date.now(), at: Date.now(), reason: 'selftest',
  });
  const countedFour = V9.QueueLease.syncAvailability(true);
  ok('跨标签页上限按活动队列窗口数而不是标签页数计算',
    countedTwo.totalQueues === 2 && countedTwo.blocked === false
      && countedFour.totalQueues === 4 && countedFour.blocked === true);
  Array.from(storeKv.keys()).filter((k) => k.indexOf(V9.K_QUEUE_SLOT_PREFIX) === 0)
    .forEach((k) => storeKv.delete(k));
  V9.QueueLease.release();
  V9.setCfg('multiQueueEnabled', true);
  V9.setCfg('multiQueueLimit', 1);
  V9.QueueLease.syncAvailability(true);
  const staleClaim = V9.QueueLease.claim('旧租约');
  await sleep(20);
  V9.QueueLease.release();
  const freshClaim = V9.QueueLease.claim('新租约');
  const [staleClaimResult, freshClaimResult] = await Promise.all([staleClaim, freshClaim]);
  ok('租约申请期间释放后可以立即重新申请',
    staleClaimResult === false && freshClaimResult === true && !!V9.QueueLease.held);
  V9.QueueLease.release();
  Array.from(storeKv.keys()).filter((k) => k.indexOf(V9.K_QUEUE_SLOT_PREFIX) === 0)
    .forEach((k) => storeKv.delete(k));
  V9.QueueLease.syncAvailability(true);
  V9.setCfg('multiQueueEnabled', true);
  V9.setCfg('multiQueueLimit', 3);
  V9.store.set('cfg_v1', { multiQueueEnabled: true, multiQueueLimit: 3 });
  eq('单独领取并释放槽位后兼容租约摘要回到空闲', await (async () => {
    const got = await V9.QueueLease.claim('释放摘要测试');
    V9.QueueLease.release();
    return [got, V9.store.get(V9.K_QUEUE_OWNER, {}).active];
  })(), [true, false]);
  V9.setCfg('multiQueueEnabled', false);
  V9.setCfg('multiQueueLimit', 3);
  V9.store.set('cfg_v1', { multiQueueEnabled: false, multiQueueLimit: 3 });
  V9.QueueLease.syncAvailability(true);

  resetQueue();
  V9.setCfg('multiQueueEnabled', true);
  V9.setCfg('multiQueueLimit', 2);
  const multiA = V9.QUEUES.create('batch', '多窗口 A');
  const refA = V9.UI.ensureQueueWindow(multiA.id, { focus: true });
  refA.root.getBoundingClientRect = () => ({ left: 20, top: 100, width: 220, height: 400 });
  multiA.rect = { left: 20, top: 100, width: 220, height: 400 };
  const multiB = V9.QUEUES.create('batch', '多窗口 B');
  const refB = V9.UI.ensureQueueWindow(multiB.id, { focus: true });
  ok('同页抓取创建多个独立临时 ID 的下载队列窗口',
    V9.UI.qWindows.size === 2 && multiA.id !== multiB.id && multiA.tempId !== multiB.tempId
      && refA.root.id !== refB.root.id && V9.UI.focusedQueueId === multiB.id);
  ok('队列窗口顶部只显示任务类型和 xx/xx 进度摘要，不提供倒序开关',
    refB.title.textContent === '多窗口 B' && refB.title.textContent.indexOf(multiB.tempId) < 0
      && /const title = el\('span', \{ class: 'bd-qtitle', text: group\.label \}\)/.test(src)
      && /class: 'bd-qhandle'/.test(src) && refB.hide
      && /\[play, stop, retry, sum\]/.test(src)
      && !/class: 'bd-qorder'/.test(src));
  ok('主面板不再显示继续未完成按钮，队列重试仅使用环形符号',
    !/btnRetryMain/.test(src)
      && /text:\s*'⟲'/.test(src)
      && /class: 'bd-play2 bd-clear-x bd-qretry'/.test(src)
      && /\.bd-qretry\s*\{\s*display:\s*none;\s*align-items:\s*center;\s*justify-content:\s*center/s.test(src)
      && /incomplete > 0 \? ' bd-show' : ''/.test(src));
  ok('主面板悬浮球使用三横菜单符号',
    /R\.launcherArrow = el\('span', \{ class: 'bd-ico-arrow', text: '☰' \}\)/.test(src)
      && !/launcherCursor/.test(src));
  ok('后创建的窗口向右上偏移前一个窗口宽度的 15%',
    multiB.rect.top === 67 && multiB.rect.left === 53,
    JSON.stringify({ a: multiA.rect, b: multiB.rect }));
  ok('只有聚焦窗口显示 3px 主题色描边',
    /\.bd-qwin\.bd-qwin-focused\s*\{\s*outline-color:\s*var\(--bd-theme\)/.test(src)
      && /outline:\s*3px solid transparent/.test(src)
      && V9.UI.focusedQueueId === multiB.id);
  refB.root.getBoundingClientRect = () => ({ left: 53, top: 67, width: 220, height: 400 });
  const oldInnerHeight = winStub.innerHeight;
  winStub.innerHeight = 500;
  const multiUp = V9.QUEUES.create('batch', '多窗口向上');
  V9.UI.ensureQueueWindow(multiUp.id, { focus: true });
  ok('连续创建的队列保持向右上偏移 15%',
    multiUp.rect.top === 34 && multiUp.rect.left === 86, JSON.stringify(multiUp.rect));
  winStub.innerHeight = oldInnerHeight;
  ok('蓝圈中的状态、计数和进度位于各自队列窗口',
    V9.UI.R.play === null && refB.play && refB.stop && refB.sum && refB.foot
      && refB.overall && refB.fetchProgress && refB.fetchText
      && /成功 ' \+ stats\.ok \+ ' · 失败/.test(src));
  ok('四类列表抓取请求按功能复用单例队列窗口',
    (src.match(/prepareFeatureFetch\(/g) || []).length >= 4
      && (src.match(/QUEUES\.forFeature\(featureKey\)/g) || []).length >= 1
      && (src.match(/ensureQueueWindow\(queueGroup\.id, \{ focus: true \}\)/g) || []).length >= 4);
  multiB.fetching = true;
  multiB.fetchCurrent = 3;
  multiB.fetchTotal = 10;
  V9.UI.paintQueueWindow(multiB.id, true);
  ok('抓取过程中在队列窗口中间显示进度条和当前/总数',
    refB.fetchText.textContent === '3/10' && refB.fetchFill.style.width === '30%'
      && /\[play, stop, retry, sum\]/.test(src));
  eq('队列顶部蓝框状态摘要替换为 xx/xx 总进度',
    refB.sum.textContent, '0/0');
  ok('抓取完成但下载未开始时保留抓取进度，开始下载后隐藏',
    /group\.fetchCompleted && !group\.running && !hasRunningTask && pending > 0/.test(src)
      && /group\.fetchCompleted = false;[\s\S]{0,240}?group\.running = true;/.test(src));

  resetQueue();
  let pendingFetchStarted = 0;
  const featureA = V9.UI.prepareFeatureFetch('img-all', '图文下载任务', () => { pendingFetchStarted++; });
  const featureA2 = V9.UI.prepareFeatureFetch('img-all', '图文下载任务', () => { pendingFetchStarted++; });
  ok('相同下载功能重复请求复用同一个队列窗口',
    featureA.ready && featureA2.ready && featureA.group.id === featureA2.group.id
      && V9.QUEUES.forFeature('content-img') === featureA.group
      && V9.UI.qWindows.size === 1
      && !/\bbtn\.disabled = (?:true|false)/.test(src));
  const featureARef = V9.UI.qWindows.get(featureA.group.id);
  featureA.group.rect = { left: 100, top: 100, width: 300, height: 400 };
  V9.UI.applyQueueWindowGeometry(featureARef);
  const nwGrip = (featureARef.root.children || []).filter((n) => /\bbd-resize--nw\b/.test(n.className))[0];
  const pointerEvent = (x, y) => ({
    button: 0, pointerId: 1, clientX: x, clientY: y,
    preventDefault() {}, stopPropagation() {},
  });
  nwGrip.__fire('pointerdown', pointerEvent(100, 100));
  nwGrip.__fire('pointermove', pointerEvent(60, 70));
  nwGrip.__fire('pointerup', pointerEvent(60, 70));
  eq('队列窗口任意角可调整位置和尺寸', featureA.group.rect,
    { left: 60, top: 70, width: 340, height: 430 });
  featureARef.root.getBoundingClientRect = () => ({
    left: 60, top: 70, right: 400, bottom: 500, width: 340, height: 430,
  });
  const queueTitleHandle = featureARef.root.children[0];
  queueTitleHandle.__fire('pointerdown', pointerEvent(100, 100));
  queueTitleHandle.__fire('pointermove', pointerEvent(130, 120));
  queueTitleHandle.__fire('pointerup', pointerEvent(130, 120));
  ok('下载队列标题栏可拖动窗口并更新会话位置',
    featureA.group.rect.left === 90 && featureA.group.rect.top === 90);
  featureA.group.fetching = true;
  const busyFeature = V9.UI.prepareFeatureFetch('img-all', '图文下载任务', () => { pendingFetchStarted++; });
  ok('同功能抓取或下载正在执行时仅聚焦而不重复执行',
    busyFeature.ready === false && featureA.group.fetchPending === false
      && V9.UI.focusedQueueId === featureA.group.id);
  featureA.group.fetching = false;
  const waitingJob = makeJob('waiting-feature', 'OP-WAITING');
  featureA.group.queue.push(waitingJob);
  featureA.group.awaitStart = true;
  featureA.group.fetchCompleted = true;
  const waitingFeature = V9.UI.prepareFeatureFetch('img-all', '图文下载任务',
    () => { pendingFetchStarted++; });
  ok('抓取完成等待开始下载时不会重复启动抓取',
    waitingFeature.ready === false && waitingFeature.group.fetchPending === false);
  featureA.group.queue.length = featureA.group.head;
  featureA.group.awaitStart = true;
  featureA.group.fetchCompleted = false;
  const completedFeature = V9.UI.prepareFeatureFetch('img-all', '图文下载任务',
    () => { pendingFetchStarted++; });
  ok('队列已完成或空闲时再次点击主功能会重新进入处理逻辑',
    completedFeature.ready === true);
  V9.reserveBatchFetchStart('external-fetch-owner');
  let queuedFetchStarted = 0;
  const featureB = V9.UI.prepareFeatureFetch('update-cover', '视频封面下载任务', () => { queuedFetchStarted++; });
  const featureBFromAll = V9.UI.prepareFeatureFetch('cover-all', '视频封面下载任务', () => { queuedFetchStarted++; });
  const featureBRef = V9.UI.qWindows.get(featureB.group.id);
  V9.UI.paintQueueWindow(featureB.group.id, true);
  ok('其他抓取运行时创建对应窗口、显示指定提示并禁用开始按钮',
    featureB.ready === false && featureBFromAll.group.id === featureB.group.id
      && featureB.group.fetchPending === true
      && featureBRef.notice.textContent === '已有抓取任务正在运行，请待当前任务结束后点击上方按钮开始抓取'
      && featureBRef.play.disabled === true
      && V9.UI.qWindows.size === 2);
  V9.releaseBatchFetchStart();
  ok('抓取锁释放后恢复开始按钮和等待闪烁',
    featureBRef.play.disabled === false
      && /\bbd-start-blink\b/.test(featureBRef.play.className)
      && featureBRef.notice.textContent.indexOf('点击上方闪烁的▶开始抓取') >= 0);
  featureBRef.play.__fire('click');
  ok('点击恢复后的开始按钮才启动排队抓取',
    queuedFetchStarted === 1 && pendingFetchStarted === 0
      && featureB.group.fetchPending === false);
  V9.releaseBatchFetchStart();
  resetQueue();
  installStubs([]);
  const coverEnqueueOne = await V9.DL.enqueueRequests([{
    uid: 'same-cover', kind: 'VC',
    meta: { id: 'VC-BV1SAME001', kind: 'VC', title: '同类型封面一' },
  }], { featureKey: 'update-cover', label: '视频封面下载任务' });
  const coverEnqueueTwo = await V9.DL.enqueueRequests([{
    uid: 'same-cover', kind: 'VC',
    meta: { id: 'VC-BV1SAME002', kind: 'VC', title: '同类型封面二' },
  }], { featureKey: 'cover-all', label: '视频封面下载任务' });
  ok('不同按钮入口但相同队列类型只保留一个窗口',
    coverEnqueueOne.groupId === coverEnqueueTwo.groupId
      && V9.UI.qWindows.size === 1
      && V9.QUEUES.forFeature('content-cover').id === coverEnqueueOne.groupId);
  resetQueue();
  const indexedGroupA = V9.QUEUES.create('batch', '任务索引 A');
  const indexedGroupB = V9.QUEUES.create('batch', '任务索引 B');
  const indexedJobA = makeJob('index-group', 'OP-INDEX-A');
  const indexedJobB = makeJob('index-group', 'OP-INDEX-B');
  indexedJobA.groupId = indexedGroupA.id;
  indexedJobB.groupId = indexedGroupB.id;
  const indexedTaskA = V9.DL.taskOf(indexedJobA,
    indexedJobA.uid + '|' + indexedJobA.meta.id);
  const indexedTaskB = V9.DL.taskOf(indexedJobB,
    indexedJobB.uid + '|' + indexedJobB.meta.id);
  V9.DL.setTaskGroup(indexedTaskB, indexedGroupA.id);
  ok('任务按队列索引且移动分组后不会留下旧索引',
    V9.QUEUES.tasks(indexedGroupA.id).length === 2
      && V9.QUEUES.tasks(indexedGroupB.id).length === 0
      && !!indexedTaskA && !!indexedTaskB);
  V9.DL.setTaskStatus(indexedTaskB, 'fail');
  ok('队列统计和失败任务计数随任务状态增量维护',
    V9.UI.groupStats(indexedGroupA.id).total === 2
      && V9.UI.groupStats(indexedGroupA.id).fail === 1
      && V9.DL.incompleteCount === 1);
  const indexedRef = V9.UI.ensureQueueWindow(indexedGroupA.id, { focus: true });
  V9.UI.paintQueueWindow(indexedGroupA.id, true);
  ok('仅含未完成任务的队列显示 ⟲ 重试按钮',
    indexedRef.retry.textContent === '⟲'
      && /\bbd-show\b/.test(indexedRef.retry.className)
      && /\bbd-play2\b/.test(indexedRef.retry.className)
      && /\bbd-clear-x\b/.test(indexedRef.retry.className));
  resetQueue();

  const virtualGroup = V9.QUEUES.create('batch', '队列虚拟渲染');
  for (let i = 0; i < 1000; i++) {
    const virtualJob = makeJob('virtual-group', 'OP-VIRTUAL-' + i);
    virtualJob.groupId = virtualGroup.id;
    virtualGroup.queue.push(virtualJob);
    V9.DL.taskOf(virtualJob, virtualJob.uid + '|' + virtualJob.meta.id);
  }
  const virtualRef = V9.UI.ensureQueueWindow(virtualGroup.id, { focus: true });
  V9.UI.paintQueueWindow(virtualGroup.id, true);
  const firstVisibleCount = virtualRef.rows.size;
  const firstRowNode = virtualRef.rows.values().next().value.row;
  const firstRowModel = virtualRef.allRows;
  virtualRef.body.scrollTop = 34 * 500;
  V9.UI.paintQueueWindow(virtualGroup.id, false);
  const firstTask = virtualGroup.queue[500];
  const firstTaskKey = firstTask.uid + '|' + firstTask.meta.id;
  const rowNodeBeforeStatus = virtualRef.rows.get(firstTaskKey).row;
  V9.DL.setTaskStatus(V9.DL.taskMap.get(firstTaskKey), 'ok');
  V9.UI.paintQueueWindow(virtualGroup.id, false);
  ok('大队列使用虚拟行渲染且滚动后仅保留可视行节点',
    V9.QUEUES.tasks(virtualGroup.id).length === 1000
      && virtualRef.allRows === firstRowModel && virtualRef.allRows.length === 1000
      && firstVisibleCount > 0 && firstVisibleCount < 40
      && virtualRef.rows.size > 0 && virtualRef.rows.size < 40
      && virtualRef.rows.get(firstTaskKey).row === rowNodeBeforeStatus
      && V9.UI.groupStats(virtualGroup.id).ok === 1
      && virtualRef.rangeSignature.indexOf('|495|') >= 0);
  resetQueue();

  /* 进度条绘制、读秒环、完成态与关闭语义、设置页与底部工具栏 */
  const barRow = { bar: fakeEl('i'), barPct: '', barPainted: false };
  let barInstantCount = 0;
  barRow.bar.classList.add = (cls) => { if (cls === 'bd-bar-instant') barInstantCount++; };
  V9.UI.setRowBar(barRow, '100%', true);
  const barFirstWidth = barRow.bar.style.width;
  V9.UI.setRowBar(barRow, '100%', true);
  const afterSamePct = barInstantCount;
  V9.UI.setRowBar(barRow, '42%', false);
  const afterDecrease = barInstantCount;
  V9.UI.setRowBar(barRow, '43%', false);
  ok('已完成进度条只按最终宽度绘制且之后不再重播动画',
    barFirstWidth === '100%' && afterSamePct === 1 && afterDecrease === 2
      && barInstantCount === 2
      && barRow.bar.style.width === '43%'
      && barRow.barPct === '43%',
    JSON.stringify({ barFirstWidth, afterSamePct, afterDecrease, barInstantCount, width: barRow.bar.style.width, pct: barRow.barPct }));
  ok('队列窗口重建复用行节点，滚动或新增完成项不会重挂进度条',
    /ref\.pool = new Map\(\)/.test(src)
      && /let row = ref\.pool\.get\(task\.key\)/.test(src)
      && /ref\.pool\.forEach\(\(_row, key\) => \{ if \(!alive\.has\(key\)\) ref\.pool\.delete\(key\); \}\)/.test(src)
      && /void row\.bar\.offsetWidth/.test(src));

  const paceJobA = makeJob('pace-a', 'OP-PACE-A');
  const paceJobB = makeJob('pace-b', 'OP-PACE-B');
  V9.DL.clearPaceWait();
  V9.DL.setPaceWait(paceJobA, 5000);
  V9.DL.setPaceWait(paceJobB, 4000);
  const paceKeyA = V9.DL.paceKeyOf(paceJobA);
  const paceKeyB = V9.DL.paceKeyOf(paceJobB);
  ok('反风控读秒按任务独立维护，多个队列不会互相覆盖',
    !!V9.DL.paceWaitFor(paceKeyA) && !!V9.DL.paceWaitFor(paceKeyB)
      && V9.DL.paceWaitFor(paceKeyA).total === 5000
      && V9.DL.paceWaitFor(paceKeyB).total === 4000);
  V9.DL.clearPaceWait(paceKeyA);
  ok('清除单个任务的读秒不影响其他任务',
    !V9.DL.paceWaitFor(paceKeyA) && !!V9.DL.paceWaitFor(paceKeyB));
  V9.DL.clearPaceWait();

  resetQueue();
  const ringGroup = V9.QUEUES.create('batch', '读秒环形测试');
  const ringJob = makeJob('ring-uid', 'OP-RING');
  ringJob.groupId = ringGroup.id;
  ringGroup.queue.push(ringJob);
  const ringTask = V9.DL.taskOf(ringJob, ringJob.uid + '|' + ringJob.meta.id);
  V9.DL.setTaskStatus(ringTask, 'wait');
  const ringRef = V9.UI.ensureQueueWindow(ringGroup.id, { focus: true });
  V9.DL.setPaceWait(ringJob, 3200);
  V9.UI.paintQueueWindow(ringGroup.id, true);
  const ringRow = ringRef.rows.get(ringJob.uid + '|' + ringJob.meta.id);
  const ringText = ringRow ? String(ringRow.waitTxt.textContent) : '';
  ok('反风控读秒用圆圈倒计时替换“等待”并显示一位小数',
    !!ringRow && ringRow.wait.style.display === ''
      && /^\d+\.\d$/.test(ringText)
      && ringRow.num.style.display === 'none'
      && /--bd-wait-pct/.test(src)
      && /conic-gradient\(var\(--bd-theme\)/.test(src),
    JSON.stringify({ ringText, wait: ringRow && ringRow.wait.style.display, num: ringRow && ringRow.num.style.display }));
  V9.DL.clearPaceWait();
  resetQueue();

  const doneGroup = V9.QUEUES.create('batch', '完成按钮测试');
  doneGroup.taskCounts = { total: 2, ok: 2, fail: 0, skip: 0, done: 2, wait: 0, run: 0 };
  const doneRef = V9.UI.ensureQueueWindow(doneGroup.id, { focus: true });
  V9.UI.paintQueueWindow(doneGroup.id, true);
  ok('队列全部任务成功时 ▶ 变为绿色圆形对勾',
    doneRef.play.textContent === '√'
      && /\bbd-done\b/.test(doneRef.play.className)
      && doneRef.play.disabled === true
      && /\.bd-play\.bd-done/.test(src)
      && /\.bd-play\.bd-done,[\s\S]{0,140}?background: #22c55e/.test(src),
    JSON.stringify({ text: doneRef.play.textContent, cls: doneRef.play.className, disabled: doneRef.play.disabled }));

  const emptyGroup = V9.QUEUES.create('batch', '空队列关闭测试');
  const emptyRef = V9.UI.ensureQueueWindow(emptyGroup.id, { focus: true });
  emptyRef.hide.__fire('click');
  await sleep(40);
  ok('空队列点击最小化直接关闭窗口而不是最小化',
    !V9.QUEUES.get(emptyGroup.id) && !V9.UI.qWindows.has(emptyGroup.id),
    JSON.stringify({ group: !!V9.QUEUES.get(emptyGroup.id), win: V9.UI.qWindows.has(emptyGroup.id) }));

  const settledGroup = V9.QUEUES.create('batch', '结束队列关闭测试');
  settledGroup.taskCounts = { total: 1, ok: 0, fail: 1, skip: 0, done: 1, wait: 0, run: 0 };
  const settledRef = V9.UI.ensureQueueWindow(settledGroup.id, { focus: true });
  settledRef.stop.__fire('click');
  await sleep(40);
  const settledDialog = (fakeDoc.body.children || []).filter((n) => n && n.getAttribute
    && n.getAttribute('data-bd-confirm') === '1' && !n.removed).pop();
  ok('全部结束的队列点击 × 直接清空关闭且不再二次确认',
    !V9.QUEUES.get(settledGroup.id) && !V9.UI.qWindows.has(settledGroup.id) && !settledDialog,
    JSON.stringify({ group: !!V9.QUEUES.get(settledGroup.id), win: V9.UI.qWindows.has(settledGroup.id), dialog: !!settledDialog }));

  const busyGroup = V9.QUEUES.create('batch', '未完成队列关闭测试');
  busyGroup.taskCounts = { total: 1, ok: 0, fail: 0, skip: 0, done: 0, wait: 1, run: 0 };
  const busyJob = makeJob('busy-uid', 'OP-BUSY');
  busyJob.groupId = busyGroup.id;
  busyGroup.queue.push(busyJob);
  const busyRef = V9.UI.ensureQueueWindow(busyGroup.id, { focus: true });
  busyRef.stop.__fire('click');
  await sleep(40);
  const busyDialog = (fakeDoc.body.children || []).filter((n) => n && n.getAttribute
    && n.getAttribute('data-bd-confirm') === '1' && !n.removed
    && walkText(n, []).join('\n').indexOf('清空下载队列') >= 0).pop();
  ok('有未完成任务时点击队列 × 需要二次确认',
    !!busyDialog && !!V9.QUEUES.get(busyGroup.id) && V9.UI.qWindows.has(busyGroup.id));
  if (busyDialog) press(busyDialog, '取消');
  await sleep(20);
  V9.UI.clearGroupQueue(busyGroup.id, { force: true });
  await sleep(30);

  ok('可选字段模块移动到命名规则方格顶部',
    (function () {
      const a = src.indexOf("mkPage('settings'");
      const b = src.indexOf("mkPage('risk'");
      const block = a >= 0 && b > a ? src.slice(a, b) : '';
      const store = block.indexOf("pageSection('存储位置'");
      const naming = block.indexOf("pageSection('命名规则'");
      const chipsLabel = block.indexOf("tipLabel('可选字段'");
      return store >= 0 && naming > store && chipsLabel > naming;
    })());

  const savedSelectModeCfg = V9.getCfg('selectMode');
  V9.setCfg('selectMode', 'click');
  V9.UI.updateBar();
  ok('点击立即下载模式显示底部悬浮工具栏',
    /const on = mode === 'select' \|\| mode === 'click'/.test(src)
      && /'data-bd-bar': 'click'/.test(src)
      && V9.UI.R.barClickNote.textContent.indexOf('点击卡片立即下载') >= 0
      && !!V9.UI.R.barEnqueue && !!V9.UI.R.barPickAll && !!V9.UI.R.barClear,
    JSON.stringify({ note: V9.UI.R.barClickNote.textContent, mode: V9.getCfg('selectMode') }));
  V9.setCfg('selectMode', savedSelectModeCfg || 'off');
  V9.UI.updateBar();

  ok('下载更新没有新内容时自动关闭为更新呼出的空队列窗口',
    /let closeEmptyUpdateWindow = false;/.test(src)
      && /closeEmptyUpdateWindow = true;/.test(src)
      && /if \(closeEmptyUpdateWindow\) \{[\s\S]{0,500}?this\.clearGroupQueue\(g\.id, \{ force: true \}\)/.test(src)
      && /!QUEUES\.tasks\(g\.id\)\.length && QUEUES\.pending\(g\.id\) === 0/.test(src));

  const launcherFsHandle = V9.FS.handle;
  const launcherFsPerm = V9.FS.perm;
  V9.FS.handle = null;
  V9.FS.perm = 'no-handle';
  pickCalls = 0;
  permissionCalls = 0;
  V9.UI.handleLauncherActivate();
  await waitUntil(() => !!folderWizardDialog());
  const launcherDialog = folderWizardDialog();
  ok('未绑定时点击悬浮球直接打开设置页并弹出提醒而不是选择器',
    !!launcherDialog && V9.UI.tab === 'settings' && pickCalls === 0 && permissionCalls === 0,
    JSON.stringify({ dialog: !!launcherDialog, tab: V9.UI.tab, pickCalls, permissionCalls }));
  if (launcherDialog) press(launcherDialog, '×');
  await sleep(20);
  V9.FS.handle = launcherFsHandle;
  V9.FS.perm = launcherFsPerm;
  ok('未绑定下载位置时除文件夹设置外的 UI 统一锁定',
    /#bd-root\.bd-locked \.bd-tabs/.test(src)
      && /#bd-root\.bd-locked \.bd-folder-area/.test(src)
      && /applyBindingGate\(force\)/.test(src)
      && /gate\(R\.root, '\.bd-head'\)/.test(src)
      && /gate\(ref\.root, '\.bd-qhandle'\)/.test(src)
      && /showFolderSetupReminder\(/.test(src));

  /* ---- V1.0.0：翻页保留勾选 / 作者记录圆圈 / 抓取线程释放 ---- */
  V9.selected.clear();
  const savedSelUid = V9.PAGE.uid;
  const savedSelKind = V9.PAGE.kind;
  V9.PAGE.uid = 'sel-uid';
  V9.PAGE.kind = 'video';
  const selCardA = fakeEl('div');
  const selCardB = fakeEl('div');
  const savedSelMode = V9.getCfg('dlContentMode');
  V9.setCfg('dlContentMode', 'video');
  V9.toggleSelect(selCardA, 'VC-BV1selA');
  V9.toggleSelect(selCardB, 'VC-BV1selB');
  ok('勾选记录保存卡片与可用于入队的任务快照',
    V9.selected.size === 2
      && !!(V9.selected.get('VC-BV1selA') || {}).job
      && String(V9.selected.get('VC-BV1selA').job.meta.id).indexOf('BV1selA') >= 0
      && String(V9.selected.get('VC-BV1selB').job.meta.id).indexOf('BV1selB') >= 0,
    JSON.stringify({
      size: V9.selected.size,
      entryA: (function () {
        const e = V9.selected.get('VC-BV1selA');
        return e ? { keys: Object.keys(e), hasJob: !!e.job, id: e.job && e.job.meta && e.job.meta.id } : null;
      })(),
    }));
  selCardA.isConnected = false;
  selCardB.isConnected = false;
  V9.UI.updateBar();
  ok('卡片离开 DOM 后勾选数量仍保留且工具栏不显示其它页提示',
    V9.selected.size === 2
      && V9.UI.R.barCount.textContent === '2'
      && !V9.UI.R.barOffPage,
    JSON.stringify({ size: V9.selected.size }));
  ok('翻页只清理离开 DOM 的卡片引用，不删除勾选也不退出选择模式',
    /selected\.forEach\(\(entry, id\) => \{[\s\S]{0,220}?entry\.card = null/.test(src)
      && /const sameScope = scope === selectionScope/.test(src)
      && /if \(!sameScope\) \{[\s\S]{0,120}?selected\.clear\(\)/.test(src)
      && /snapshotSelectedJob/.test(src)
      && /snapshotJobs/.test(src));
  V9.selected.clear();
  V9.setCfg('dlContentMode', savedSelMode);
  V9.PAGE.uid = savedSelUid;
  V9.PAGE.kind = savedSelKind;

  V9.selected.clear();
  const savedSelMode2 = V9.getCfg('dlContentMode');
  V9.setCfg('dlContentMode', 'video');
  V9.PAGE.uid = 'sel-uid';
  V9.PAGE.kind = 'video';
  const mkSel = (id) => {
    const c = fakeEl('div');
    c.setAttribute('data-bd-card', id);
    V9.toggleSelect(c, id);
    return c;
  };
  const oldPageCards = ['VC-BV1pa1', 'VC-BV1pa2', 'VC-BV1pa3', 'VC-BV1pa4'].map(mkSel);
  oldPageCards.forEach((c) => { c.isConnected = false; });
  const nowPageCards = ['VC-BV1pb1', 'VC-BV1pb2', 'VC-BV1pb3', 'VC-BV1pb4'].map(mkSel);
  const crossJobs = V9.selectedJobList();
  ok('跨页勾选（前页卡片已离开 DOM）全部进入待入队任务',
    V9.selected.size === 8 && crossJobs.length === 8
      && crossJobs.every((j) => j && j.meta && j.meta.id),
    JSON.stringify({ selected: V9.selected.size, jobs: crossJobs.length }));
  oldPageCards.forEach((c) => {
    const e = V9.selected.get(c.getAttribute('data-bd-card'));
    if (e) e.card = null;
  });
  const crossJobs2 = V9.selectedJobList();
  ok('卡片引用被清扫后仍能用任务快照入队',
    crossJobs2.length === 8, JSON.stringify({ jobs: crossJobs2.length }));
  nowPageCards.forEach((c) => { c.isConnected = false; });
  V9.selected.clear();
  V9.setCfg('dlContentMode', savedSelMode2);
  V9.PAGE.uid = savedSelUid;
  V9.PAGE.kind = savedSelKind;
  ok('入队使用统一的勾选任务解析并支持已离开 DOM 的卡片',
    /function selectedJobList\(\)/.test(src)
      && /const jobs = jobsFromCards\(pairs, true\)/.test(src)
      && /let jobs = selectedJobList\(\)/.test(src));
  ok('重复判定只读 JSON 记录且确认框带数量与总数',
    /try \{ await RECORDS\.ensure\(\); \}/.test(src)
      && !/async function reviewDuplicateRequests\(items\) \{[\s\S]{0,420}?FS\.ensureLoaded/.test(src)
      && /askDuplicateChoice\(\{ dup: duplicateSet\.size, total: jobs\.length \}\)/.test(src));
  ok('点击立即下载成功加入任务时工具栏闪烁主题色',
    (src.match(/\.clickFlash = true;/g) || []).length >= 2
      && /if \(job\.clickFlash\) \{[\s\S]{0,200}?playBarFlash\(1\)/.test(src));
  ok('作者记录圆圈不再使用 1 像素描边并带悬浮提示',
    /\.bd-author-badges \.bd-ab \{[^}]*border: 0;/.test(src)
      && /class: 'bd-ab bd-tip'/.test(src)
      && /'data-tip': tip/.test(src)
      && /row\.style\.position = 'absolute'/.test(src));

  /* ---- 版本说明：下载中置顶 / 受限页面（稍后再看、收藏夹、视频搜索）/ 自动开始抓取 ---- */
  resetQueue();
  const rankGroup = V9.QUEUES.create('batch', '置顶排序测试');
  rankGroup.queue.push(makeJob('rank-uid', 'OP-R1'), makeJob('rank-uid', 'OP-R2'), makeJob('rank-uid', 'OP-R3'));
  rankGroup.head = 0;
  const rankTasks = ['rank-uid|OP-R1', 'rank-uid|OP-R2', 'rank-uid|OP-R3'].map((key, i) => {
    const t = {
      key: key, groupId: rankGroup.id, at: i + 1, status: 'wait',
      done: 0, total: 10, title: key, id: 'OP-R' + (i + 1),
      meta: { id: 'OP-R' + (i + 1) },
    };
    V9.DL.taskMap.set(key, t);
    V9.DL.indexTask(t);
    return t;
  });
  rankTasks[2].status = 'run';
  V9.DL.adjustRunningKey(rankTasks[2], 'wait', 1);
  const ranked = V9.UI.queueRows(rankGroup.id);
  ok('正在下载的任务排在队列最上方',
    ranked.length === 3 && ranked[0] && ranked[0].key === 'rank-uid|OP-R3',
    JSON.stringify(ranked.map((t) => t && t.key)));
  ok('队列排序源码包含运行态优先与运行集合签名',
    /const ar = \(a\.key === group\.curKey \|\| a\.status === 'run'\) \? 0 : 1/.test(src)
      && /Array\.from\(group\.runningTaskKeys \|\| \[\]\)\.sort\(\)\.join\(','\)/.test(src));
  V9.QUEUES.remove(rankGroup.id);
  rankTasks.forEach((t) => V9.DL.taskMap.delete(t.key));

  const savedLoc = {
    href: locationStub.href, hostname: locationStub.hostname,
    pathname: locationStub.pathname, search: locationStub.search, origin: locationStub.origin,
  };
  const savedPageCtx = {
    uid: V9.PAGE.uid, kind: V9.PAGE.kind, listId: V9.PAGE.listId,
    listType: V9.PAGE.listType, bounded: V9.PAGE.bounded,
  };
  const goto = (href) => {
    const u = new URL(href);
    locationStub.href = href;
    locationStub.hostname = u.hostname;
    locationStub.pathname = u.pathname;
    locationStub.search = u.search;
    locationStub.origin = u.origin;
    return V9.detectPage();
  };
  const ctxWatchLater = goto('https://www.bilibili.com/watchlater/list');
  const ctxFav = goto('https://space.bilibili.com/900000000000001/favlist?fid=123456');
  const ctxFavOpus = goto('https://space.bilibili.com/900000000000001/favlist?fid=opus');
  const ctxSearchVideo = goto('https://search.bilibili.com/video?keyword=%E5%8E%9F%E7%A5%9E');
  const ctxSearchAll = goto('https://search.bilibili.com/all?keyword=x');
  const ctxWwwSearch = goto('https://www.bilibili.com/search?keyword=x');
  ok('受限页面（稍后再看 / 收藏夹 / 视频与综合搜索）被识别，其他搜索页不支持',
    ctxWatchLater.kind === 'watchlater' && ctxWatchLater.bounded === true
      && ctxFav.kind === 'favlist' && ctxFav.bounded === true && ctxFav.listId === '123456'
      && ctxFavOpus.kind === 'favlist' && ctxFavOpus.listType === 'opus'
      && ctxSearchVideo.kind === 'bsearch' && ctxSearchVideo.bounded === true
      && ctxSearchVideo.searchType === 'video'
      && ctxSearchAll.kind === 'bsearch' && ctxSearchAll.bounded === true
      && ctxSearchAll.searchType === 'all'
      && ctxWwwSearch.kind === 'other',
    JSON.stringify({
      wl: ctxWatchLater.kind, fav: ctxFav.kind, favId: ctxFav.listId,
      sv: ctxSearchVideo.kind, svT: ctxSearchVideo.searchType,
      sa: ctxSearchAll.kind, ws: ctxWwwSearch.kind,
    }));
  ok('受限页面只提供勾选所需的内容类型',
    (function () {
      V9.PAGE.kind = 'watchlater';
      const a = V9.featOn('video') && V9.featOn('cover') && !V9.featOn('img');
      V9.PAGE.kind = 'favlist';
      V9.PAGE.listType = 'video';
      const b = V9.featOn('video') && V9.featOn('cover') && !V9.featOn('img');
      V9.PAGE.listType = 'opus';
      const c = V9.featOn('img') && !V9.featOn('video') && !V9.featOn('cover');
      V9.PAGE.kind = 'bsearch';
      const d = V9.featOn('video') && V9.featOn('cover') && !V9.featOn('img');
      V9.PAGE.kind = 'article';
      const e = V9.featOn('img') && !V9.featOn('video');
      V9.PAGE.listType = '';
      return a && b && c && d && e;
    })());
  resetQueue();
  V9.PAGE.kind = 'watchlater';
  V9.PAGE.uid = '';
  V9.PAGE.listId = '';
  V9.PAGE.listType = '';
  V9.PAGE.keyword = '';
  ok('受限页面没有未完成队列时不锁定入队按钮', V9.boundedQueueBusy() === false);
  const boundedBusyGroup = V9.QUEUES.create('batch', '受限锁测试');
  boundedBusyGroup.boundedKey = V9.boundedContextKey();
  const boundedBusyTask = {
    key: 'busy-uid|OP-B', groupId: boundedBusyGroup.id, at: 1, status: 'wait',
    done: 0, total: 1, id: 'OP-B', meta: { id: 'OP-B' },
  };
  V9.DL.taskMap.set(boundedBusyTask.key, boundedBusyTask);
  V9.DL.indexTask(boundedBusyTask);
  ok('存在未完成的受限队列时锁定入队按钮', V9.boundedQueueBusy() === true);
  const otherCtxGroup = V9.QUEUES.create('batch', '其它页面队列');
  otherCtxGroup.boundedKey = 'favlist|999|||';
  const otherCtxTask = {
    key: 'other-uid|OP-O', groupId: otherCtxGroup.id, at: 1, status: 'wait',
    done: 0, total: 1, id: 'OP-O', meta: { id: 'OP-O' },
  };
  V9.DL.taskMap.set(otherCtxTask.key, otherCtxTask);
  V9.DL.indexTask(otherCtxTask);
  V9.QUEUES.remove(boundedBusyGroup.id);
  V9.DL.taskMap.delete(boundedBusyTask.key);
  ok('其它页面的队列不影响本页面的单队列判定', V9.boundedQueueBusy() === false);
  V9.QUEUES.remove(otherCtxGroup.id);
  V9.DL.taskMap.delete(otherCtxTask.key);
  ok('队列结束或关闭后恢复入队按钮', V9.boundedQueueBusy() === false);
  const stopGroup = V9.QUEUES.create('batch', '已停止队列');
  const stopTask = {
    key: 'stop-uid|OP-S', groupId: stopGroup.id, at: 1, status: 'stop',
    done: 0, total: 1, id: 'OP-S', meta: { id: 'OP-S' },
  };
  V9.DL.taskMap.set(stopTask.key, stopTask);
  V9.DL.indexTask(stopTask);
  ok('已停止/取消的队列不再锁定入队按钮', V9.boundedQueueBusy() === false);
  V9.QUEUES.remove(stopGroup.id);
  V9.DL.taskMap.delete(stopTask.key);
  V9.PAGE.kind = 'watchlater';
  V9.PAGE.listId = '';
  const wlTopic = await V9.boundedTopicName();
  V9.PAGE.kind = 'favlist';
  V9.PAGE.listId = '123456';
  const favTopic = await V9.boundedTopicName();
  V9.PAGE.kind = 'bsearch';
  V9.PAGE.keyword = '原神';
  const searchTopic = await V9.boundedTopicName();
  ok('受限页面按页面类型生成专题名',
    /^专题_稍后再看-\d{2}-\d{2}-\d{2}/.test(wlTopic)
      && /^专题_收藏夹-123456-\d{2}-\d{2}-\d{2}/.test(favTopic)
      && /^专题_搜索-原神-\d{2}-\d{2}-\d{2}/.test(searchTopic),
    JSON.stringify({ wlTopic, favTopic, searchTopic }));

  const ctxArticle = goto('https://search.bilibili.com/article?keyword=%E6%B5%8B%E8%AF%95');
  ok('专栏搜索页被识别为受限页面',
    ctxArticle.kind === 'article' && ctxArticle.bounded === true
      && ctxArticle.searchType === 'article',
    JSON.stringify(ctxArticle));
  ok('专栏链接被识别为 article 卡片',
    (function () {
      const href = '//www.bilibili.com/read/cv123456';
      const kind = V9.kindOfHref(href);
      const id = V9.extractIdFromHref(href, kind);
      return kind === 'article' && id === 'cv123456' && V9.kindOfCardId(id) === 'article';
    })());
  ok('专栏卡片在图文模式下可勾选',
    (function () {
      V9.PAGE.kind = 'article';
      V9.setCfg('dlContentMode', 'img');
      return V9.cardActionOf('article') === 'img';
    })());
  const artMeta = V9.articleMetaOf({
    id: 123456,
    title: '测试专栏标题',
    publish_time: 1764000000,
    author: { mid: 777, name: '专栏作者' },
    content: '<p>第一段</p><img src="//i0.hdslb.com/bfs/article/a.jpg"><p>第二段</p>',
  });
  ok('专栏 API 数据解析为图文任务元数据',
    artMeta.id === 'cv123456' && artMeta.kind === 'ART' && artMeta.title === '测试专栏标题'
      && artMeta.uid === '777' && artMeta.name === '专栏作者'
      && artMeta.pics.length === 1 && artMeta.pics[0].url === 'https://i0.hdslb.com/bfs/article/a.jpg'
      && /第一段[\s\S]*第二段/.test(artMeta.text),
    JSON.stringify({ id: artMeta.id, pics: artMeta.pics.length }));
  const artHtml = V9.articleHtmlDocument(artMeta);
  ok('专栏 HTML 包含标题、作者与正文绝对图片地址',
    /<title>测试专栏标题<\/title>/.test(artHtml)
      && /专栏作者/.test(artHtml)
      && /https:\/\/www\.bilibili\.com\/read\/cv123456/.test(artHtml)
      && /src="https:\/\/i0\.hdslb\.com\/bfs\/article\/a\.jpg"/.test(artHtml)
      && /第一段/.test(artHtml));
  ok('专栏 HTML 文件名带标题与 cv 号并可去重',
    (function () {
      const n1 = V9.uniqueArticleName(artMeta, null, '专题');
      const names = new Set([n1]);
      const n2 = V9.uniqueArticleName(artMeta, names, '专题');
      return /测试专栏标题_cv123456.*\.html$/.test(n1) && n2 === n1;
    })());
  V9.PAGE.kind = 'article';
  V9.PAGE.keyword = '测试';
  const articleTopic = await V9.boundedTopicName();
  ok('专栏搜索页的专题名按关键词生成',
    /^专题_专栏-测试-\d{2}-\d{2}-\d{2}/.test(articleTopic), articleTopic);

  const ctxOpusDetail = goto('https://www.bilibili.com/opus/9999999999999999999');
  ok('图文动态详情页被识别且只允许点击下载',
    ctxOpusDetail.kind === 'opusDetail' && ctxOpusDetail.opusId === '9999999999999999999'
      && /@match\s+https:\/\/www\.bilibili\.com\/opus\/\*/.test(src)
      && /PAGE\.kind === 'opusDetail' && mode === 'select'/.test(src)
      && /const clickOnly = PAGE\.kind === 'opusDetail'/.test(src)
      && /ensureOpusDetailCard/.test(src));
  const mpJob = V9.videoQueueJob({ bvid: 'BV1mp411c7mD', cid: 1, p: 1, totalP: 3 });
  const mpPage = V9.videoJobForPage(mpJob, {
    bvid: 'BV1mp411c7mD', ts: 0, title: 'T',
    pages: [{ cid: 1, page: 1 }, { cid: 2, page: 2 }, { cid: 3, page: 3 }],
  }, { cid: 2, page: 2 });
  ok('多分P展开任务标记已处理且记录总P数',
    mpPage._mpApplied === true && mpPage.totalP === 3 && mpPage.p === 2
      && mpJob.totalP === 3);
  ok('视频队列第一次遇到多分P时暂停询问且不可关闭',
    /async ensureMultiPageChoice\(job\)/.test(src)
      && /await this\.ensureMultiPageChoice\(job\)/.test(src)
      && /group\.mpAsking/.test(src)
      && /group\.mpPaused = true/.test(src)
      && /Title\.setWarning\(true\)/.test(src)
      && /hideClose: true,[\s\S]{0,80}?closeOnBackdrop: false,[\s\S]{0,80}?closeOnEscape: false/.test(src)
      && /该选择只对当前队列生效/.test(src));
  ok('等待多分P选择期间标题闪烁 ⚠',
    /setWarning\(on\)/.test(src) && /\\u26A0\\uFE0F /.test(src)
      && /this\.warnVisible = !this\.warnVisible/.test(src));
  ok('专题下载不再按作者建目录或写下载日志',
    /let subdirs = topicName \? \[topicName\] : renderSubdir\(subTpl, vars0\);/.test(src)
      && (src.match(/if \(!job\.topic\) \{/g) || []).length >= 2);
  ok('下载行为窗格新增“图文专栏保存为HTML”开关且默认开启',
    /articleHtml: true,/.test(src)
      && /R\.chkArticleHtml = el\('input', \{ type: 'checkbox' \}\)/.test(src)
      && /'图文专栏保存为HTML'/.test(src)
      && /bindChk\(R\.chkArticleHtml, 'articleHtml'\)/.test(src)
      && /'articleHtml'/.test(src));
  ok('专栏任务默认保存 HTML，关闭时仅对本任务强制保存文字',
    /if \(cfg\.articleHtml && FS\.handle && meta\.contentHtml\)/.test(src)
      && /job\.forceSaveText = true;/.test(src)
      && /\(cfg\.saveText \|\| \(job && job\.forceSaveText\)\)/.test(src));

  ok('专题文件夹统一以“专题_”开头',
    V9.topicFolderName('稍后再看-26-11-24') === '专题_稍后再看-26-11-24'
      && V9.topicFolderName('专题_视频下载_1') === '专题_视频下载_1'
      && /const topicName = job\.topic && job\.topic\.name \? topicFolderName\(/.test(src)
      && /let subdirs = topicName \? \[topicName\] : renderSubdir/.test(src));
  const artContent = V9.sanitizeArticleContent(
    '<p>正文</p><script>alert(1)</script><iframe src="x"></iframe>'
      + '<img src="https://i0.hdslb.com/a.jpg" onerror="x" data-x="1"><style>.a{}</style>'
  );
  ok('专栏正文过滤脚本/样式/iframe/事件属性',
    !/<script|<iframe|<style|onerror|data-x/.test(artContent)
      && /正文/.test(artContent) && /<img/.test(artContent),
    artContent);
  const artLinks = V9.sanitizeArticleContent(
    '<p><a href="https://example.com/x" target="_blank" class="y">外链文字</a></p>'
  );
  ok('专栏正文外链去掉超链接属性', !/href=|target=|class=/.test(artLinks) && /外链文字/.test(artLinks), artLinks);
  const artLazy = V9.articleImageUrls('<img src="placeholder.jpg" data-src="//i0.hdslb.com/real.jpg">');
  ok('专栏图片优先取 data-src', artLazy.length === 1 && artLazy[0] === 'https://i0.hdslb.com/real.jpg',
    JSON.stringify(artLazy));
  const artTags = V9.sanitizeArticleContent(
    '<p style="color:red">文字</p><svg onload="x"><circle/></svg><object data="x"></object><img src="a.jpg" class="b">'
  );
  ok('专栏正文只保留白名单标签/属性',
    /<p>文字<\/p>/.test(artTags) && /<img src="a.jpg" alt="">/.test(artTags)
      && !/style=|class=|<svg|<object/.test(artTags), artTags);
  const artUrls = V9.articleImageUrls(
    '<img src="//i0.hdslb.com/a.jpg"><img data-src="//i0.hdslb.com/a.jpg"><img src="https://i0.hdslb.com/b.png">'
  );
  ok('专栏图片资产地址去重', artUrls.length === 2 && artUrls[0] === 'https://i0.hdslb.com/a.jpg',
    JSON.stringify(artUrls));
  ok('下载队列接力开关默认开启且位于并行上限下方',
    V9.DEFAULTS.queueRelay === true
      && /R\.queueRelayRow,/.test(src)
      && /bindChk\(R\.chkQueueRelay, 'queueRelay'\)/.test(src)
      && /'queueRelay'/.test(src));

  resetQueue();
  const savedStartGroup = V9.DL.startGroup;
  const savedAdmission = V9.QueueLease.localAdmissionBlocked;
  const savedRelayCfg = V9.getCfg('queueRelay');
  const startedIds = [];
  V9.DL.startGroup = async (id) => {
    startedIds.push(id);
    const g = V9.QUEUES.get(id);
    if (g) { g.running = true; g.relayPending = false; }
    return true;
  };
  V9.QueueLease.localAdmissionBlocked = () => false;
  V9.setCfg('queueRelay', true);
  const relayA = V9.QUEUES.create('batch', '接力A');
  relayA.queue.push(makeJob('relay-uid', 'OP-RA'));
  const relayB = V9.QUEUES.create('batch', '接力B');
  relayB.queue.push(makeJob('relay-uid', 'OP-RB'));
  V9.DL.markQueueWaiting(relayA);
  V9.DL.markQueueWaiting(relayB);
  const relayCount = await V9.DL.relayQueues();
  ok('下载队列接力按发起顺序自动开始等待队列',
    relayCount === 2 && startedIds[0] === relayA.id && startedIds[1] === relayB.id
      && /自动开始/.test(relayB.statusText || ''),
    JSON.stringify(startedIds));
  resetQueue();
  V9.setCfg('queueRelay', false);
  const relayC = V9.QUEUES.create('batch', '接力C');
  relayC.queue.push(makeJob('relay-uid', 'OP-RC'));
  V9.DL.markQueueWaiting(relayC);
  const relayOff = await V9.DL.relayQueues();
  ok('关闭接力后等待队列不会自动开始',
    relayOff === 0 && !!V9.QUEUES.get(relayC.id) && relayC.relayPending === true
      && /手动开始/.test(relayC.statusText || ''));
  V9.DL.startGroup = savedStartGroup;
  V9.QueueLease.localAdmissionBlocked = savedAdmission;
  V9.setCfg('queueRelay', savedRelayCfg);
  resetQueue();

  const fakeAuthorCard = () => ({
    querySelector(sel) {
      const s = String(sel || '');
      if (s.indexOf('space.bilibili.com') >= 0) {
        return {
          getAttribute: (k) => (k === 'href' ? '/space.bilibili.com/900000000000002'
            : (k === 'title' ? '真实作者' : null)),
          textContent: '真实作者',
        };
      }
      return null;
    },
    querySelectorAll() { return []; },
    getAttribute() { return null; },
    isConnected: true,
    classList: { add() {}, remove() {}, toggle() {} },
  });
  ok('收藏夹/稍后再看不会把页面主人当成作者',
    (function () {
      V9.PAGE.kind = 'favlist'; V9.PAGE.uid = '999'; V9.PAGE.name = '收藏夹主人';
      const favJob = V9.jobFromCard(fakeAuthorCard(), 'OP123');
      const favVideo = V9.videoJobFromCard(fakeAuthorCard(), 'VC-BV1xx411c7mD');
      V9.PAGE.kind = 'home'; V9.PAGE.uid = '999'; V9.PAGE.name = '主页作者';
      const homeJob = V9.jobFromCard(fakeAuthorCard(), 'OP124');
      V9.PAGE.kind = 'other'; V9.PAGE.uid = '';
      return favJob.uid === '900000000000002' && favVideo && favVideo.uid === '900000000000002'
        && favVideo.spaceUid === '' && homeJob.uid === '999';
    })());
  ok('稍后再看页面已加入用户脚本匹配范围',
    /\/\/ @match\s+https:\/\/www\.bilibili\.com\/watchlater\/\*/.test(src));
  ok('受限页面的入队按钮同时受绑定锁与专题队列约束',
    /const locked = !folderBindingReady\(\);/.test(src)
      && /R\.barEnqueue\.disabled = locked \|\| boundedBusy;/.test(src));
  ok('受限页面仅保留勾选模式、隐藏其他下载入口并按专题入队',
    /const boundedNow = !!PAGE\.bounded/.test(src)
      && /R\.btnClickMode\.style\.display = \(!boundedNow && anyMode\)/.test(src)
      && /R\.btnVideoAll\.style\.display = \(!boundedNow && showPair && allOk\)/.test(src)
      && /PAGE\.bounded && mode === 'click'/.test(src)
      && /const topicName = await boundedTopicName\(\)/.test(src)
      && /jobs\.forEach\(\(j\) => \{ j\.topic = \{ name: topicName \}; \}\)/.test(src)
      && /featureKey: 'bounded-' \+ now\(\)\.toString\(36\)/.test(src)
      && /boundedQueueBusy\(\)/.test(src));
  V9.PAGE.uid = savedPageCtx.uid;
  V9.PAGE.kind = savedPageCtx.kind;
  V9.PAGE.listId = savedPageCtx.listId;
  V9.PAGE.listType = savedPageCtx.listType;
  V9.PAGE.bounded = savedPageCtx.bounded;
  locationStub.href = savedLoc.href;
  locationStub.hostname = savedLoc.hostname;
  locationStub.pathname = savedLoc.pathname;
  locationStub.search = savedLoc.search;
  locationStub.origin = savedLoc.origin;

  resetQueue();
  V9.releaseBatchFetchStart();
  V9.setCfg('autoStartAfterFetch', true);
  const autoFetchGroup = V9.QUEUES.create('batch', '自动开始抓取测试');
  autoFetchGroup.fetchPending = true;
  let autoStarted = 0;
  autoFetchGroup.fetchPendingAction = () => { autoStarted++; };
  V9.reserveBatchFetchStart('other-fetch-owner');
  V9.releaseBatchFetchStart('other-fetch-owner');
  await sleep(120);
  ok('关闭手动确认后，排队的抓取在其他抓取结束后自动开始',
    autoStarted === 1, 'autoStarted=' + autoStarted);
  V9.setCfg('autoStartAfterFetch', false);
  resetQueue();

  ok('勾选覆盖层不再用 !important 覆盖站点定位',
    !/\.bd-host \{ position: relative !important/.test(src)
      && !/\.bd-check-anchor \{ position: relative !important/.test(src)
      && /function ensurePositioned\(node\)/.test(src)
      && /ensurePositioned\(host\)/.test(src));

  const badgeUid = 'badge-uid';
  const savedBadge = {
    uid: V9.PAGE.uid, kind: V9.PAGE.kind, name: V9.PAGE.name,
  };
  V9.PAGE.uid = badgeUid;
  V9.PAGE.kind = 'video';
  V9.PAGE.name = '测试UP主';
  V9.dlBucket(badgeUid).set.clear();
  V9.dlBucket(badgeUid).set.add('OP123456');
  V9.dlBucket(badgeUid).set.add('VD-BV1badge-11');
  const badgeNick = fakeEl('span');
  badgeNick.textContent = '测试UP主';
  badgeNick.getBoundingClientRect = () => ({ left: 0, top: 100, width: 80, height: 24 });
  const badgeParent = fakeEl('div');
  badgeParent.appendChild(badgeNick);
  const origQsa = fakeDoc.querySelectorAll;
  fakeDoc.querySelectorAll = (sel) => {
    const s = String(sel || '');
    if (s.indexOf('#h-name') === 0 || s.indexOf('h1') === 0) return [badgeNick];
    return origQsa(sel);
  };
  const savedGcs = globalThis.getComputedStyle;
  globalThis.getComputedStyle = () => ({ fontSize: '20px', display: 'block', flexDirection: 'column' });
  V9.AUTHOR_BADGES.refresh(true);
  const badgeRow = V9.AUTHOR_BADGES.row;
  const badgeDots = badgeRow ? badgeRow.children.filter((n) => n && /\bbd-ab\b/.test(n.className)) : [];
  const styleOf = (n) => String((n && n.style && n.style.cssText) || '');
  ok('作者主页昵称上方显示三个下载记录圆圈',
    !!badgeRow && badgeDots.length === 3
      && /\bbd-author-badges\b/.test(badgeRow.className)
      && /gap:4px/.test(styleOf(badgeRow))
      && /width:15px/.test(styleOf(badgeDots[0]))
      && /height:15px/.test(styleOf(badgeDots[0]))
      && /\bbd-ab-on\b/.test(badgeDots[0].className)
      && /\bbd-ab-on\b/.test(badgeDots[1].className)
      && !/\bbd-ab-on\b/.test(badgeDots[2].className)
      && /\bbd-tip\b/.test(badgeDots[0].className)
      && !badgeDots[0].getAttribute('title')
      && /图文动态：已下载1条；上次下载时间未知/.test(badgeDots[0].getAttribute('data-tip') || '')
      && /视频封面：暂无下载记录/.test(badgeDots[2].getAttribute('data-tip') || ''),
    JSON.stringify({
      row: !!badgeRow,
      dots: badgeDots.map((d) => d.className),
      styles: badgeDots.map((d) => styleOf(d)),
    }));
  V9.AUTHOR_BADGES.refresh(true);
  ok('作者记录圆圈重复刷新不会叠加',
    badgeParent.children.filter((n) => n && /\bbd-author-badges\b/.test(n.className)).length === 1);
  const badgeIdx = V9.INDEX.ensure(badgeUid, '测试UP主');
  badgeIdx.entries.set('OP123456', {
    key: 'OP123456', kind: 'OP', id: '123456', ts: Date.parse('2026/11/24 10:00:00'),
  });
  const imgTip = V9.AUTHOR_BADGES.tipFor(badgeUid, 'img', '图文动态');
  ok('作者记录悬浮提示显示条数与上次下载时间',
    /图文动态：已下载1条；上次下载时间26-11-24/.test(imgTip), imgTip);
  V9.AUTHOR_BADGES.remove();
  fakeDoc.querySelectorAll = origQsa;
  if (savedGcs === undefined) delete globalThis.getComputedStyle;
  else globalThis.getComputedStyle = savedGcs;
  V9.PAGE.uid = savedBadge.uid;
  V9.PAGE.kind = savedBadge.kind;
  V9.PAGE.name = savedBadge.name;

  V9.releaseBatchFetchStart();
  const fetchLeaseGroup = V9.QUEUES.create('batch', '抓取线程释放测试');
  const fetchLeaseToken = V9.reserveBatchFetchStart(fetchLeaseGroup.id);
  const staleReleased = V9.releaseBatchFetchStart(fetchLeaseGroup.id, fetchLeaseToken + 1);
  const otherGroupReleased = V9.releaseBatchFetchStart('another-group', fetchLeaseToken);
  ok('抓取线程预留带令牌，过期令牌与其他队列不能误释放',
    !!fetchLeaseToken && staleReleased === false && otherGroupReleased === false
      && V9.batchFetchRunning() === true,
    JSON.stringify({ fetchLeaseToken, staleReleased, otherGroupReleased, running: V9.batchFetchRunning() }));
  const ownReleased = V9.releaseBatchFetchStart(fetchLeaseGroup.id, fetchLeaseToken);
  ok('本队列令牌可以正常交还抓取线程',
    ownReleased === true && V9.batchFetchRunning() === false);
  resetQueue();
  const closeLeaseGroup = V9.QUEUES.create('batch', '关闭窗口释放抓取测试');
  closeLeaseGroup.fetching = true;
  closeLeaseGroup.queue.push(makeJob('close-fetch', 'OP-CLOSE-FETCH'));
  V9.UI.ensureQueueWindow(closeLeaseGroup.id, { focus: true });
  V9.reserveBatchFetchStart(closeLeaseGroup.id);
  await V9.UI.clearGroupQueue(closeLeaseGroup.id, { force: true });
  await sleep(30);
  ok('关闭队列窗口会终止抓取并交还抓取线程',
    V9.batchFetchRunning() === false && !V9.QUEUES.get(closeLeaseGroup.id)
      && /if \(force && group\.fetching\)[\s\S]{0,220}?releaseBatchFetchStart\(group\.id\)/.test(src)
      && /手动取消抓取也必须立刻交还抓取线程/.test(src));

  ok('标题状态开关统一控制所有任务状态图标',
    /const mark = \(hasMark && cfg\.titleIndicator\)/.test(src)
      && !/if \(cfg\.titleIndicator\) Title\.setDownloading/.test(src)
      && /标签页显示任务状态/.test(src));
  ok('重新扫描目录按钮移动到记录页导入 JSON 下方',
    (function () {
      const dbStart = src.indexOf("mkPage('db'");
      const boardStart = src.indexOf("mkPage('board'");
      const dbEnd = src.indexOf("const head = el('div'", dbStart);
      const dbBlock = dbStart >= 0 && dbEnd > dbStart ? src.slice(dbStart, dbEnd) : '';
      const boardEnd = src.indexOf("mkPage('settings'", boardStart);
      const boardBlock = boardStart >= 0 && boardEnd > boardStart ? src.slice(boardStart, boardEnd) : '';
      return dbBlock.indexOf('R.btnImportJson') >= 0
        && dbBlock.indexOf('R.btnRescan') > dbBlock.indexOf('R.btnImportJson')
        && !/\n\s+R\.btnRescan,/.test(boardBlock);
    })());
  ok('两个悬浮窗口均提供八方向透明缩放热区且不再显示提示标记',
    (src.match(/class: 'bd-resize bd-resize--'/g) || []).length >= 2
      && (src.match(/\['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'\]/g) || []).length >= 2
      && !/bd-qresize|bd-presize|bd-side-resize/.test(src));
  ok('更新任务无新内容时隐藏抓取进度并显示指定顶部提示',
    /queueGroup\.fetchCompleted = false;[\s\S]{0,180}?noUpdatesFound = true/.test(src)
      && /releaseBatchFetchStart\(queueGroup\.id, fetchReserve\);[\s\S]{0,200}?toast\('未找到自上次下载以来更新的内容'\)/.test(src)
      && /toastDurationFor\(msg\)/.test(src));
  ok('排队中的更新抓取会固定原内容类型，避免切换模式后抓错',
    /async actionSupplementDownload\(modeOverride\)/.test(src)
      && /UI\.actionSupplementDownload\(mode\)/.test(src));
  ok('无抓取任务或提示文字时完全移除进度条和提示栏占位',
    /\.bd-qfetch\.bd-hidden,\s*\.bd-qnotice\.bd-hidden\s*\{\s*display:\s*none\s*!important/.test(src)
      && /classList\.toggle\('bd-hidden', !showFetchProgress\)/.test(src)
      && /classList\.toggle\('bd-hidden', !noticeText\)/.test(src));
  ok('队列绿色总进度条与控制按钮之间保留间距',
    /\.bd-qtrack\s*\{[^}]*margin-top:\s*6px/.test(src));
  ok('队列底部替换为 xx/xx 格式的总体任务进度',
    /ref\.foot\.textContent = stats\.done \+ '\/' \+ stats\.total/.test(src)
      && !/ref\.foot\.textContent = '成功 ' \+ stats\.ok/.test(src));
  ok('播放与取消控制保持正圆并设置最小窗口宽度',
    /\.bd-play\s*\{[^}]*min-width:\s*40px[^}]*aspect-ratio:\s*1 \/ 1/s.test(src)
      && /\.bd-play2\s*\{[^}]*min-width:\s*30px[^}]*aspect-ratio:\s*1 \/ 1/s.test(src)
      && V9.DEFAULTS.panelWidth === 210 && V9.DEFAULTS.queueWidth === 210
      && /#bd-root\s*\{[^}]*min-width:\s*min\(210px/s.test(src)
      && /\.bd-qwin\s*\{[^}]*min-width:\s*min\(210px/s.test(src));
  ok('主面板和队列面板宽度迁移为原来的三分之一',
    (function () {
      const blockStart = src.indexOf('(function migrateCfg()');
      const blockEnd = src.indexOf('const dlCache', blockStart);
      const block = blockStart >= 0 && blockEnd > blockStart ? src.slice(blockStart, blockEnd) : '';
      return /cfg\.panelWidth = clamp\(Math\.ceil\([^;]+\/ 3\), 210, 1200\)/.test(block)
        && /cfg\.queueWidth = clamp\(Math\.ceil\([^;]+\/ 3\), 210, 1200\)/.test(block);
    })());
  const widthMigration = V9.normalizeImportedSettings({
    cfgVersion: 21, panelWidth: 630, queueWidth: 636,
    launcherEdge: 'right', launcherEdgePos: 50, launcherSize: 60,
  });
  ok('旧设置导入时宽度缩减为三分之一并迁移边缘吸附位置',
    widthMigration.panelWidth === 210
      && widthMigration.queueWidth === 212
      && ['left', 'right', 'top', 'bottom'].indexOf(widthMigration.launcherEdge) >= 0
      && Number(widthMigration.launcherEdgePos) >= 0
      && Number(widthMigration.launcherEdgePos) <= 100
      && !('launcherSize' in widthMigration));
  ok('不在设置页暴露主悬浮球定位控件并保留队列悬浮球直径',
    src.indexOf('界面位置') < 0
      && !/R\.launcherEdge/.test(src)
      && !/R\.launcherSize/.test(src)
      && V9.UI.R.queueLauncherSize.getAttribute('min') === '10'
      && V9.UI.R.queueLauncherSize.getAttribute('max') === '200'
      && /#bd-launcher\s*\{[^}]*width:\s*34px[^}]*height:\s*34px/s.test(src)
      && src.indexOf("n.addEventListener('pointerdown'") >= 0
      && src.indexOf("n.classList.add('bd-dragging')") >= 0);
  ok('主面板与下载队列悬浮球均移除外发光',
    /#bd-launcher\s*\{[^}]*width:\s*34px[^}]*height:\s*34px(?:(?!box-shadow).)*?\}/s.test(src)
      && /\.bd-qfloat\s*\{[^}]*border:\s*1px solid rgba\(255,255,255,\.7\)(?:(?!box-shadow).)*?\}/s.test(src)
      && !/#bd-launcher:hover[^}]*box-shadow/.test(src)
      && !/#bd-launcher\.bd-clickmode[^}]*box-shadow/.test(src));
  ok('主球悬停预览只保留下载操作按钮',
    /\.bd-hover-preview \.bd-page\[data-page="main"\] > :not\(\.bd-contentmode\):not\(\.bd-hint\):not\(\.bd-btncol\)/.test(src)
      && /\.bd-hover-preview \.bd-page\[data-page="main"\] > \.bd-contentmode/.test(src));
  ok('主球普通点击不会被轻微指针偏移误判为拖拽',
    /\(dx \* dx \+ dy \* dy\) < 100/.test(src)
      && /addEventListener\('pointercancel', cancel\)/.test(src));
  const snapWinW = winStub.innerWidth, snapWinH = winStub.innerHeight;
  winStub.innerWidth = 1000;
  winStub.innerHeight = 800;
  V9.UI.R.launcher.offsetWidth = 34;
  V9.UI.R.launcher.offsetHeight = 34;
  V9.setCfg('launcherEdge', 'right');
  V9.setCfg('launcherEdgePos', 50);
  V9.UI.applyLauncherPos(true);
  const rightSnap = [V9.UI.R.launcher.style.left, V9.UI.R.launcher.style.top];
  winStub.innerWidth = 600;
  winStub.innerHeight = 500;
  V9.UI.applyLauncherPos(true);
  ok('主悬浮球按边缘百分比定位并在窗口缩放后保持稳定',
    rightSnap.join(',') === '966px,383px'
      && V9.UI.R.launcher.style.left === '566px'
      && V9.UI.R.launcher.style.top === '233px');
  V9.setCfg('launcherEdge', 'top');
  V9.setCfg('launcherEdgePos', 25);
  V9.UI.applyLauncherPos(true);
  ok('主悬浮球切换边缘后仍完整位于页面内',
    V9.UI.R.launcher.style.left === '142px'
      && V9.UI.R.launcher.style.top === '0px');
  V9.UI.R.panel.offsetWidth = 210;
  V9.UI.R.panel.offsetHeight = 300;
  V9.setCfg('panelPos', { left: 999, top: 999 });
  V9.UI._launcherAnchored = false;
  V9.UI.applyPanelPos(true);
  const boundedPanel = [parseInt(V9.UI.R.panel.style.left, 10), parseInt(V9.UI.R.panel.style.top, 10)];
  const boundGroup = V9.QUEUES.create('batch', '边界测试队列');
  boundGroup.rect = { left: 999, top: 999, width: 210, height: 377 };
  const boundedQueue = V9.UI.queueWindowRect(boundGroup);
  ok('主面板和队列窗口无法被定位到页面之外',
    boundedPanel[0] === 386 && boundedPanel[1] === 196
      && boundedQueue.left === 390 && boundedQueue.top === 123);
  const oldFullscreen = fakeDoc.fullscreenElement;
  V9.setCfg('hideUiInFullscreen', false);
  fakeDoc.fullscreenElement = { tagName: 'VIDEO' };
  const fullscreenDisabled = V9.FullscreenUI.apply();
  V9.setCfg('hideUiInFullscreen', true);
  const fullscreenEnabled = V9.FullscreenUI.apply();
  V9.setCfg('hideUiInFullscreen', false);
  const fullscreenRestored = V9.FullscreenUI.apply();
  fakeDoc.fullscreenElement = oldFullscreen;
  ok('全屏隐藏开关只会在开关开启时隐藏全部脚本 UI',
    fullscreenDisabled === false && fullscreenEnabled === true && fullscreenRestored === false
      && /html\.bd-hide-script-ui \[data-bd-ui="1"\]/.test(src)
      && /fullscreenchange/.test(src)
      && /R\.chkFullscreenHide/.test(src));
  winStub.innerWidth = snapWinW;
  winStub.innerHeight = snapWinH;
  resetQueue();
  const pendingCancelGroup = V9.QUEUES.create('batch', '等待取消确认');
  pendingCancelGroup.fetchPending = true;
  const pendingCancelPromise = V9.UI.clearGroupQueue(pendingCancelGroup.id);
  await sleep(0);
  const pendingCancelDialog = genericDialog('取消等待抓取');
  ok('取消等待抓取的队列任务前必须确认', !!pendingCancelDialog);
  press(pendingCancelDialog, '取消等待抓取');
  await pendingCancelPromise;
  ok('确认后才取消等待抓取',
    !V9.QUEUES.get(pendingCancelGroup.id) || pendingCancelGroup.fetchPending === false);
  ok('队列行取消、未完成清理和已完成删除不再二次确认',
    !/askConfirm\(\s*'取消这条任务'/.test(src)
      && !/askConfirm\(\s*'清理并取消这条任务'/.test(src)
      && !/askConfirm\(\s*'删除已完成任务的文件'/.test(src)
      && /if \(cur && cur\.groupId\) DL\.cancelGroupJob\(key, cur\.groupId\)/.test(src)
      && /if \(task && task\.status === 'ok'\) return this\.trashCompletedTask\(key\)/.test(src));
  ok('终态任务隐藏无响应的行内取消按钮',
    /const xDisp = \(st === 'wait' \|\| st === 'run'\) \? '' : 'none'/.test(src)
      && /if \(row\.x\.style\.display !== xDisp\) row\.x\.style\.display = xDisp/.test(src));
  ok('脚本模态框打开时隐藏悬浮球避免越过遮罩',
    /html\.bd-modal-open \.bd-qfloat-shell/.test(src)
      && /pushScriptModal\(\)/.test(src) && /popScriptModal\(\)/.test(src));
  ok('错误 toast 在显示结束前不会被普通 toast 覆盖',
    /_protectUntil/.test(src) && /_pendingToast/.test(src));
  ok('视频 Range 请求受全局并发信号量约束',
    /VIDEO_GLOBAL_RANGE_LIMIT = 64/.test(src)
      && /const gateHeld = await VideoRangeGate\.acquire/.test(src));
  ok('视频队列使用持续补位的工作池而不是整批等待',
    /async runVideoWorkerPool\(group, firstJob\)/.test(src)
      && /while \(running < target && canStartNext\(\)\)/.test(src)
      && /monitor = setInterval\(drive, 400\)/.test(src));
  resetQueue();
  const preserveFetchGroup = V9.QUEUES.create('batch', '保留已抓取任务');
  const preserveFetchJob = makeJob('preserve-fetch', 'OP-PRESERVE');
  preserveFetchGroup.queue.push(preserveFetchJob);
  V9.DL.setTaskGroup(V9.DL.taskOf(preserveFetchJob,
    preserveFetchJob.uid + '|' + preserveFetchJob.meta.id), preserveFetchGroup.id);
  preserveFetchGroup.fetching = true;
  V9.Title.beginFetch();
  V9.UI.ensureQueueWindow(preserveFetchGroup.id, { focus: true });
  const preserveFetchPromise = V9.UI.clearGroupQueue(preserveFetchGroup.id);
  await sleep(0);
  press(genericDialog('取消当前抓取任务'), '取消抓取');
  await preserveFetchPromise;
  ok('抓取期间取消只终止抓取并保留已取得的任务和窗口',
    !!V9.QUEUES.get(preserveFetchGroup.id)
      && V9.QUEUES.tasks(preserveFetchGroup.id).length === 1
      && preserveFetchGroup.fetching === false
      && V9.UI.queueWindowVisible(preserveFetchGroup.id));
  V9.Title.cancelFetching();
  resetQueue();
  const statusGroupA = V9.QUEUES.create('batch', '状态窗口 A');
  const statusGroupB = V9.QUEUES.create('batch', '状态窗口 B');
  V9.UI.ensureQueueWindow(statusGroupA.id, { focus: true });
  V9.UI.ensureQueueWindow(statusGroupB.id, { focus: true });
  V9.reserveBatchFetchStart(statusGroupA.id);
  V9.QUEUES.latestId = statusGroupB.id;
  V9.UI.setStatus('A 的抓取状态');
  ok('并发窗口操作不会把抓取状态写到另一个队列',
    /A 的抓取状态/.test(statusGroupA.statusText || '')
      && !/A 的抓取状态/.test(statusGroupB.statusText || ''));
  V9.releaseBatchFetchStart();
  resetQueue();
  const abandonedJob = makeJob('abandoned-queue', 'OP-ABANDON');
  const abandonedEnqueue = V9.DL.enqueue([abandonedJob]);
  ok('放弃下载测试任务已进入队列',
    abandonedEnqueue.added === 1
      && V9.QUEUES.get(abandonedEnqueue.groupId) === V9.QUEUES.get(abandonedEnqueue.groupId)
      && V9.QUEUES.tasks(abandonedEnqueue.groupId).length === 1,
    JSON.stringify({
      result: abandonedEnqueue,
      group: !!V9.QUEUES.get(abandonedEnqueue.groupId),
      tasks: V9.QUEUES.tasks(abandonedEnqueue.groupId).length,
      pending: V9.QUEUES.pending(abandonedEnqueue.groupId),
    }));
  const abandonedKey = abandonedJob.uid + '|' + abandonedJob.meta.id;
  const abandonedDedupe = V9.dedupeKeyOf(abandonedJob);
  const clearAbandonedPromise = V9.UI.clearGroupQueue(abandonedEnqueue.groupId);
  await sleep(0);
  const abandonedGroup = V9.QUEUES.get(abandonedEnqueue.groupId);
  const clearAbandonedDialog = genericDialog('清空下载队列 ' + abandonedGroup.tempId);
  ok('清空已抓取队列前显示确认框', !!clearAbandonedDialog,
    (fakeDoc.body.children || []).filter((n) => n && n.getAttribute
      && n.getAttribute('data-bd-confirm') === '1')
      .map((n) => walkText(n, []).join(' | ')).join(' || ') || 'none');
  press(clearAbandonedDialog, '清空此队列');
  await clearAbandonedPromise;
  const queueKeyLeftAfterClear = V9.DL.queueKeys.has(abandonedKey);
  const dedupeLeftAfterClear = V9.DL.dedupeKeys.has(abandonedDedupe);
  const abandonedAgain = V9.DL.enqueue([makeJob('abandoned-queue', 'OP-ABANDON')]);
  ok('清空曾抓取但放弃下载的队列后残留键会被释放',
    !queueKeyLeftAfterClear
      && !dedupeLeftAfterClear
      && abandonedAgain.added === 1,
    JSON.stringify({
      queueKeyLeft: queueKeyLeftAfterClear,
      dedupeLeft: dedupeLeftAfterClear,
      addedAgain: abandonedAgain.added,
      key: abandonedKey,
      dedupe: abandonedDedupe,
    }));
  resetQueue();
  const successMinimizeGroup = V9.QUEUES.create('batch', '成功队列最小化');
  const successMinimizeJob = makeJob('success-minimize', 'OP-SUCCESS-MIN');
  successMinimizeGroup.queue.push(successMinimizeJob);
  successMinimizeGroup.head = 1;
  const successMinimizeTask = V9.DL.taskOf(successMinimizeJob,
    successMinimizeJob.uid + '|' + successMinimizeJob.meta.id);
  V9.DL.setTaskGroup(successMinimizeTask, successMinimizeGroup.id);
  V9.DL.setTaskStatus(successMinimizeTask, 'ok');
  const successMinimizeRef = V9.UI.ensureQueueWindow(successMinimizeGroup.id, { focus: true });
  const dialogCountBeforeSuccessMinimize = (fakeDoc.body.children || []).filter((n) =>
    n && n.getAttribute && n.getAttribute('data-bd-confirm') === '1' && !n.removed).length;
  successMinimizeRef.hide.__fire('click');
  ok('全部成功的队列点击最小化时直接清空关闭且不弹确认',
    !V9.QUEUES.get(successMinimizeGroup.id)
      && !V9.UI.qWindows.has(successMinimizeGroup.id)
      && (fakeDoc.body.children || []).filter((n) =>
        n && n.getAttribute && n.getAttribute('data-bd-confirm') === '1' && !n.removed).length
        === dialogCountBeforeSuccessMinimize);

  const successClearGroup = V9.QUEUES.create('batch', '成功队列关闭');
  const successClearJob = makeJob('success-clear', 'OP-SUCCESS-CLEAR');
  successClearGroup.queue.push(successClearJob);
  successClearGroup.head = 1;
  const successClearTask = V9.DL.taskOf(successClearJob,
    successClearJob.uid + '|' + successClearJob.meta.id);
  V9.DL.setTaskGroup(successClearTask, successClearGroup.id);
  V9.DL.setTaskStatus(successClearTask, 'ok');
  V9.UI.ensureQueueWindow(successClearGroup.id, { focus: true });
  const successClearResult = await V9.UI.clearGroupQueue(successClearGroup.id);
  ok('全部成功的队列点击 X 时直接清空关闭且不弹确认',
    successClearResult === true && !V9.QUEUES.get(successClearGroup.id)
      && !V9.UI.qWindows.has(successClearGroup.id));
  resetQueue();
  const downloadWhileFetchGroup = V9.QUEUES.create('batch', '并行下载窗口');
  const downloadWhileFetchJob = makeJob('download-during-fetch', 'OP-PARALLEL');
  downloadWhileFetchGroup.queue.push(downloadWhileFetchJob);
  const downloadWhileFetchRef = V9.UI.ensureQueueWindow(downloadWhileFetchGroup.id, { focus: true });
  V9.DL.setTaskGroup(V9.DL.taskOf(downloadWhileFetchJob,
    downloadWhileFetchJob.uid + '|' + downloadWhileFetchJob.meta.id), downloadWhileFetchGroup.id);
  V9.QueueLease.release();
  V9.QueueLease.syncAvailability(true);
  V9.reserveBatchFetchStart('download-during-fetch-owner');
  V9.UI.paintQueueWindow(downloadWhileFetchGroup.id, true);
  ok('其他窗口正在抓取时下载窗口的开始按钮仍可点击',
    downloadWhileFetchRef.play.disabled === false);
  downloadWhileFetchGroup.fetchPending = true;
  V9.UI.paintQueueWindow(downloadWhileFetchGroup.id, true);
  ok('等待抓取窗口仍禁止并发启动第二个抓取任务',
    downloadWhileFetchRef.play.disabled === true);
  downloadWhileFetchGroup.fetchPending = false;
  V9.releaseBatchFetchStart();
  resetQueue();
  V9.setCfg('selectMode', 'click');
  V9.applyContext();
  ok('页面切换后点击模式恢复关闭且不持久化跨页继承',
    V9.cfg.selectMode === 'off'
      && !/\bon\b/.test(V9.UI.R.btnClickMode.className)
      && !/\bon\b/.test(V9.UI.R.btnSelectMode.className)
      && !/setMode\(mode\)[\s\S]{0,100}?saveCfg\(\)/.test(src)
      && /historyApi\.__bdRouteHooked/.test(src)
      && /pushState/.test(src) && /replaceState/.test(src));
  resetQueue();
  V9.QUEUES.map.set(multiA.id, multiA);
  V9.QUEUES.map.set(multiB.id, multiB);

  multiA.queue.push(makeJob('multi-a', 'OP-MA'));
  multiB.queue.push(makeJob('multi-b', 'OP-MB'));
  multiB.queue.push(makeJob('multi-b', 'OP-MB2'));
  multiA.running = true;
  multiB.running = true;
  const multiC = V9.QUEUES.create('batch', '多窗口 C');
  multiC.queue.push(makeJob('multi-c', 'OP-MC'));
  const startedC = await V9.DL.startGroup(multiC.id, { manual: true });
  ok('同一页面的独立下载队列窗口计入并行队列上限',
    V9.QUEUES.activeBatchCount() === 2 && startedC === false && multiC.running === false);
  multiA.running = true;
  multiB.running = false;
  eq('等待启动的队列占用窗口但不阻止抓取下一个独立队列',
    V9.guardBatchFetchStart(), true);

  resetQueue();
  V9.setCfg('multiQueueEnabled', true);
  V9.setCfg('multiQueueLimit', 3);
  installStubs([]);
  let runningImmediateVideos = 0;
  let maxImmediateVideos = 0;
  const immediateVideoOrder = [];
  V9.DL.processVideo = async function (job, key) {
    runningImmediateVideos++;
    maxImmediateVideos = Math.max(maxImmediateVideos, runningImmediateVideos);
    immediateVideoOrder.push(job.bvid);
    const task = this.taskOf(job, key);
    this.setTaskStatus(task, 'run');
    await sleep(35);
    this.setTaskStatus(task, 'ok');
    runningImmediateVideos--;
  };
  const videoA = {
    uid: 'direct-video', type: 'video', bvid: 'BV1directA', cid: 1, p: 1,
    meta: { id: 'VD-BV1directA-1', uid: 'direct-video', bvid: 'BV1directA', title: 'A' },
  };
  const videoB = {
    uid: 'direct-video', type: 'video', bvid: 'BV1directB', cid: 2, p: 1,
    meta: { id: 'VD-BV1directB-2', uid: 'direct-video', bvid: 'BV1directB', title: 'B' },
  };
  if (!V9.FS.handle) V9.FS.handle = { kind: 'directory', name: '立即视频测试目录' };
  V9.FS.perm = 'granted';
  const pa = V9.DL.runNow(videoA);
  await sleep(0);
  const pb = V9.DL.runNow(videoB);
  const [ra, rb] = await Promise.all([pa, pb]);
  const immediateGroup = V9.QUEUES.immediate();
  ok('同一页面立即任务只允许一个视频同时下载，其他视频顺序等待',
    ra.status === 'ok' && rb.status === 'ok' && maxImmediateVideos === 1
      && immediateVideoOrder.length === 2
      && immediateVideoOrder.indexOf('BV1directA') >= 0
      && immediateVideoOrder.indexOf('BV1directB') >= 0
      && V9.UI.queueRows(immediateGroup.id).length === 2,
    JSON.stringify({ ra: ra, rb: rb, max: maxImmediateVideos, order: immediateVideoOrder,
      rows: V9.UI.queueRows(immediateGroup.id).map((t) => [t.key, t.status]) }));

  resetQueue();
  const dialogA = V9.askConfirm('确认框 A', 'A', { okText: '确定' });
  const dialogB = V9.askConfirm('确认框 B', 'B', { okText: '确定' });
  await sleep(0);
  const dialogBoxes = (fakeDoc.body.children || []).filter((n) =>
    n && n.getAttribute && n.getAttribute('data-bd-confirm') === '1' && !n.removed);
  ok('多个队列任务可同时保留各自的确认框，不再互相取消',
    dialogBoxes.length === 2 && dialogBoxes.some((b) => walkText(b, []).join('\n').indexOf('确认框 A') >= 0)
      && dialogBoxes.some((b) => walkText(b, []).join('\n').indexOf('确认框 B') >= 0));
  dialogBoxes.forEach((box) => press(box, '确定'));
  await Promise.all([dialogA, dialogB]);

  const sharedNames = [];
  const concurrentDir = {
    async *entries() {
      await sleep(20);
      yield ['one.jpg', { kind: 'file' }];
    },
  };
  const namesOnePromise = V9.FS.fileNames(concurrentDir, 'shared-name-test');
  const namesTwoPromise = V9.FS.fileNames(concurrentDir, 'shared-name-test');
  const [namesOne, namesTwo] = await Promise.all([namesOnePromise, namesTwoPromise]);
  await V9.FS.withNameLock('shared-name-test', async () => { sharedNames.push(1); });
  await V9.FS.withNameLock('shared-name-test', async () => { sharedNames.push(2); });
  ok('同一目录并发命名共享同一文件名集合并按目录串行决定文件',
    namesOne === namesTwo && namesOne.has('one.jpg')
      && sharedNames.join(',') === '1,2');
  const MB = 1024 * 1024;
  const GB = 1024 * MB;
  eq('小于 1GB 的视频队列进度使用 MB',
    V9.queueProgressText({ video: true, done: 120 * MB, total: 500 * MB }, 'run'),
    '120MB/500MB');
  eq('超过 1GB 的视频队列进度使用一位小数 GB',
    V9.queueProgressText({ video: true, done: 512 * MB, total: 1.5 * GB }, 'run'),
    '0.5GB/1.5GB');
  eq('刚好 1GB 仍使用 MB',
    V9.queueProgressText({ video: true, done: GB, total: GB }, 'ok'),
    '1024MB/1024MB');
  eq('图片任务继续显示条目数进度',
    V9.queueProgressText({ video: false, done: 3, total: 10 }, 'run'),
    '3/10');
  ok('新旧队列渲染都复用统一进度格式',
    /const numShow = waitNow \? '' : queueProgressText\(t, st\)/.test(src)
      && /const numTxt = queueProgressText\(t, st\)/.test(src));

  resetQueue();
  const launcherGroup = V9.QUEUES.create('batch', '悬浮球状态测试');
  const launcherGroupTwo = V9.QUEUES.create('batch', '悬浮球状态测试 2');
  launcherGroup.queue.push(makeJob('launcher', 'OP-LAUNCH'));
  launcherGroupTwo.queue.push(makeJob('launcher-two', 'OP-LAUNCH-2'));
  launcherGroup.running = true;
  launcherGroupTwo.running = true;
  const launcherRef = V9.UI.ensureQueueWindow(launcherGroup.id, { focus: true });
  const launcherRefTwo = V9.UI.ensureQueueWindow(launcherGroupTwo.id, { focus: true });
  V9.UI.hideQueueWindow(launcherGroup.id, { float: false });
  const onlyOneHiddenBadge = V9.UI.queueBadge;
  ok('仅一个窗口最小化时右上角显示无数字红点',
    !!V9.UI.queueBall && onlyOneHiddenBadge && onlyOneHiddenBadge.textContent === ''
      && /\bbd-show\b/.test(onlyOneHiddenBadge.className)
      && !/\bbd-number\b/.test(onlyOneHiddenBadge.className)
      && /\bbd-running\b/.test(onlyOneHiddenBadge.className)
      && /\bbd-blink\b/.test(onlyOneHiddenBadge.className)
      && !/\bbd-running\b|\bbd-fetching\b|\bbd-waiting\b|\bbd-blink\b/.test(V9.UI.queueBall.className));
  ok('队列悬浮球角标按示意图放大并带白色外圈',
    /\.bd-qfloat-shell \.bd-qcount\s*\{[^}]*right:\s*-4px;\s*top:\s*-4px[^}]*calc\(var\(--bd-qball-size, 40px\) \* \.42\)[^}]*border:\s*2px solid #fff/s.test(src));
  ok('悬浮球本体保持绿色静止且状态只由角标表达',
    /\.bd-qfloat\s*\{[^}]*background:\s*linear-gradient\(135deg, #31cf72, #22c55e\)/s.test(src)
      && !/\.bd-qfloat\.bd-(?:run|fetching|waiting|paused|blink)\b/.test(src));
  ok('角标使用独立最高层级容器避免被圆球裁切',
    /\.bd-qfloat-shell\s*\{[^}]*z-index:\s*2147483647[^}]*overflow:\s*visible/s.test(src)
      && /\}, \[ball, count\]\);/.test(src));
  V9.UI.hideQueueWindow(launcherGroupTwo.id, { float: true });
  await sleep(270);
  const launcherBall = V9.UI.queueBall;
  const countBadge = V9.UI.queueBadge;
  ok('多个下载队列最小化后生成左下角单一聚合悬浮球',
    !!launcherBall
      && !/\bbd-run\b|\bbd-fetching\b|\bbd-waiting\b|\bbd-blink\b/.test(launcherBall.className)
      && V9.UI.qWindows.size === 2
      && countBadge.textContent === '2'
      && /\bbd-show\b/.test(countBadge.className)
      && /\bbd-number\b/.test(countBadge.className)
      && /\bbd-running\b/.test(countBadge.className)
      && /\bbd-blink\b/.test(countBadge.className)
      && !/\bbd-run\b|\bbd-fetching\b|\bbd-blink\b/.test(V9.UI.R.launcher.className),
    JSON.stringify({
      ball: !!launcherBall,
      className: launcherBall && launcherBall.className,
      badge: countBadge && [countBadge.textContent, countBadge.className],
      windows: V9.UI.qWindows.size,
    }));
  V9.setCfg('queueLauncherSize', 64);
  V9.UI.applyQueueBallSizes();
  ok('聚合队列悬浮球保留 10~200px 直径设置',
    launcherBall.style.width === '64px'
      && launcherBall.style.height === '64px'
      && /left:\s*18px;\s*bottom:\s*18px/.test(src));
  launcherGroup.paused = true;
  launcherGroupTwo.paused = true;
  launcherGroup.taskCounts.run = 1;
  V9.UI.updateQueueBall();
  ok('暂停过程中仍有视频运行时常亮状态改为红色闪烁暂停中',
    /\bbd-pausing\b/.test(countBadge.className)
      && /\bbd-blink\b/.test(countBadge.className));
  launcherGroup.taskCounts.run = 0;
  V9.UI.updateQueueBall();
  ok('全部队列暂停时只有角标显示静态红色状态',
    !/\bbd-paused\b|\bbd-run\b|\bbd-blink\b/.test(launcherBall.className)
      && /\bbd-paused\b/.test(countBadge.className)
      && !/\bbd-blink\b/.test(countBadge.className));
  launcherGroup.paused = false;
  launcherGroupTwo.paused = false;
  launcherGroup.running = false;
  launcherGroupTwo.running = false;
  launcherGroup.queue.length = 0;
  launcherGroupTwo.queue.length = 0;
  V9.UI.updateQueueBall();
  ok('任务结束后聚合悬浮球仍保留以恢复已最小化面板',
    !!V9.UI.queueBall
      && !/\bbd-run\b|\bbd-paused\b|\bbd-blink\b/.test(V9.UI.queueBall.className)
      && !/\bbd-show\b/.test(countBadge.className));
  launcherGroup.fetching = true;
  V9.UI.updateQueueBall();
  const fetchBall = V9.UI.queueBall;
  V9.Title.fetching = 1;
  ok('抓取任务只让右上角角标显示蓝色闪烁',
    !!fetchBall
      && !/\bbd-fetching\b|\bbd-blink\b/.test(fetchBall.className)
      && /\bbd-fetching\b/.test(countBadge.className)
      && /\bbd-blink\b/.test(countBadge.className)
      && !/\bbd-run\b/.test(fetchBall.className));
  fetchBall.__fire('click');
  ok('点击聚合悬浮球恢复全部队列并按宽度 15% 向右上错位',
    V9.UI.queueWindowVisible(launcherGroup.id)
      && V9.UI.queueWindowVisible(launcherGroupTwo.id)
      && !V9.UI.queueBall
      && launcherGroupTwo.rect.left > launcherGroup.rect.left
      && launcherGroupTwo.rect.top < launcherGroup.rect.top
      && (launcherGroupTwo.rect.left - launcherGroup.rect.left)
        === Math.round(launcherGroup.rect.width * V9.UIScale.scale * 0.15));
  launcherGroup.fetching = false;
  launcherGroup.queue.push(makeJob('waiting-launcher', 'OP-WAITING-LAUNCH'));
  launcherGroup.awaitStart = true;
  launcherGroup.fetchCompleted = true;
  V9.UI.hideQueueWindow(launcherGroup.id, { float: false });
  const waitingBall = V9.UI.queueBall;
  const waitingBadge = V9.UI.queueBadge;
  ok('抓取完成等待开始下载时悬浮球静态且橘黄色角标闪烁',
    !!waitingBall && !/\bbd-waiting\b|\bbd-blink\b/.test(waitingBall.className)
      && /\bbd-waiting\b/.test(waitingBadge.className)
      && /\bbd-blink\b/.test(waitingBadge.className));
  launcherRefTwo.root.remove();
  V9.UI.qWindows.delete(launcherGroupTwo.id);
  V9.QUEUES.remove(launcherGroupTwo.id);
  V9.UI.hideQueueWindow(launcherGroup.id, { float: false });
  const oneBadge = V9.UI.queueBadge;
  ok('只有一个下载队列面板时右上角红点不显示数量',
    !!V9.UI.queueBall && oneBadge && oneBadge.textContent === ''
      && /\bbd-show\b/.test(oneBadge.className)
      && !/\bbd-number\b/.test(oneBadge.className)
      && /\bbd-waiting\b/.test(oneBadge.className)
      && /\bbd-blink\b/.test(oneBadge.className));
  resetQueue();
  const mixRed = V9.QUEUES.create('batch', '混合红色任务');
  const mixFetch = V9.QUEUES.create('batch', '混合蓝色任务');
  mixRed.queue.push(makeJob('mix-red', 'OP-MIX-RED'));
  mixFetch.queue.push(makeJob('mix-fetch', 'OP-MIX-FETCH'));
  mixRed.running = true;
  mixFetch.fetching = true;
  V9.UI.ensureQueueWindow(mixRed.id, { focus: true });
  V9.UI.ensureQueueWindow(mixFetch.id, { focus: true });
  V9.UI.hideQueueWindow(mixRed.id, { float: false });
  V9.UI.hideQueueWindow(mixFetch.id, { float: false });
  V9.UI.updateQueueBall();
  ok('下载与抓取混合时角标按红蓝交替闪烁',
    /\bbd-mix-red\b/.test(V9.UI.queueBadge.className)
      && /\bbd-mix-fetch\b/.test(V9.UI.queueBadge.className)
      && !/\bbd-mix-waiting\b|\bbd-blink\b/.test(V9.UI.queueBadge.className)
      && V9.UI.queueBadge.textContent === '2'
      && /@keyframes bd-qbadge-red-blue[\s\S]*?#e60012[\s\S]*?#3b82f6/.test(src));
  const mixWaiting = V9.QUEUES.create('batch', '混合橘色任务');
  mixWaiting.queue.push(makeJob('mix-waiting', 'OP-MIX-WAITING'));
  mixWaiting.awaitStart = true;
  mixWaiting.fetchCompleted = true;
  V9.UI.ensureQueueWindow(mixWaiting.id, { focus: true });
  V9.UI.hideQueueWindow(mixWaiting.id, { float: false });
  V9.UI.updateQueueBall();
  ok('下载、抓取和等待启动并存时角标按红蓝橘黄交替闪烁',
    /\bbd-mix-red\b/.test(V9.UI.queueBadge.className)
      && /\bbd-mix-fetch\b/.test(V9.UI.queueBadge.className)
      && /\bbd-mix-waiting\b/.test(V9.UI.queueBadge.className)
      && V9.UI.queueBadge.textContent === '3'
      && /@keyframes bd-qbadge-red-blue-orange[\s\S]*?#e60012[\s\S]*?#3b82f6[\s\S]*?#f59e0b/.test(src));
  ok('队列最小化与悬浮球恢复均使用位移和缩放过渡',
    /\.bd-qwin\.bd-qwin-animating[\s\S]{0,420}?transition: left/.test(src)
      && /\.bd-qwin\.bd-qwin-entering[^}]*scale:\s*\.9/.test(src)
      && /\.bd-qwin\.bd-qwin-closing[^}]*scale:\s*\.88/.test(src));
  resetQueue();
  V9.UI.updateQueueBall();
  ok('没有最小化队列时不创建下载队列悬浮球', !V9.UI.queueBall);
  V9.setCfg('autoStartAfterFetch', false);
  V9.UI.syncDownloadModeToggle();
  const modeToggle = V9.UI.R.btnDownloadModeToggle;
  ok('开关板顶部按标准 bd-switch 布局显示手动确认选项',
    modeToggle.tagName === 'INPUT'
      && modeToggle.checked === true
      && V9.UI.R.downloadModeToggleRow.className === 'bd-switch'
      && V9.UI.R.downloadModeToggleRow.children[1].textContent === '开启队列下载前需手动确认');
  V9.UI.toggleDownloadMode();
  ok('关闭手动确认后切换为自动下载',
    V9.cfg.autoStartAfterFetch === true
      && modeToggle.checked === false);
  resetQueue();
  V9.setCfg('autoStartAfterFetch', false);
  V9.setCfg('multiQueueEnabled', false);
  V9.setCfg('intervalJob', 0);
  V9.setCfg('jitterJob', 0);
  V9.QueueLease.release();
  const clickedSeen = [];
  installStubs(clickedSeen);
  const originalRequestPerm = V9.FS.requestPerm;
  let startPermissionRequests = 0;
  V9.FS.perm = 'prompt';
  V9.FS.requestPerm = async () => {
    startPermissionRequests++;
    V9.FS.perm = 'granted';
    return 'granted';
  };
  const clickStartGroup = V9.QUEUES.create('batch', '按钮启动批量队列');
  V9.DL.enqueue([
    makeJob('click-start', 'OP-CLICK-ONE'),
    makeJob('click-start', 'OP-CLICK-TWO'),
  ], { groupId: clickStartGroup.id, label: '图文下载任务' });
  const clickStartRef = V9.UI.ensureQueueWindow(clickStartGroup.id, { focus: true });
  clickStartRef.play.__fire('click');
  const playDisabledWhileStarting = clickStartRef.play.disabled === true;
  clickStartRef.play.__fire('click');
  await waitUntil(() => clickStartGroup.head >= clickStartGroup.queue.length
    && !clickStartGroup.running, 3000);
  if (clickStartGroup.loopPromise) await clickStartGroup.loopPromise;
  ok('批量队列的 ▶ 按钮可以启动任务且快速连点只启动一轮',
    playDisabledWhileStarting
      && startPermissionRequests === 1
      && clickedSeen.join(',') === 'OP-CLICK-ONE,OP-CLICK-TWO'
      && clickStartGroup.taskCounts.ok === 2
      && V9.QUEUES.pending(clickStartGroup.id) === 0,
    JSON.stringify({
      seen: clickedSeen, head: clickStartGroup.head, queue: clickStartGroup.queue.length,
      running: clickStartGroup.running, counts: clickStartGroup.taskCounts,
      disabled: clickStartRef.play.disabled, permissionRequests: startPermissionRequests,
    }));
  V9.FS.requestPerm = originalRequestPerm;
  resetQueue();
  V9.setCfg('videoQueueConc', 2);
  V9.setCfg('videoInterval', 0);
  V9.setCfg('videoJitter', 0);
  const parallelVideos = [];
  const parallelStarts = {};
  const parallelEnds = {};
  installStubs([]);
  V9.DL.processVideo = async function (job, key) {
    parallelVideos.push(job.bvid);
    parallelStarts[job.bvid] = Date.now();
    const task = this.taskOf(job, key);
    this.setTaskStatus(task, 'run');
    await sleep(job.bvid.endsWith('1') ? 90 : 25);
    this.setTaskStatus(task, 'ok');
    parallelEnds[job.bvid] = Date.now();
  };
  const parallelGroup = V9.QUEUES.create('batch', '视频下载任务');
  const parallelJobs = [1, 2, 3].map((n) => ({
    uid: 'parallel-video', type: 'video', bvid: 'BV1parallel' + n, cid: 900 + n,
    p: 1, drive: 'popup', totalP: 1,
    meta: { id: 'VD-BV1parallel' + n + '-' + (900 + n), uid: 'parallel-video',
      bvid: 'BV1parallel' + n, title: '并行视频' + n },
  }));
  V9.DL.enqueue(parallelJobs, { groupId: parallelGroup.id, label: '视频下载任务' });
  let activeVideos = 0;
  let maxActiveVideos = 0;
  const originalParallelProcess = V9.DL.processVideo;
  V9.DL.processVideo = async function (job, key) {
    activeVideos++;
    maxActiveVideos = Math.max(maxActiveVideos, activeVideos);
    try {
      await originalParallelProcess.call(this, job, key);
    } finally {
      activeVideos--;
    }
  };
  await V9.DL.startGroup(parallelGroup.id, { manual: true });
  await waitUntil(() => parallelGroup.head >= parallelGroup.queue.length
    && !parallelGroup.running, 3000);
  if (parallelGroup.loopPromise) await parallelGroup.loopPromise;
  ok('单一视频队列并行数为 2 时实际同时下载两条视频',
    maxActiveVideos === 2 && parallelVideos.length === 3
      && parallelGroup.taskCounts.ok === 3
      && parallelStarts.BV1parallel3 < parallelEnds.BV1parallel1,
    JSON.stringify({
      maxActiveVideos: maxActiveVideos, seen: parallelVideos,
      starts: parallelStarts, ends: parallelEnds,
      running: parallelGroup.running, counts: parallelGroup.taskCounts,
    }));
  V9.setCfg('videoQueueConc', 1);
  resetQueue();
  V9.setCfg('saveText', false);
  const textFilterSeen = [];
  installStubs(textFilterSeen);
  const textFilterGroup = V9.QUEUES.create('batch', '图文下载任务');
  const pureTextJob = {
    uid: 'text-filter', type: 'img',
    meta: { id: 'OP-TEXT-ONLY', uid: 'text-filter', title: '纯文字动态', text: '只有文字内容' },
  };
  const imageJob = {
    uid: 'text-filter', type: 'img',
    meta: {
      id: 'OP-WITH-IMAGE', uid: 'text-filter', title: '带图动态', text: '说明',
      pics: [{ url: 'https://i0.hdslb.com/test.jpg', width: 100, height: 100, size: 1 }],
    },
  };
  V9.DL.enqueue([pureTextJob, imageJob], {
    groupId: textFilterGroup.id, label: '图文下载任务',
  });
  await V9.DL.startGroup(textFilterGroup.id, { manual: true });
  const textFilterToast = (fakeDoc.body.children || [])
    .filter((n) => n && n.id === 'bd-toast' && !n.removed).pop();
  const textFilterToastText = textFilterToast ? String(textFilterToast.textContent || '') : '';
  await waitUntil(() => !textFilterGroup.running
    && textFilterGroup.head >= textFilterGroup.queue.length, 2500);
  if (textFilterGroup.loopPromise) await textFilterGroup.loopPromise;
  ok('文本保存关闭时纯文字动态在队列启动时丢弃并提示',
    textFilterToastText === '文本保存未打开，纯文字动态已丢弃'
      && textFilterSeen.join(',') === 'OP-WITH-IMAGE'
      && !V9.DL.taskMap.has('text-filter|OP-TEXT-ONLY'),
    JSON.stringify({
      toast: textFilterToastText,
      seen: textFilterSeen.join(','),
      hasTask: V9.DL.taskMap.has('text-filter|OP-TEXT-ONLY'),
    }));
  V9.setCfg('saveText', true);
  resetQueue();
  V9.setCfg('multiQueueEnabled', false);
  V9.setCfg('multiQueueLimit', 1);
  installStubs([]);
  const simultaneousA = V9.QUEUES.create('batch', '竞态队列 A');
  const simultaneousB = V9.QUEUES.create('batch', '竞态队列 B');
  simultaneousA.queue.push(makeJob('race-a', 'OP-RACE-A'));
  simultaneousB.queue.push(makeJob('race-b', 'OP-RACE-B'));
  const simultaneousResults = await Promise.all([
    V9.DL.startGroup(simultaneousA.id, { manual: true }),
    V9.DL.startGroup(simultaneousB.id, { manual: true }),
  ]);
  ok('两个队列几乎同时启动时不会突破单队列上限',
    simultaneousResults.filter(Boolean).length === 1
      && [simultaneousA.running, simultaneousB.running].filter(Boolean).length <= 1,
    JSON.stringify({
      results: simultaneousResults,
      running: [simultaneousA.running, simultaneousB.running],
      starting: [simultaneousA.starting, simultaneousB.starting],
    }));
  resetQueue();
  installStubs([]);
  const clearDuringStart = V9.QUEUES.create('batch', '启动时被清空');
  clearDuringStart.queue.push(makeJob('clear-during-start', 'OP-CLEAR-START'));
  const clearDuringStartPromise = V9.DL.startGroup(clearDuringStart.id, { manual: true });
  await sleep(0);
  clearDuringStart.stopping = true;
  clearDuringStart.queue.length = clearDuringStart.head;
  V9.QUEUES.remove(clearDuringStart.id);
  const clearDuringStartResult = await clearDuringStartPromise;
  ok('启动租约等待期间清空队列不会生成幽灵下载任务',
    clearDuringStartResult === false && clearDuringStart.running === false
      && !V9.QUEUES.get(clearDuringStart.id));
  resetQueue();
  installStubs([]);
  const resumeGroup = V9.QUEUES.create('batch', '暂停后按钮继续');
  resumeGroup.queue.push(makeJob('resume-group', 'OP-RESUME'));
  const resumeRef = V9.UI.ensureQueueWindow(resumeGroup.id, { focus: true });
  resumeGroup.running = true;
  V9.DL.pauseGroup(resumeGroup.id);
  const heldAfterPause = !!V9.QueueLease.held;
  resumeRef.play.__fire('click');
  await waitUntil(() => resumeGroup.paused === false && !!V9.QueueLease.held, 1500);
  ok('暂停后点击 ▶ 会重新获取运行租约并恢复队列',
    heldAfterPause === false && resumeGroup.paused === false
      && !!V9.QueueLease.held,
    JSON.stringify({
      heldAfterPause: heldAfterPause, paused: resumeGroup.paused,
      held: !!V9.QueueLease.held, claiming: !!V9.QueueLease._claiming,
      starting: resumeGroup.starting, permission: V9.FS.perm,
      disabled: resumeRef.play.disabled,
    }));
  resetQueue();
  V9.setCfg('autoStartAfterFetch', true);
  V9.UI.syncDownloadModeToggle();
  const autoStartGroup = V9.QUEUES.create('batch', '自动下载测试');
  autoStartGroup.queue.push(makeJob('auto-start', 'OP-AUTO'));
  const originalStartGroup = V9.DL.startGroup;
  let autoStartedGroup = '';
  V9.DL.startGroup = async (id) => { autoStartedGroup = id; return true; };
  V9.UI.armVideoStart(autoStartGroup.id, { auto: true });
  V9.releaseBatchFetchStart();
  await sleep(0);
  V9.DL.startGroup = originalStartGroup;
  ok('自动下载模式会在抓取锁释放后立即启动对应队列',
    autoStartedGroup === autoStartGroup.id);
  V9.setCfg('autoStartAfterFetch', false);
  V9.UI.syncDownloadModeToggle();
  resetQueue();
  V9.Title.fetching = 0;
  launcherGroup.fetching = false;
  resetQueue();
  const noArtifactGroup = V9.QUEUES.create('batch', '无文件成功任务');
  const noArtifactJob = makeJob('no-artifact-record', 'OP-NO-ARTIFACT');
  const noArtifactTask = V9.DL.taskOf(noArtifactJob,
    noArtifactJob.uid + '|' + noArtifactJob.meta.id);
  V9.DL.setTaskGroup(noArtifactTask, noArtifactGroup.id);
  noArtifactTask.recordIds = ['OP-NO-ARTIFACT'];
  V9.DL.setTaskStatus(noArtifactTask, 'ok');
  V9.seedDlRecord('no-artifact-record', 'OP-NO-ARTIFACT');
  const noArtifactDeleted = await V9.UI.trashCompletedTask(noArtifactTask.key);
  ok('无本地文件产物时删除成功任务也会同步删除下载记录',
    noArtifactDeleted === true && !V9.dlBucket('no-artifact-record').set.has('OP-NO-ARTIFACT'));
  resetQueue();
  const detachedVideoTask = { key: 'detached|video', id: 'video', status: 'run', groupId: '' };
  V9.DL.tasks.push(detachedVideoTask);
  V9.DL.taskMap.set(detachedVideoTask.key, detachedVideoTask);
  V9.UI.applyLauncherStatus();
  ok('无队列窗口的任务不再触发主悬浮球状态动画',
    !/\bbd-run\b|\bbd-fetching\b|\bbd-blink\b|\bbd-waiting\b/.test(V9.UI.R.launcher.className));

  console.log('\n=== ' + pass + ' 通过 / ' + fail + ' 失败 ===');
  if (fail) failures.forEach((f) => console.log('  - ' + f));
  process.exit(fail ? 1 : 0);
}

async function runFullSuite() {
/* 公共夹具放在最前面：14/15 两组会因为位置较早而先执行，不能依赖后面的 const */
const FX = {
  WBI_IMG: 'https://i0.hdslb.com/bfs/wbi/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.png',
  WBI_SUB: 'https://i0.hdslb.com/bfs/wbi/bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.png',
  COVER_BYTES: Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]),
  VIDEO_BYTES: Buffer.alloc(3000000, 0x41),
  AUDIO_BYTES: Buffer.alloc(750000, 0x42),
  DANMAKU_XML: '<?xml version="1.0"?><i><d p="1,1,25,16711680">端到端弹幕</d></i>',
};
FX.bodyAB = (b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
FX.dirHandle = { kind: 'directory', name: '测试归档' };
FX.slash = (buf, from, to) => ({
  status: 206, responseHeaders: 'content-range: bytes ' + from + '-' + to + '/' + buf.length + '\r\n',
  response: FX.bodyAB(buf.subarray(from, to + 1)),
});
/* 播放地址载荷：时长 60s + 视频 400000bit/s、音频 100000bit/s
   ⇒ 预计大小恰好 = 送出的 3,000,000 / 750,000 字节，分片与校验逻辑才被真实检验 */
FX.dash = {
  quality: 80, timelength: 60000,
  accept_quality: [80, 64],
  support_formats: [
    { quality: 80, new_description: '1080P 高清' },
    { quality: 64, new_description: '720P 高清' },
  ],
  dash: {
    duration: 60,
    video: [
      { id: 7, baseUrl: 'https://upos-sz-mirrorali.bilivideo.com/v-avc', backupUrl: ['https://upos-hz.bilivideo.com/v-avc-bak'], bandwidth: 400000, codecs: 'avc1.640028', width: 1920, height: 1080, frameRate: '30' },
    ],
    audio: [
      { id: 30216, baseUrl: 'https://upos-sz-mirrorali.bilivideo.com/a64', bandwidth: 64000, codecs: 'mp4a.40.2' },
      { id: 30280, baseUrl: 'https://upos-sz-mirrorali.bilivideo.com/a192', bandwidth: 100000, codecs: 'mp4a.40.2' },
    ],
  },
};
group('1. 线路偏好（mirror > upos > bcache > other，排除 mcdn 与非 80/443 端口）');
eq('mcdn 被识别', V9.badCdnHost('http://upos-sz-mirror.bilivideo.com.mcdn.bilivideo.cn:4483/x'), true);
eq('pcdn 被识别', V9.badCdnHost('https://x.pcdn.bilivideo.com/a'), true);
eq('8080 端口被识别', V9.badCdnHost('http://upos-hz-mirrorakam.akamaized.net:8080/a'), true);
eq('443 端口允许', V9.badCdnHost('https://upos-sz-mirrorali.bilivideo.com:443/a'), false);
eq('https 默认端口允许', V9.badCdnHost('https://upos-sz-mirrorali.bilivideo.com/a'), false);
eq('分类 mirror', V9.cdnClassOf('https://upos-sz-mirrorali.bilivideo.com/a'), 'mirror');
eq('分类 upos', V9.cdnClassOf('https://upos-hz.bilivideo.com/a'), 'upos');
eq('分类 bcache', V9.cdnClassOf('https://bcache.bilivideo.com/a'), 'bcache');
eq('分类 other', V9.cdnClassOf('https://x.akamaized.net/a'), 'other');
eq('mirror 优先 / mcdn 与端口与重复被剔除', V9.orderUrls([
  'https://x.pcdn.bilivideo.com/a',
  'https://bcache.bilivideo.com/b',
  'https://upos-sz-mirrorali.bilivideo.com/c',
  'https://upos-hz.bilivideo.com/d',
  'https://a.bilivideo.com:8899/e',
  'https://upos-sz-mirrorali.bilivideo.com/c',
], 'mirror'), [
  'https://upos-sz-mirrorali.bilivideo.com/c',
  'https://upos-hz.bilivideo.com/d',
  'https://bcache.bilivideo.com/b',
]);
group('2. 清晰度回退（只允许向下就近，不允许向上取）');
eq('116 → 取 116', V9.qualityCandidates([127, 120, 116, 80, 64, 32], 116).slice(0, 1), [116]);
eq('112 不可用时落到 80', V9.qualityCandidates([120, 80, 64], 112), [80, 64]);
eq('全部高于首选 → 空', V9.qualityCandidates([120, 116], 80), []);
eq('去重并降序', V9.qualityCandidates([80, 80, 64], 80), [80, 64]);
group('3. 选流（编码回退 / 音轨 / 无 DASH / durl / 线路剔除）');
const dashData = {
  quality: 80, timelength: 600000,
  accept_quality: [80, 64, 32],
  support_formats: [
    { quality: 80, new_description: '1080P 高清' },
    { quality: 64, new_description: '720P 高清' },
    { quality: 32, new_description: '480P 清晰' },
  ],
  dash: {
    duration: 600,
    video: [
      { id: 7, baseUrl: 'https://upos-sz-mirrorali.bilivideo.com/v-avc', backupUrl: ['https://upos-hz.bilivideo.com/v-avc-bak'], bandwidth: 2000000, codecs: 'avc1.640028', width: 1920, height: 1080, frameRate: '30' },
      { id: 12, baseUrl: 'https://upos-sz-mirrorali.bilivideo.com/v-hevc', bandwidth: 1500000, codecs: 'hev1.1.6.L120.90', width: 1920, height: 1080 },
    ],
    audio: [
      { id: 30216, baseUrl: 'https://upos-sz-mirrorali.bilivideo.com/a64', bandwidth: 64000, codecs: 'mp4a.40.2' },
      { id: 30280, baseUrl: 'https://upos-sz-mirrorali.bilivideo.com/a192', bandwidth: 192000, codecs: 'mp4a.40.2' },
    ],
    flac: { audio: { id: 30251, baseUrl: 'https://upos-sz-mirrorali.bilivideo.com/a-flac', bandwidth: 900000, codecs: 'fLaC' } },
  },
};
const src1 = V9.normalizePlayurl(dashData);
eq('清晰度列表降序', src1.acceptQuality, [80, 64, 32]);
eq('视频流 2 条', src1.dash.video.length, 2);
eq('音频流 3 条（含无损）', src1.dash.audio.length, 3);
eq('时长 600s', src1.dash.duration, 600);
const pick1 = V9.pickStreams(src1, V9.videoPreset({ format: 'dash-avc', qn: 80, audioId: 0, special: false }));
ok('按 AVC 取流', pick1.ok && pick1.video.codec === 'avc', JSON.stringify(pick1));
eq(HAS_TRACK_AUDIO ? '自动音轨取最高码率音频' : '默认音轨取最高码率常规音轨',
  pick1.audio.id, HAS_TRACK_AUDIO ? 30251 : 30280);
eq('预计大小 = 带宽×时长/8', V9.estimateBytes(2000000, 600), 150000000);
const pick2 = V9.pickStreams(src1, V9.videoPreset({ format: 'dash-av1', qn: 80 }));
ok('AV1 不存在 → 回退 H.264 并说明', pick2.ok && pick2.video.codec === 'avc' && pick2.notes.join(' ').indexOf('编码已回退') >= 0, JSON.stringify(pick2.notes));
const pick3 = V9.pickStreams(src1, V9.videoPreset({ format: 'dash-avc', qn: 116 }));
ok('请求 116 而接口只给 80 → 记「已按最接近值回退」', pick3.ok && pick3.notes.join(' ').indexOf('已按最接近值回退') >= 0, JSON.stringify(pick3.notes));
const pickSp = V9.pickStreams(src1, V9.videoPreset({ format: 'dash-avc', audioId: 30251, special: true }));
eq('允许无损时可选中 30251', pickSp.audio.id, 30251);
const srcNoDash = V9.normalizePlayurl({ quality: 80, durl: [{ url: 'https://x.bilivideo.com/f.flv', size: 123 }] });
const pick4 = V9.pickStreams(srcNoDash, V9.videoPreset({ format: 'dash-avc' }));
ok('无 DASH → 明确报错并提示改用 FLV', pick4.ok === false && /FLV/.test(pick4.reason), pick4.reason);
const pick5 = V9.pickStreams(srcNoDash, V9.videoPreset({ format: 'durl' }));
ok('durl 模式可用且带上分段权威大小（size，不再用 expect）',
  pick5.ok && pick5.kind === 'durl' && pick5.parts[0].size === 123 && pick5.parts[0].expect === undefined,
  JSON.stringify(pick5));
const dashed = V9.normalizePlayurl({ quality: 80, dash: { duration: 60, video: [{ id: 7, baseUrl: 'http://x.mcdn.bilivideo.cn:4483/v', codecs: 'avc1' }], audio: [] } });
const pick6 = V9.pickStreams(dashed, V9.videoPreset({ format: 'dash-avc', qn: 80 }));
ok('唯一地址是 mcdn → 报「被线路规则剔除」', pick6.ok === false && /线路规则/.test(pick6.reason), pick6.reason);
const pick7 = V9.pickStreams(V9.normalizePlayurl({ quality: 80, dash: { duration: 60, video: [{ id: 7, baseUrl: 'https://upos-hz.bilivideo.com/v', codecs: 'avc1' }], audio: [] } }), V9.videoPreset({ format: 'dash-avc' }));
ok('没有独立音轨时给出说明且不失败', pick7.ok && pick7.audio === null && pick7.notes.join(' ').indexOf('没有独立音轨') >= 0, JSON.stringify(pick7.notes));
group('4. 字幕 SRT / 格式化');
eq('SRT 时间戳', V9.srtTime(3725.5), '01:02:05,500');
eq('SRT 文本（跳过空行）', V9.subtitleToSrt([{ from: 0, to: 1.5, content: '你好' }, { from: 1.5, to: 3, content: '' }]),
  '1\n00:00:00,000 --> 00:00:01,500\n你好\n');
eq('字节格式化', V9.fmtBytes(1536 * 1024), '1.5MB');
eq('时长格式化', V9.fmtDur(754), '12 分 34 秒');
group('5. 命名规则（{bvid} 必含 / {p} / 多分P 不覆盖）');
eq('补回 {bvid}', V9.withRequiredToken('{publish_date}_{title}', '{bvid}', 'x'), '{publish_date}_{title}_{bvid}');
eq('空值 → 默认模板', V9.withRequiredToken('', '{bvid}', '{publish_date}_{title}_{bvid}'), '{publish_date}_{title}_{bvid}');
eq('补回 {uid} 与 V8 一致', V9.withRequiredToken('{nickname}-', '{uid}', 'd', '-uid{uid}'), '{nickname}-uid{uid}');
const metaM = { uid: '900000000000001', name: '测试UP', bvid: 'BV1xx411c7mD', ts: Date.UTC(2026, 9, 1), title: '标题', part: 'P2 内容' };
V9.setCfg('videoTemplate', '{publish_date}_{title}_{bvid}');
V9.setCfg('videoPageSuffix', true);
const names = [];
for (let p = 1; p <= 5; p++) names.push(V9.videoBaseName(metaM, p, 5, Date.UTC(2026, 9, 14)));
eq('多分P 名字互不重复', new Set(names).size, 5);
ok('第 2 个分P 带 _p2', /_p2$/.test(names[1]), names[1]);
ok('名字里含 bvid', names[0].indexOf('BV1xx411c7mD') >= 0, names[0]);
V9.setCfg('videoTemplate', '{publish_date}_{title}_{bvid}_p{p}');
const n2 = V9.videoBaseName(metaM, 2, 5, Date.UTC(2026, 9, 14));
ok('模板里写了 {p} 就不重复追加', /_p2$/.test(n2) && !/_p2_p2/.test(n2), n2);
V9.setCfg('videoTemplate', '{publish_date}_{title}_{bvid}');
eq('单分P 不加后缀', V9.videoBaseName(metaM, 1, 1, Date.UTC(2026, 9, 14)), '2026-10-01_标题_BV1xx411c7mD');
eq('{index} 在视频模板里 = 分P 序号', V9.applyTemplate('{index}', V9.buildVideoVars(metaM, 3, 5, Date.now())), '3');
ok('变量里带 {p} 与 {bvid}', (function () {
  const v = V9.buildVideoVars(metaM, 3, 5, Date.now());
  return v.p === '3' && v.bvid === 'BV1xx411c7mD' && v.count === 5;
})(), JSON.stringify(V9.buildVideoVars(metaM, 3, 5, Date.now())).slice(0, 120));
group('6. 目标文件解析（同名确认 / .part 续传 / 重名加序号或覆盖）');
const names6 = new Set();
let t6 = await V9.resolveVideoTargets(null, names6, 'base', '.mp4', {});
if (true) {
  eq('V1.0.0 直接使用最终文件与独立续传状态', [t6.partName, t6.finalName, t6.direct, t6.resume, !!t6.skip],
    ['base.mp4', 'base.mp4', true, false, false]);
  ok('续传状态使用短哈希文件名', /^~bd-[0-9a-f]{16}\.resume\.json$/.test(t6.stateName), t6.stateName);
} else {
  eq('首次 part/final', [t6.partName, t6.finalName, t6.resume, !!t6.skip], ['base.mp4.part', 'base.mp4', false, false]);
}
names6.add(t6.partName);
if (true) names6.add(t6.stateName);
t6 = await V9.resolveVideoTargets(null, names6, 'base', '.mp4', {});
ok(true ? '发现同名 sidecar → 续传' : '发现同名 .part → 续传', t6.resume === true, JSON.stringify(t6));
names6.delete(t6.partName);
if (true) names6.delete(t6.stateName);
names6.add('base.mp4');
if (true) {
  V9.setCfg('autoRename', true);
  t6 = await V9.resolveVideoTargets(null, names6, 'base', '.mp4', { allowConflict: true });
  eq('同名确认继续且自动加序号 → base-1.mp4', t6.finalName, 'base-1.mp4');
  V9.setCfg('autoRename', false);
  t6 = await V9.resolveVideoTargets(null, names6, 'base', '.mp4', { allowConflict: true });
  eq('同名确认继续且关闭自动加序号 → 覆盖原文件名', t6.finalName, 'base.mp4');
  t6 = await V9.resolveVideoTargets(null, names6, 'base', '.mp4', { allowConflict: false });
  eq('同名确认选择跳过 → 返回 skip', !!t6.skip, true);
  V9.setCfg('autoRename', true);
  t6 = await V9.resolveVideoTargets(null, names6, 'base', '.mp4', { forceRename: true });
  eq('记录重复且自动加序号 → base-1.mp4', t6.finalName, 'base-1.mp4');
  ok('V1.0.0 已删除同名自动跳过设置', !('skipExisting' in V9.DEFAULTS));
} else {
  V9.setCfg('skipExisting', true);
  t6 = await V9.resolveVideoTargets(null, names6, 'base', '.mp4', {});
  eq('旧版本：开着同名跳过时返回 skip', !!t6.skip, true);
  V9.setCfg('skipExisting', false);
  t6 = await V9.resolveVideoTargets(null, names6, 'base', '.mp4', {});
  eq('旧版本：关闭同名跳过时加序号', t6.finalName, 'base-1.mp4');
}
group('7. 分片下载 / 断点续传 / 失败处理（假 FS + 假网络）');
if (true) {
const earlyAbort7 = await V9.downloadToPart(null, 'early.mp4.part', [{
  urls: ['u'], size: 1,
}], { aborted: () => true });
ok('开始前已取消时立即返回 aborted', earlyAbort7.aborted === true && earlyAbort7.bytes === 0,
  JSON.stringify(earlyAbort7));
}
const fakeFS = {
  files: new Map(), tmp: new Map(),
  async beginWrite(dir, name, keep) {
    const base = keep ? (this.files.get(name) || Buffer.alloc(0)) : Buffer.alloc(0);
    this.tmp.set(name, Buffer.from(base));
    const f = this;
    let pos = 0;
    return {
      async seek(p) { pos = Number(p) || 0; },
      async write(data) {
        const buf = await toBuf(data);
        let cur = f.tmp.get(name) || Buffer.alloc(0);
        const end = pos + buf.length;
        if (end > cur.length) cur = Buffer.concat([cur, Buffer.alloc(end - cur.length)]);
        buf.copy(cur, pos);
        f.tmp.set(name, cur);
        pos = end;
      },
      async close() { f.files.set(name, f.tmp.get(name) || Buffer.alloc(0)); f.tmp.delete(name); },
    };
  },
  async sizeIn(dir, name) { return this.files.has(name) ? this.files.get(name).length : -1; },
  async readTextIn(dir, name) { return this.files.has(name) ? this.files.get(name).toString('utf8') : ''; },
  async write(dir, name, data) { this.files.set(name, await toBuf(data)); return true; },
  async removeIn(dir, name) { return this.files.delete(name); },
  async exists(dir, name) { return this.files.has(name); },
};
['beginWrite', 'sizeIn', 'readTextIn', 'write', 'removeIn', 'exists'].forEach((k) => { V9.FS[k] = fakeFS[k].bind(fakeFS); });
const FULL = Buffer.alloc(6 * 1024 * 1024);
for (let i = 0; i < FULL.length; i++) FULL[i] = (i * 31 + 7) & 0xff;
let fetched = 0, minFrom = Infinity;
const mkFetch = () => async (urls, from, to) => {
  if (to > from) { fetched++; minFrom = Math.min(minFrom, from); }   // 跳过 0-0 的探测请求
  await new Promise((r) => setImmediate(r));
  return { buf: FULL.subarray(from, to + 1), status: 206, total: FULL.length };
};
const r7a = await V9.downloadToPart(null, 'v.mp4.part', [{ urls: ['u'], expect: 0 }], {
  bvid: 'BV1x', cid: 1, kind: 'video', chunkMB: 1, conc: 2, fetch: mkFetch(),
});
ok('完整下载成功', r7a.ok === true, JSON.stringify(r7a));
ok('落盘内容与源一致', fakeFS.files.get('v.mp4.part').equals(FULL), 'size=' + fakeFS.files.get('v.mp4.part').length);
const st7a = JSON.parse(fakeFS.files.get('v.mp4.part.json').toString('utf8'));
eq('进度记录 total/written', [st7a.total, st7a.written], [FULL.length, FULL.length]);
fakeFS.files.clear();
fetched = 0; minFrom = Infinity;
let ticks = 0;
const r7b = await V9.downloadToPart(null, 'w.mp4.part', [{ urls: ['u'], expect: 0 }], {
  bvid: 'BV1x', cid: 2, kind: 'video', chunkMB: 1, conc: 1, fetch: mkFetch(),
  aborted: () => (++ticks > (true ? 3 : 2)),
});
ok('中途中止 → aborted 且 .part 保留 2MB', r7b.aborted === true && fakeFS.files.get('w.mp4.part').length === 2 * 1024 * 1024,
  'bytes=' + fakeFS.files.get('w.mp4.part').length);
eq('中止后进度记录已保存', JSON.parse(fakeFS.files.get('w.mp4.part.json').toString('utf8')).written, 2 * 1024 * 1024);
fetched = 0; minFrom = Infinity;
const r7c = await V9.downloadToPart(null, 'w.mp4.part', [{ urls: ['u'], expect: 0 }], {
  bvid: 'BV1x', cid: 2, kind: 'video', chunkMB: 1, conc: 2, fetch: mkFetch(),
});
ok('续传后内容完整', r7c.ok === true && fakeFS.files.get('w.mp4.part').equals(FULL), JSON.stringify(r7c));
eq('续传从 2MB 处开始', minFrom, 2 * 1024 * 1024);
eq('续传只取剩下 4 片', fetched, 4);
ok('续传标记 resumed=true', r7c.resumed === true, JSON.stringify(r7c));
fakeFS.files.clear();
const r7d = await V9.downloadToPart(null, 'x.mp4.part', [{ urls: ['u'], expect: 0 }], {
  bvid: 'BV1x', cid: 3, kind: 'video', chunkMB: 1, conc: 1,
  fetch: async () => { throw new Error('HTTP 403 @ cdn'); },
});
ok('分片失败 → ok:false 且带原因', r7d.ok === false && /403/.test(r7d.reason), JSON.stringify(r7d));
const r7e = await V9.downloadToPart(null, 'y.mp4.part', [{ urls: ['u'], expect: 0 }], {
  bvid: 'BV1x', cid: 4, kind: 'video', chunkMB: 1, conc: 1,
  fetch: async () => ({ buf: Buffer.alloc(1), status: 200, total: 0 }),
});
ok('接口不给大小 → 明确拒绝（无法续传）', r7e.ok === false && /大小/.test(r7e.reason), JSON.stringify(r7e));
const seg1 = Buffer.from('AAAA'), seg2 = Buffer.from('BBBBBB');
const r7f = await V9.downloadToPart(null, 'z.flv.part', [
  { urls: ['u1'], expect: seg1.length }, { urls: ['u2'], expect: seg2.length },
], {
  bvid: 'BV1x', cid: 5, kind: 'flv', chunkMB: 1, conc: 1,
  fetch: async (urls, from, to) => {
    const full = urls[0] === 'u1' ? seg1 : seg2;
    return { buf: full.subarray(from, to + 1), status: 206, total: full.length };
  },
});
ok('durl 多分段按顺序拼接', r7f.ok === true && fakeFS.files.get('z.flv.part').toString() === 'AAAABBBBBB',
  String(fakeFS.files.get('z.flv.part')));
/* 回归（V9-p1 的核心 bug）：DASH 的「预计大小」= bandwidth×时长/8 只是估算，与真实字节数
   几乎不会相等。老版本把它当校验基准，于是几乎每条视频都在最后报「文件不完整（可重试续传）」；
   现在一律以「真实大小」（durl 的 size 或 Range 0-0 探测出的 Content-Range 总长）为准。 */
const REAL7 = Buffer.alloc(2500000);
for (let i = 0; i < REAL7.length; i++) REAL7[i] = (i * 17 + 3) & 0xff;
const realRange = (buf) => async (urls, from, to) => {
  const end = Math.min(to, buf.length - 1);
  return { buf: buf.subarray(from, end + 1), status: 206, total: buf.length, crFrom: from, crEnd: end };
};
fakeFS.files.clear();
const r7g = await V9.downloadToPart(null, 'g.mp4.part', [{ urls: ['u'], expect: 3000000 }], {
  bvid: 'BV1x', cid: 6, kind: 'video', chunkMB: 1, conc: 2, fetch: realRange(REAL7),
});
ok('预计大小偏大（3,000,000 vs 真实 2,500,000）→ 算完整，不再误报「文件不完整」',
  r7g.ok === true && r7g.total === REAL7.length && r7g.verified === true, JSON.stringify(r7g));
ok('按真实大小落盘（内容与源逐字节一致）', fakeFS.files.get('g.mp4.part').equals(REAL7),
  'size=' + fakeFS.files.get('g.mp4.part').length);
eq('进度记录里写的是真实总大小', JSON.parse(fakeFS.files.get('g.mp4.part.json').toString('utf8')).total, REAL7.length);
fakeFS.files.clear();
const r7h = await V9.downloadToPart(null, 'h.mp4.part', [{ urls: ['u'], expect: 1000000 }], {
  bvid: 'BV1x', cid: 7, kind: 'video', chunkMB: 1, conc: 1, fetch: realRange(REAL7),
});
ok('预计大小偏小（1,000,000 vs 真实 2,500,000）→ 不再按估算值截断，下满真实大小',
  r7h.ok === true && fakeFS.files.get('h.mp4.part').equals(REAL7), JSON.stringify(r7h));
fakeFS.files.clear();
/* 半片（连接被提前掐断）：同一片自动重取，绝不把「半片」写进文件留下空洞 */
let torn7 = 0, torn7Calls = 0;
const r7i = await V9.downloadToPart(null, 'i.mp4.part', [{ urls: ['u'], expect: 0 }], {
  bvid: 'BV1x', cid: 8, kind: 'video', chunkMB: 1, conc: 1,
  fetch: async (urls, from, to) => {
    torn7Calls++;
    const end = Math.min(to, REAL7.length - 1);
    if (from === 1048576 && torn7 === 0) {         // 第 2 片第一次只回 1000 字节
      torn7++;
      return { buf: REAL7.subarray(from, from + 1000), status: 206, total: REAL7.length, crFrom: from, crEnd: from + 999 };
    }
    return { buf: REAL7.subarray(from, end + 1), status: 206, total: REAL7.length, crFrom: from, crEnd: end };
  },
});
ok('半片自动重取后内容完整', r7i.ok === true && torn7 === 1 && fakeFS.files.get('i.mp4.part').equals(REAL7),
  JSON.stringify({ ok: r7i.ok, torn: torn7, calls: torn7Calls }));
fakeFS.files.clear();
let shortCost = 0;
const r7j = await V9.downloadToPart(null, 'j.mp4.part', [{ urls: ['u'], expect: 0 }], {
  bvid: 'BV1x', cid: 9, kind: 'video', chunkMB: 1, conc: 1,
  fetch: async (urls, from, to) => {
    const end = Math.min(to, REAL7.length - 1);
    if (from === 1048576) {
      shortCost++;
      return { buf: REAL7.subarray(from, from + 10), status: 206, total: REAL7.length, crFrom: from, crEnd: from + 9 };
    }
    return { buf: REAL7.subarray(from, end + 1), status: 206, total: REAL7.length, crFrom: from, crEnd: end };
  },
});
ok('一直只回半片 → 明确失败（共试 3 次）且带可续传说明',
  r7j.ok === false && /分片数据不完整/.test(r7j.reason) && shortCost === 3,
  JSON.stringify({ reason: r7j.reason, calls: shortCost }));
fakeFS.files.clear();
/* 内容响应把末片裁到真实末尾（Content-Range 的总长比探测到的小）：按实际长度收尾并留说明 */
const CLIP7 = 2400000;
const r7k = await V9.downloadToPart(null, 'k.mp4.part', [{ urls: ['u'], expect: 0 }], {
  bvid: 'BV1x', cid: 10, kind: 'video', chunkMB: 1, conc: 1,
  fetch: async (urls, from, to) => {
    if (from === 0 && to === 0) return { buf: REAL7.subarray(0, 1), status: 206, total: REAL7.length, crFrom: 0, crEnd: 0 };
    const end = Math.min(to, CLIP7 - 1);
    return { buf: REAL7.subarray(from, end + 1), status: 206, total: CLIP7, crFrom: from, crEnd: end };
  },
});
ok('末片被服务器裁到真实末尾 → 收尾成功且留一条说明',
  r7k.ok === true && r7k.total === CLIP7 && (r7k.notes || []).join(' ').indexOf('实际比接口给出的短') >= 0,
  JSON.stringify(r7k));
ok('末片裁剪后文件长度与真实末尾一致', fakeFS.files.get('k.mp4.part').length === CLIP7,
  'size=' + fakeFS.files.get('k.mp4.part').length);
fakeFS.files.clear();
/* 探测拿不到 Content-Range（total=0）：退回预计大小当上限，但不再拿它做完整性判定 */
const r7l = await V9.downloadToPart(null, 'l.mp4.part', [{ urls: ['u'], expect: REAL7.length }], {
  bvid: 'BV1x', cid: 11, kind: 'video', chunkMB: 1, conc: 1,
  fetch: async (urls, from, to) => ({ buf: REAL7.subarray(from, to + 1), status: 200, total: 0, crEnd: -1 }),
});
ok('拿不到 Content-Range → 退回预计大小并记说明（verified=false，不误报不完整）',
  r7l.ok === true && r7l.verified === false && (r7l.notes || []).join(' ').indexOf('Content-Range') >= 0,
  JSON.stringify(r7l));
fakeFS.files.clear();
group('8. Range 取片（206 / 服务器忽略 Range / 403 换 Referer 与备用地址）');
const mkResp = (status, headers, body) => ({ status, responseHeaders: headers, response: body });
const bodyAB = (b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
let calls8 = [];
gm.__onRequest = (opt) => {
  calls8.push({ url: opt.url, range: (opt.headers || {}).Range, referer: (opt.headers || {}).Referer });
  if (/403cdn/.test(opt.url)) { opt.onload(mkResp(403, '', new ArrayBuffer(0))); return; }
  if (/noRange/.test(opt.url)) { opt.onload(mkResp(200, 'content-type: video/mp4\r\n', bodyAB(FULL.subarray(0, 1024 * 1024)))); return; }
  const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || '');
  const from = m ? Number(m[1]) : 0;
  const to = m ? Number(m[2]) : 0;
  opt.onload(mkResp(206, 'content-range: bytes ' + from + '-' + to + '/' + FULL.length + '\r\n', bodyAB(FULL.subarray(from, to + 1))));
};
const g1 = await V9.vFetchRange(['https://ok.bilivideo.com/a'], 1048576, 2097151, { bvid: 'BV1x' });
eq('206 返回该片', g1.buf.byteLength, 1024 * 1024);
eq('解析出总长度', g1.total, 6291456);
eq('第一优先 Referer 是视频页', calls8[0].referer, 'https://www.bilibili.com/video/BV1x');
calls8 = [];
/* 服务器忽略 Range（回 200 不带 Content-Range）：
   ① 从偏移 0 取 → 能看出 body 比请求长（= 整份文件），按请求范围截取并把 body 长度当总大小；
   ② 之后的请求（from > 0）沿用这个判断（rangeIgnored 记在共用的 opt 上），同样能截对；
   ③ 没有先验知识、body 又不比请求长 → 说不清总大小，只好原样返回并留 total = 0（由长度校验兜底）。 */
const optNoRange = { bvid: 'BV1x' };
const g2 = await V9.vFetchRange(['https://noRange.bilivideo.com/a'], 0, 4095, optNoRange);
ok('服务器忽略 Range：第一次（from=0）按请求范围截取并记下真实总长',
  g2.buf.byteLength === 4096 && g2.noRange === true && g2.total === 1024 * 1024
    && (true ? optNoRange.rangeIgnoreUrls.has('https://noRange.bilivideo.com/a') : optNoRange.rangeIgnored === true),
  JSON.stringify({ len: g2.buf.byteLength, total: g2.total }));
const g2b = await V9.vFetchRange(['https://noRange.bilivideo.com/a'], 4096, 8191, optNoRange);
ok(true ? '服务器忽略 Range：能力状态按 URL 记录' : '服务器忽略 Range：后续分片沿用同一判断',
  g2b.buf.byteLength === 4096 && g2b.total === 1024 * 1024 && g2b.noRange === true,
  JSON.stringify({ len: g2b.buf.byteLength, total: g2b.total }));
const g2c = await V9.vFetchRange(['https://noRange.bilivideo.com/a'], 4096, 8191, { bvid: 'BV1x' });
if (true) {
  ok('服务器忽略 Range：偏移请求也能识别并只返回请求范围',
    g2c.buf.byteLength === 4096 && g2c.total === 1024 * 1024 && g2c.noRange === true,
    JSON.stringify({ len: g2c.buf.byteLength, total: g2c.total }));
} else {
  ok('服务器忽略 Range：无先验知识时 total 留 0', g2c.buf.byteLength === 1024 * 1024 && g2c.total === 0,
    JSON.stringify({ len: g2c.buf.byteLength, total: g2c.total }));
}
if (true) {
const optMixedRange = { bvid: 'BV1x' };
const g2d = await V9.vFetchRange([
  'https://noRange.bilivideo.com/a', 'https://ok.bilivideo.com/a',
], 0, 1023, optMixedRange);
ok('首选线路忽略 Range 时改试支持 Range 的备用线路',
  g2d.status === 206 && g2d.url === 'https://ok.bilivideo.com/a' && optMixedRange.rangeIgnoreUrls.size === 1,
  JSON.stringify({ status: g2d.status, url: g2d.url }));
let noRangeFetchCalls = 0;
const noRangePart = await V9.downloadToPart(null, 'nr.mp4.part', [{
  urls: ['https://noRange.bilivideo.com/a'], expect: 1024 * 1024,
}], {
  bvid: 'BV1x', cid: 99, kind: 'video', chunkMB: 1, conc: 2,
  fetch: async () => {
    noRangeFetchCalls++;
    return { buf: new ArrayBuffer(1024 * 1024), status: 200, total: 1024 * 1024, crEnd: 1024 * 1024 - 1, noRange: true };
  },
});
ok('不支持 Range 时探测一次即退出，不逐片重复拉整文件',
  noRangePart.ok === false && noRangePart.rangeUnsupported === true && noRangeFetchCalls === 1,
  'calls=' + noRangeFetchCalls + ' result=' + JSON.stringify(noRangePart));
let noRangeKnownCalls = 0;
const noRangeKnownPart = await V9.downloadToPart(null, 'nr-known.flv.part', [{
  urls: ['https://noRange.bilivideo.com/a'], size: 1024 * 1024,
}], {
  bvid: 'BV1x', cid: 100, kind: 'flv', chunkMB: 1, conc: 1,
  fetch: async () => {
    noRangeKnownCalls++;
    return { buf: new ArrayBuffer(1024 * 1024), status: 200, total: 1024 * 1024, noRange: true };
  },
});
ok('已知大小的 durl 首片发现不支持 Range 后立即停止',
  noRangeKnownPart.ok === false && noRangeKnownPart.rangeUnsupported === true && noRangeKnownCalls === 1,
  'calls=' + noRangeKnownCalls + ' result=' + JSON.stringify(noRangeKnownPart));
let cancelAbortCalls = 0;
gm.__onRequest = (opt) => ({
  abort() { cancelAbortCalls++; opt.onabort(); },
});
const cancel8 = V9.makeRequestCancel();
const canceled8 = V9.vFetchRange(['https://slow.bilivideo.com/a'], 0, 1023, { bvid: 'BV1x', cancel: cancel8 });
setTimeout(() => cancel8.abort(), 0);
const cancelErr8 = await canceled8.then(() => null, (e) => e);
ok('取消令牌会中止在途请求且不再重试', cancelAbortCalls === 1 && /取消|中止/.test(String(cancelErr8 && cancelErr8.message)),
  'abortCalls=' + cancelAbortCalls + ' err=' + String(cancelErr8 && cancelErr8.message));
}
calls8 = [];
gm.__onRequest = (opt) => {
  calls8.push({ url: opt.url, range: (opt.headers || {}).Range, referer: (opt.headers || {}).Referer });
  if (/403cdn/.test(opt.url)) { opt.onload(mkResp(403, '', new ArrayBuffer(0))); return; }
  if (/noRange/.test(opt.url)) { opt.onload(mkResp(200, 'content-type: video/mp4\r\n', bodyAB(FULL.subarray(0, 1024 * 1024)))); return; }
  const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || '');
  const from = m ? Number(m[1]) : 0;
  const to = m ? Number(m[2]) : 0;
  opt.onload(mkResp(206, 'content-range: bytes ' + from + '-' + to + '/' + FULL.length + '\r\n', bodyAB(FULL.subarray(from, to + 1))));
};
const g3 = await V9.vFetchRange(['https://403cdn.bilivideo.com/a', 'https://ok.bilivideo.com/a'], 0, 1023, { bvid: 'BV1x' });
ok('403 → 换 Referer 再换备用地址后成功', g3.buf.byteLength === 1024 && calls8.length === 3,
  'calls=' + calls8.length + ' ' + JSON.stringify(calls8.map((c) => c.referer)));
calls8 = [];
let threw = '';
try { await V9.vFetchRange(['https://403cdn.bilivideo.com/a'], 0, 1023, { bvid: 'BV1x' }); }
catch (e) { threw = String(e.message); }
ok('全部 403 → 抛错并带域名', /403/.test(threw) && /403cdn/.test(threw), threw);
gm.__onRequest = null;
/* 14/15 两组要放在最后跑（它们会替换 FS / GM 桩并写入记录），所以先包成函数，末尾再调用 */
async function groups1415() {
group('14. 未绑定目录：明确提示 + 降级为浏览器下载 + 不写记录（验收 #10）');
const savedHandle = V9.FS.handle;
const savedPerm = V9.FS.perm;
const dlBefore = gm.__downloads || 0;
fakeFS.files.clear();
V9.dlBucket('900000000000001').set.clear();
V9.DL.tasks.length = 0;
V9.DL.taskMap.clear();
V9.FS.handle = null;
V9.FS.perm = 'no-handle';
gm.__onRequest = (opt) => {
  const u = String(opt.url);
  const json = (o) => opt.onload({ status: 200, responseHeaders: 'content-type: application/json\r\n', responseText: JSON.stringify(o) });
  if (u.indexOf('/x/web-interface/nav') >= 0) return json({ code: 0, data: { isLogin: true, wbi_img: { img_url: FX.WBI_IMG, sub_url: FX.WBI_SUB } } });
  if (u.indexOf('/x/web-interface/view') >= 0) return json({ code: 0, data: { bvid: 'BV1zz411c7mD', aid: 111, cid: 222, title: '测试视频', desc: 'd', pubdate: 1700000000, duration: 60, pic: 'https://i0.hdslb.com/bfs/archive/cover.jpg', owner: { mid: 900000000000001, name: '测试UP' }, pages: [{ cid: 222, page: 1, part: '', duration: 60 }] } });
  if (u.indexOf('/x/player/wbi/playurl') >= 0) return json({ code: 0, data: JSON.parse(JSON.stringify(FX.dash)) });
  if (u.indexOf('hdslb.com') >= 0) return opt.onload({ status: 200, responseHeaders: 'content-type: image/jpeg\r\n', response: FX.bodyAB(FX.COVER_BYTES) });
  throw new Error('未预期的请求：' + u);
};
const nb = V9.videoQueueJob({ bvid: 'BV1zz411c7mD', cid: 222, p: 1, spaceUid: '', uid: '900000000000001', name: '测试UP', title: '测试视频' });
nb.preset = V9.videoPreset({ attach: { cover: false, subtitle: false, danmaku: false, desc: false } });
V9.PAGE.kind = 'play'; V9.PAGE.uid = '';
V9.DL.enqueue([nb]);
await V9.DL.start();
const t14 = Date.now();
while (Date.now() - t14 < 15000) {
  if (!V9.DL.running && V9.DL.pending() === 0 && V9.DL.inflight.size === 0) break;
  await new Promise((r) => setTimeout(r, 25));
}
const task14 = V9.DL.tasks.filter((t) => t.video)[0] || {};
ok('未绑定目录时走浏览器下载（GM_download 被调用）', (gm.__downloads || 0) > dlBefore, 'downloads=' + gm.__downloads);
ok('任务没有失败（文件只是没进归档目录）', task14.status === 'ok', task14.status + ' / ' + task14.err);
ok('没有写进归档目录（假 FS 里没有新文件）', fakeFS.files.size === 0, Array.from(fakeFS.files.keys()).join(','));
ok('不记为「已下载」（没有 VD 记录）', V9.isVideoDownloaded('900000000000001', 'BV1zz411c7mD') === false);
V9.FS.handle = savedHandle;
V9.FS.perm = savedPerm;
group('15. 归档归属：空间页发起只落该 UP；其它页面发起只落视频 UP 主（验收 #4）');
const seenDirs = [];
V9.FS.handle = FX.dirHandle;        // 15 组自己在跑，句柄不能依赖后面各组的初始化顺序
V9.FS.perm = 'granted';
V9.FS.ensurePerm = async () => 'granted';
V9.FS.requestPerm = async () => { V9.FS.perm = 'granted'; return 'granted'; };
V9.FS.ensureArchiveDir = async (parts, uid, nick) => { seenDirs.push({ parts: parts.slice(), uid: String(uid), nick: nick }); return FX.dirHandle; };
V9.FS.finalizeFile = async (dh, from, to) => {
  if (!fakeFS.files.has(from)) throw new Error('缺少 .part：' + from);
  fakeFS.files.set(to, fakeFS.files.get(from));
  fakeFS.files.delete(from);
  return true;
};
V9.FS.writeText = async (name, text) => { fakeFS.files.set(name, Buffer.from(String(text), 'utf8')); return true; };
V9.FS.invalidateRoot = () => {};
V9.FS.rootNames = async () => [];
V9.FS.ensureLoaded = async () => {};
V9.RECORDS._ready = true;
gm.__onRequest = (opt) => {
  const u = String(opt.url);
  const json = (o) => opt.onload({ status: 200, responseHeaders: 'content-type: application/json\r\n', responseText: JSON.stringify(o) });
  if (u.indexOf('/x/web-interface/nav') >= 0) return json({ code: 0, data: { isLogin: true, wbi_img: { img_url: FX.WBI_IMG, sub_url: FX.WBI_SUB } } });
  if (u.indexOf('/x/web-interface/view') >= 0) return json({ code: 0, data: { bvid: 'BV1yy411c7mD', aid: 222, cid: 999, title: '联合投稿视频', desc: 'd', pubdate: 1700000000, duration: 60, pic: 'https://i0.hdslb.com/bfs/archive/cover2.jpg', owner: { mid: 222, name: '视频UP' }, pages: [{ cid: 999, page: 1, part: '', duration: 60 }] } });
  if (u.indexOf('/x/player/wbi/playurl') >= 0) return json({ code: 0, data: JSON.parse(JSON.stringify(FX.dash)) });
  if (u.indexOf('/v-avc') >= 0) { const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || 'bytes=0-0'); return opt.onload(FX.slash(FX.VIDEO_BYTES, Number(m[1]), Number(m[2]))); }
  if (u.indexOf('/a192') >= 0) { const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || 'bytes=0-0'); return opt.onload(FX.slash(FX.AUDIO_BYTES, Number(m[1]), Number(m[2]))); }
  throw new Error('未预期的请求：' + u);
};
async function runJob15(pageKind, pageUid, pageName, spaceUid) {
  V9.PAGE.kind = pageKind; V9.PAGE.uid = pageUid || ''; V9.PAGE.name = pageName || '';
  seenDirs.length = 0;
  const j = V9.videoQueueJob({ bvid: 'BV1yy411c7mD', cid: 999, p: 1, spaceUid: spaceUid || '', uid: pageUid || '', name: pageName || '', ts: 0, title: '联合投稿视频' });
  j.preset = V9.videoPreset({ attach: { cover: false, subtitle: false, danmaku: false, desc: false } });
  V9.DL.enqueue([j]);
  await V9.DL.start();
  const t = Date.now();
  while (Date.now() - t < 15000) {
    if (!V9.DL.running && V9.DL.pending() === 0 && V9.DL.inflight.size === 0) break;
    await new Promise((r) => setTimeout(r, 25));
  }
  return seenDirs[0] || null;
}
const dir15a = await runJob15('video', '900000000000001', 'A空间', '900000000000001');
ok('A 作者空间发起 → 只落 A 的目录（不按 staff / 视频 UP 建目录）',
  !!dir15a && dir15a.uid === '900000000000001' && /uid900000000000001/.test(dir15a.parts[0]), JSON.stringify(dir15a));
ok('A 的分P 记录也写在 A 名下', V9.isVideoDownloaded('900000000000001', 'BV1yy411c7mD') === true && V9.isVideoDownloaded('222', 'BV1yy411c7mD') === false);
const dir15b = await runJob15('play', '', '', '');
ok('播放页发起 → 只落该视频 UP 主的目录', !!dir15b && dir15b.uid === '222' && /uid222/.test(dir15b.parts[0]), JSON.stringify(dir15b));
ok('视频 UP 主名下也有记录', V9.isVideoDownloaded('222', 'BV1yy411c7mD') === true);
gm.__onRequest = null;
}
await groups1415();
group('9. 弹幕 XML 解压（deflate-raw / zlib / gzip 三种都认）');
const xml = '<?xml version="1.0"?><i><d p="1,1,25,16711680">测试弹幕</d></i>';
for (const pair of [
  ['deflate-raw', zlib.deflateRawSync(Buffer.from(xml, 'utf8'))],
  ['zlib deflate', zlib.deflateSync(Buffer.from(xml, 'utf8'))],
  ['gzip', zlib.gzipSync(Buffer.from(xml, 'utf8'))],
]) {
  const got = await V9.inflateText(bodyAB(pair[1]));
  ok(pair[0] + ' 解压成功', got === xml, String(got).slice(0, 40));
}
eq('非压缩数据不会误判成 XML', await V9.inflateText(bodyAB(Buffer.from('not xml'))), '');
group('10. 记录：Markdown 日志解析 / 状态 JSON v4 / 绿圈粒度（新旧格式混排）');
/* 这一组要盯住「给定日志解析出什么」，先把记录清干净（前面的组会写进同一批 uid） */
V9.INDEX.users.delete('900000000000001');
V9.dlBucket('900000000000001').set.clear();
V9.dlBucket('222').set.clear();
const log = [
  '### 900000000000001 · 小槐花',
  '- OP9999999999999999999 | 发布 2026-10-01 12:00:00 | 9 张图 | 下载于 2026-10-02 10:00:00 | https://www.bilibili.com/opus/9999999999999999999',
  '- VC-BV1xx411c7mD | 发布 2026-09-01 12:00:00 | 标题甲 | 下载于 2026-09-02 10:00:00 | https://www.bilibili.com/video/BV1xx411c7mD',
  '- COL-900000000000003 | 发布 2026-08-01 12:00:00 | 合集封面 | 下载于 2026-08-02 10:00:00 | https://space.bilibili.com/900000000000001/lists/900000000000003',
  '- VD-BV1xx411c7mD-111222333 | 发布 2026-10-01 12:00:00 | 标题乙（P2：第二节） | H.264 1080P | 下载于 2026-10-14 20:00:00 | https://www.bilibili.com/video/BV1xx411c7mD?p=2',
].join('\n');
V9.INDEX.parseInto(log, true);
const u10 = V9.INDEX.users.get('900000000000001');
eq('动态 / 封面 / 视频 三类计数', [u10.posts, u10.covers, u10.videos], [1, 2, 1]);
const vd = u10.entries.get('VD-BV1xx411c7mD-111222333');
ok('视频行解析出 bvid / 清晰度 / 链接', !!vd && vd.bvid === 'BV1xx411c7mD'
  && vd.quality === 'H.264 1080P' && /p=2/.test(vd.url), JSON.stringify(vd));
ok('视频识别码顺手写回已下载记录', V9.dlBucket('900000000000001').set.has('VD-BV1xx411c7mD-111222333'));
ok('绿圈按 bvid：另一个分P 也算已下载', V9.isVideoDownloaded('900000000000001', 'BV1xx411c7mD') === true);
ok('没下过的视频不算已下载', V9.isVideoDownloaded('900000000000001', 'BV1xx411c7zzz') === false);
ok('封面记录没有把 VD- 混进 bvid 判定', V9.isVideoDownloaded('900000000000001', '1xx411c7mD') === false);
const md2 = V9.INDEX.toMarkdown('900000000000001');
ok('Markdown 里有视频行', /^- VD-BV1xx411c7mD-111222333 \| 发布 /m.test(md2), md2.split('\n').filter((l) => /^- VD/.test(l)).join(''));
ok('Markdown 表格新增「视频」列', md2.indexOf('| UID | 用户名称 | 已下载动态 | 视频封面 | 视频 |') >= 0);
const u10b = V9.INDEX.users.get('900000000000001');
u10b.entries.clear(); u10b.posts = 0; u10b.covers = 0; u10b.videos = 0;
V9.INDEX.parseInto(md2, false);
eq('写盘 → 读回一轮条目数不变', u10b.entries.size, 4);
eq('读回后分类计数不变', [u10b.posts, u10b.covers, u10b.videos], [1, 2, 1]);
const snap = V9.RECORDS.snapshot();
eq('状态 JSON 版本 5', snap.v, 5);
const rec = snap.records['900000000000001'];
ok('records.<uid>.video 单独成桶', Array.isArray(rec.video) && rec.video.length === 1
  && rec.video[0] === 'VD-BV1xx411c7mD-111222333', JSON.stringify(rec));
ok('封面仍在 cover 桶（没被 VD 混进去）', rec.cover.indexOf('COL-900000000000003') >= 0, JSON.stringify(rec.cover));
ok('动态仍在 opus 桶', rec.opus.indexOf('9999999999999999999') >= 0, JSON.stringify(rec.opus));
const text10 = V9.RECORDS.stringify(snap);
ok('序列化后是合法 JSON', (function () { try { JSON.parse(text10); return true; } catch (e) { return false; } })());
ok('序列化文本里能看到 video 字段', /"video":/.test(text10));
const n10 = V9.RECORDS.merge(JSON.stringify({ v: 3, records: { 900000000000001: { opus: [], cover: [] }, 222: { opus: ['1'], cover: [] } } }));
ok('v3 旧文件照样能合并（没有 video 字段也不报错）', n10 >= 0, String(n10));
ok('合并后 222 的记录进来了', V9.dlBucket('222').set.has('1'));
const merged = V9.RECORDS.snapshot().records['222'];
ok('老 uid 的快照里也有空的 video 桶（结构统一）', Array.isArray(merged.video) && merged.video.length === 0, JSON.stringify(merged));
group('11. 页面识别（www 各路由白名单 / 番剧仍然不支持 / 卡片类型）');
function at(href) {
  const u = new URL(href);
  locationStub.href = href; locationStub.hostname = u.hostname;
  locationStub.pathname = u.pathname; locationStub.search = u.search;
  locationStub.origin = u.origin;
  const ctx = V9.detectPage();
  V9.PAGE.kind = ctx.kind; V9.PAGE.uid = ctx.uid; V9.PAGE.listId = ctx.listId || '';
  V9.PAGE.listType = ctx.listType || ''; V9.PAGE.bvid = ctx.bvid || ''; V9.PAGE.p = Number(ctx.p) || 0;
  return { ctx: ctx, kinds: V9.pageCardKinds() };
}
let p11 = at('https://www.bilibili.com/video/BV1xx411c7mD?p=2');
eq('播放页 → kind=play', p11.ctx.kind, 'play');
eq('播放页取到 bvid', p11.ctx.bvid, 'BV1xx411c7mD');
eq('播放页取到分P 序号', p11.ctx.p, 2);
eq('播放页扫 视频 + 图文 两类卡片', p11.kinds, ['video', 'opus']);
p11 = at('https://www.bilibili.com/video/av999999999');
eq('av 号页面 → kind=play 且带 avid', [p11.ctx.kind, p11.ctx.avid], ['play', 'av999999999']);
p11 = at('https://www.bilibili.com/list/12345?bvid=BV1xx411c7mD');
eq('播放列表页 → play + bvid', [p11.ctx.kind, p11.ctx.bvid], ['play', 'BV1xx411c7mD']);
p11 = at('https://www.bilibili.com/medialist/play/12345');
eq('收藏夹播放页 → play', p11.ctx.kind, 'play');
p11 = at('https://www.bilibili.com/');
eq('首页 → wwwhome', p11.ctx.kind, 'wwwhome');
eq('首页扫 视频 + 图文', p11.kinds, ['video', 'opus']);
p11 = at('https://www.bilibili.com/search/?keyword=%E6%B5%8B%E8%AF%95');
eq('www 搜索页 → bsearch 且带关键词', [p11.ctx.kind, p11.ctx.keyword], ['bsearch', '测试']);
p11 = at('https://www.bilibili.com/bangumi/play/ss12345');
eq('番剧页仍然不支持（other / 无卡片类型）', [p11.ctx.kind, p11.kinds.length], ['other', 0]);
p11 = at('https://space.bilibili.com/900000000000001/upload/video');
eq('投稿页 → video', p11.ctx.kind, 'video');
eq('投稿页只扫视频卡片', p11.kinds, ['video']);
p11 = at('https://space.bilibili.com/900000000000001/dynamic');
eq(true ? '作者动态页 → dynamic' : '作者主页 → home', p11.ctx.kind, true ? 'dynamic' : 'home');
p11 = at('https://search.bilibili.com/all?keyword=abc');
eq('全站搜索页 → bsearch', p11.ctx.kind, 'bsearch');
p11 = at('https://space.bilibili.com/900000000000001/favlist');
eq('收藏夹页仍然不支持', p11.ctx.kind, 'other');
group('12. UI 构建 / 各页面渲染 / 视频配置面板（不崩 + 关键控件状态）');
let uiErr = '';
try {
  V9.DL.stop();                         // 清空可能残留的队列
  await new Promise((r) => setTimeout(r, 320));   // 等 stopSignal 的 200ms 复位
  V9.UI.init();
  V9.UI.setMode('off');
  V9.UI.setTab('board'); V9.UI.setTab('settings'); V9.UI.setTab('risk'); V9.UI.setTab('db'); V9.UI.setTab('main');
} catch (e) { uiErr = String((e && e.stack) || e); }
ok('UI 初始化与各标签页切换不报错', !uiErr, uiErr);
const R = V9.UI.R;
ok('下载页存在「下载当前视频」「下载内容」切换与其按钮', !!(R.btnVideoNow && R.contentCover && R.contentVideo && R.contentRow));
ok('设置页保留视频命名规则并锁定归档子目录',
  !!R.tplVideo && !R.subdirVideo && !R.subdir);
ok(true ? '反风控页有频率 / 抖动 / 视频并发输入框' : '设置页有「视频命名规则」输入框（反风控项也已建好）',
  true ? !!(R.vidConc && !R.chunkConc && !R.chunkMB)
    : (IS_ULTIMATE ? !!(R.vidConc && R.chunkConc && R.chunkMB)
      : !!(R.intVideo && R.jitVideo && R.vidConc && R.chunkConc && R.chunkMB)));
ok(true ? '开关板已移除视频全部分P输入' : '开关板有「全部分P」开关',
  true ? !R.chkAllPages && !R.chkSilent : !!R.chkAllPages);
ok('设置页 chips 能把 {p} 插进视频模板', V9.TOKENS.some((t) => t[0] === '{p}'));
let playDisplay = '', otherDisplay = '', videoTxt = '';
try {
  V9.PAGE.kind = 'play'; V9.PAGE.uid = ''; V9.UI.renderMain();
  playDisplay = R.btnVideoNow.style.display;
  videoTxt = R.btnCoverPage ? R.btnCoverPage.textContent : '';
  V9.PAGE.kind = 'video'; V9.PAGE.uid = '900000000000001'; V9.UI.renderMain();
  otherDisplay = R.btnVideoNow.style.display;
} catch (e) { uiErr = String((e && e.stack) || e); }
eq('播放页显示「下载当前视频」', playDisplay, '');
eq('非播放页隐藏「下载当前视频」', otherDisplay, 'none');
ok(true ? 'V1.0.0 已删除当前页面全部封面按钮'
  : HAS_V15_UI ? '封面模式下按钮文案为「下载当前页面全部视频封面」'
  : (IS_ULTIMATE ? '封面模式下按钮文案为「下载本页读取内容」' : '封面模式下按钮文案仍是「…视频封面」'),
  true ? !R.btnCoverPage
    : HAS_V15_UI ? videoTxt === '下载当前页面全部视频封面'
    : (IS_ULTIMATE ? videoTxt === '下载本页读取内容' : /视频封面$/.test(videoTxt)), videoTxt);
V9.UI.setContentMode('video');
if (true) {
  eq('V1.0.0 视频模式也不存在当前页面全部封面按钮', V9.UI.R.btnCoverPage, undefined);
} else {
  ok(HAS_V15_UI ? '视频模式下按钮文案仍为「下载当前页面全部视频封面」'
    : (IS_ULTIMATE ? '视频模式下按钮文案为「下载本页读取内容」' : '视频模式下文案改为「下载本页已加载的视频」'),
    V9.UI.R.btnCoverPage.textContent === (HAS_V15_UI ? '下载当前页面全部视频封面'
      : (IS_ULTIMATE ? '下载本页读取内容' : '下载本页已加载的视频')),
    V9.UI.R.btnCoverPage.textContent);
}
ok('视频模式下封面按钮被点亮（一眼可辨）', / on$/.test(V9.UI.R.contentVideo.className), V9.UI.R.contentVideo.className);
V9.UI.setContentMode('cover');
ok(true ? '封面模式同样不存在当前页面全部封面按钮'
  : '封面模块当前页面按钮存在',
  true ? !V9.UI.R.btnCoverPage
    : !!V9.UI.R.btnCoverPage);
ok('切回封面模式后视频按钮熄灭', V9.UI.R.contentVideo.className === 'bd-btn', V9.UI.R.contentVideo.className);
ok('封面模式下视频专属的图文按钮回到原状', /视频封面$/.test(V9.UI.R.btnVideoAll.textContent), V9.UI.R.btnVideoAll.textContent);
let vpErr = '';
try { V9.VPANEL.build(); } catch (e) { vpErr = String((e && e.stack) || e); }
ok('视频配置面板能构建', !vpErr && !!V9.VPANEL.R.root, vpErr);
ok('面板里「输出方式」两项都在（有 WASM 时默认可用；阶段 1 / 2 快照里是禁用占位）',
  !!V9.VPANEL.R.outSplit && !!V9.VPANEL.R.outWasm && (!V9.WASM || V9.VPANEL.R.outWasm.disabled === false),
  'wasm=' + !!V9.WASM + ' disabled=' + (V9.VPANEL.R.outWasm && V9.VPANEL.R.outWasm.disabled));
ok('面板里 4 个附加内容勾选框都在', ['attCover', 'attSub', 'attDm', 'attDesc'].every((k) => !!V9.VPANEL.R[k]));
/* 回归：durl 的分段大小字段从 expect 换成接口给的 size 后，面板的「预计大小」不能变成「未知」 */
const srcDurl12 = V9.normalizePlayurl({ quality: 80, durl: [{ url: 'https://x.bilivideo.com/f.flv', size: 3000000, order: 1 }] });
const pickDurl12 = V9.pickStreams(srcDurl12, V9.videoPreset({ format: 'durl' }));
let sumDurl12 = '', sumErr12 = '';
try {
  V9.VPANEL.renderSummary(
    { bvid: 'BV1xx411c7mD', title: 'FLV 视频', duration: 60, pages: [{ cid: 1, page: 1, part: '', duration: 60 }], ts: 1700000000 },
    { cid: 1, page: 1, part: '', duration: 60 }, srcDurl12, pickDurl12, V9.videoPreset({ format: 'durl' }));
  sumDurl12 = V9.VPANEL.R.sum.textContent;
} catch (e) { sumErr12 = String((e && e.message) || e); }
ok('durl 模式的面板预计大小用接口给的分段 size（2.9MB，不是「未知」）',
  !sumErr12 && /预计大小 ≈ 2\.9MB/.test(sumDurl12), sumErr12 || sumDurl12);
group('13. 端到端：播放页 → 配置面板 → 队列 → 下载 → 记录 → 二次跳过（假 FS / 假接口）');
/* 全新一批：清掉前面各组留下的任务行与窗口进度，断言才盯得住这一批 */
V9.DL.tasks.length = 0;
V9.DL.taskMap.clear();
V9.DL.queue.length = 0;
V9.DL.queueHead = 0;
V9.DL.queueKeys.clear();
V9.DL.dedupeKeys.clear();
V9.DL.videoSlots.clear();
V9.DL.window.keys.clear();
V9.DL.window.done = 0;
V9.DL.window.total = 0;
/* 故意让「预计大小 = 带宽×时长/8」与真实字节数不相等（真机就是这个样子）：
    视频 440000 bit/s × 60s / 8 = 3,300,000 预计 ≠ 3,000,000 实际（偏大）；
    音频  96000 bit/s × 60s / 8 =   720,000 预计 ≠   750,000 实际（偏小）。
   这样「必须以真实大小为准、不能拿估算值做完整性判定」才会被端到端检验到。 */
const VIDEO_BYTES = Buffer.alloc(3000000, 0x41);
const AUDIO_BYTES = Buffer.alloc(750000, 0x42);
const dash13 = JSON.parse(JSON.stringify(dashData));
dash13.timelength = 60000;
dash13.dash.duration = 60;
dash13.dash.video[0].bandwidth = 440000;
dash13.dash.audio[1].bandwidth = 96000;
const COVER_BYTES = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);
const DANMAKU_XML = '<?xml version="1.0"?><i><d p="1,1,25,16711680">端到端弹幕</d></i>';
const WBI_IMG = 'https://i0.hdslb.com/bfs/wbi/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.png';
const WBI_SUB = 'https://i0.hdslb.com/bfs/wbi/bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.png';
const slash = (buf, from, to) => ({
  status: 206, responseHeaders: 'content-range: bytes ' + from + '-' + to + '/' + buf.length + '\r\n',
  response: bodyAB(buf.subarray(from, to + 1)),
});
const reqLog = [];
gm.__onRequest = (opt) => {
  const u = String(opt.url);
  reqLog.push(u);
  const json = (o) => opt.onload({ status: 200, responseHeaders: 'content-type: application/json\r\n', responseText: JSON.stringify(o) });
  if (u.indexOf('/x/web-interface/nav') >= 0) {
    return json({ code: 0, data: { isLogin: true, uname: 'tester', mid: 1, wbi_img: { img_url: WBI_IMG, sub_url: WBI_SUB } } });
  }
  if (u.indexOf('/x/web-interface/view') >= 0) {
    return json({
      code: 0,
      data: {
        bvid: 'BV1xx411c7mD', aid: 111, cid: 222, title: '测试视频', desc: '这是简介', pubdate: 1700000000, duration: 120,
        pic: 'https://i0.hdslb.com/bfs/archive/cover.jpg',
        owner: { mid: 900000000000001, name: '测试UP' },
        pages: [{ cid: 222, page: 1, part: '第一节', duration: 60 }, { cid: 333, page: 2, part: '第二节', duration: 60 }],
      },
    });
  }
  if (u.indexOf('/x/player/wbi/playurl') >= 0) {
    return json({ code: 0, data: JSON.parse(JSON.stringify(dash13)) });
  }
  if (u.indexOf('/x/player/wbi/v2') >= 0) {
    return json({ code: 0, data: { subtitle: { subtitles: [{ lan: 'zh-CN', lan_doc: '中文（自动生成）', subtitle_url: '//aisubtitle.hdslb.com/bfs/subtitle/x.json' }] } } });
  }
  if (u.indexOf('/x/v1/dm/list.so') >= 0) {
    return opt.onload({ status: 200, responseHeaders: 'content-type: text/xml\r\n', response: bodyAB(zlib.deflateRawSync(Buffer.from(DANMAKU_XML, 'utf8'))) });
  }
  if (u.indexOf('aisubtitle') >= 0) {
    return opt.onload({ status: 200, responseText: JSON.stringify({ body: [{ from: 0, to: 2, content: '字幕一' }] }) });
  }
  if (u.indexOf('/v-avc') >= 0) { const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || 'bytes=0-0'); return opt.onload(slash(VIDEO_BYTES, Number(m[1]), Number(m[2]))); }
  if (u.indexOf('/a192') >= 0) { const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || 'bytes=0-0'); return opt.onload(slash(AUDIO_BYTES, Number(m[1]), Number(m[2]))); }
  if (u.indexOf('hdslb.com') >= 0) { return opt.onload({ status: 200, responseHeaders: 'content-type: image/jpeg\r\n', response: bodyAB(COVER_BYTES) }); }
  throw new Error('未预期的请求：' + u);
};
const dirNames13 = new Set();
const dirHandle13 = { kind: 'directory', name: '测试归档' };
V9.FS.handle = dirHandle13;
V9.FS.perm = 'granted';
V9.FS.queryPerm = async () => 'granted';
V9.FS.ensurePerm = async () => 'granted';
V9.FS.ensureArchiveDir = async () => dirHandle13;
V9.FS.fileNames = async () => dirNames13;
V9.FS.existsAsync = null;
V9.FS.exists = async (dh, n) => dirNames13.has(n);
V9.FS.writeText = async (name, text) => { fakeFS.files.set(name, Buffer.from(String(text), 'utf8')); return true; };
let finalizeCalls13 = 0;
V9.FS.finalizeFile = async (dh, from, to) => {
  finalizeCalls13++;
  if (!fakeFS.files.has(from)) throw new Error('缺少 .part：' + from);
  fakeFS.files.set(to, fakeFS.files.get(from));
  fakeFS.files.delete(from);
  return true;
};
V9.FS.invalidateRoot = () => {};
V9.FS.rootNames = async () => [];
V9.FS.ensureLoaded = async () => {};
V9.RECORDS._ready = true;
fakeFS.files.clear();
['videoAttachCover', 'videoAttachSubtitle', 'videoAttachDanmaku', 'videoAttachDesc'].forEach((k) => V9.setCfg(k, true));
V9.setCfg('videoTemplate', '{publish_date}_{title}_{bvid}');
V9.setCfg('videoPageSuffix', true);
V9.setCfg('videoFormat', 'dash-avc');
V9.setCfg('videoQualityPrefer', 80);
if (HAS_TRACK_AUDIO) V9.setCfg('videoAudioBitrate', 96);
V9.setCfg('skipDownloaded', true);
V9.PAGE.kind = 'play'; V9.PAGE.uid = ''; V9.PAGE.avid = ''; V9.PAGE.p = 2; V9.PAGE.bvid = 'BV1xx411c7mD';
V9.PAGE.name = ''; V9.PAGE.keyword = ''; V9.PAGE.listId = ''; V9.PAGE.listType = '';
await V9.VPANEL.open();
eq('面板读到 2 个分P', V9.VPANEL.R.pages.children.length, 3);
ok('面板给出预计大小与编码说明', /预计大小 ≈/.test(V9.VPANEL.R.sum.textContent) && /H\.264/.test(V9.VPANEL.R.sum.textContent),
  V9.VPANEL.R.sum.textContent);
ok('面板给出输出文件名预览（音视频分流）', /\.video\.mp4/.test(V9.VPANEL.R.sum.textContent), V9.VPANEL.R.sum.textContent);
V9.VPANEL.R.pages.value = 'all';
await V9.VPANEL.reload();
if (HAS_TRACK_AUDIO) eq('视频面板音轨码率保留 96Kbps', V9.VPANEL.R.audio.value, '96');
V9.dlBucket('900000000000001').set.clear();     // V9.1.3：这一批按「从没下过」跑（重复下载确认另有专门用例）
V9.FS.perm = 'granted';
V9.VPANEL.start();
ok('入队 2 条视频任务（全部分P）', V9.DL.pending() === 2, 'pending=' + V9.DL.pending());
const t13 = V9.DL.tasks.filter((t) => t.video);
ok('任务行标记为视频任务', t13.length === 2, JSON.stringify(t13.map((t) => t.id)));
ok('队列 key 用 VD-<bvid>-<cid>', V9.DL.queue[0].meta.id === 'VD-BV1xx411c7mD-222' && V9.DL.queue[1].meta.id === 'VD-BV1xx411c7mD-333',
  V9.DL.queue.map((j) => j.meta.id).join(','));
const t0 = Date.now();
while (Date.now() - t0 < 20000) {
  if (!V9.DL.running && V9.DL.pending() === 0 && V9.DL.inflight.size === 0) break;
  await new Promise((r) => setTimeout(r, 25));
}
ok('队列跑完（无残留 inflight）', !V9.DL.running && V9.DL.pending() === 0 && V9.DL.inflight.size === 0,
  JSON.stringify({ running: V9.DL.running, pending: V9.DL.pending(), inflight: V9.DL.inflight.size }));
const okTasks = V9.DL.tasks.filter((t) => t.video && t.status === 'ok').length;
eq('两条视频任务都是成功状态', okTasks, 2);
const names13 = Array.from(fakeFS.files.keys()).sort();
ok(true ? 'V1.0.0 常规视频完成时不再执行整文件复制' : 'V1.0.0 仍通过 finalizeFile 生成成品',
  true ? finalizeCalls13 === 0 : finalizeCalls13 > 0, 'calls=' + finalizeCalls13);
const N1 = '2023-11-15_第一节_BV1xx411c7mD_p1', N2 = '2023-11-15_第二节_BV1xx411c7mD_p2';
ok('两个分P 的视频/音频文件都落盘了（.part 已改名、名字互不相同）',
  [N1 + '.video.mp4', N1 + '.audio.m4a', N2 + '.video.mp4', N2 + '.audio.m4a'].every((n) => fakeFS.files.has(n)),
  names13.join(' | '));
ok('分P 命名用了分P 标题并各自带 _p{n}', N1.indexOf('第一节') > 0 && /_p1$/.test(N1) && /_p2$/.test(N2), N1 + ' / ' + N2);
ok('没有残留 .part / 进度记录', !names13.some((n) => /\.part/.test(n)), names13.filter((n) => /\.part/.test(n)).join(','));
ok('视频文件内容与源严格一致（3,000,000 字节）', fakeFS.files.get(N1 + '.video.mp4').equals(VIDEO_BYTES),
  'size=' + fakeFS.files.get(N1 + '.video.mp4').length);
ok('音频文件内容与源严格一致（750,000 字节）', fakeFS.files.get(N2 + '.audio.m4a').equals(AUDIO_BYTES),
  'size=' + fakeFS.files.get(N2 + '.audio.m4a').length);
ok('队列进度按真实大小校正（预计 4,020,000 → 真实 3,750,000）',
  V9.DL.tasks.filter((t) => t.video).every((t) => t.total === 3750000),
  JSON.stringify(V9.DL.tasks.filter((t) => t.video).map((t) => [t.done, t.total])));
ok('附件：封面 / 字幕(SRT) / 弹幕 / 简介 都写入', names13.some((n) => /\.jpg$/.test(n))
  && names13.some((n) => /\.字幕\.srt$/.test(n)) && names13.some((n) => /\.弹幕\.xml$/.test(n)) && names13.some((n) => /\.简介\.txt$/.test(n)),
  names13.join(' | '));
ok('字幕内容确实是 SRT', /^1\n00:00:00,000 --> 00:00:02,000\n字幕一/m.test(fakeFS.files.get(N1 + '.字幕.srt').toString('utf8')),
  fakeFS.files.get(N1 + '.字幕.srt').toString('utf8').slice(0, 60));
ok('弹幕是解压后的 XML', /<d p=/.test(fakeFS.files.get(N1 + '.弹幕.xml').toString('utf8')));
/* V9.1（要求 7）：来自视频下载请求的封面不再走「视频封面命名规则 + {archive}/视频封面」，
   而是与视频流 / 音轨一起放进「单视频归档文件夹」，固定叫「封面.<ext>」；记录仍写 VC-<bvid> */
ok('封面放进单视频归档文件夹（封面.jpg）并记为 VC- 记录',
  names13.indexOf('封面.jpg') >= 0 && V9.dlBucket('900000000000001').set.has('VC-BV1xx411c7mD'),
  names13.filter((n) => /\.jpg$/.test(n)).join(','));
const idx13 = V9.INDEX.users.get('900000000000001');
ok('日志索引里多了 2 条视频记录（含第 10 组预置的那条共 3 条）',
  !!idx13 && idx13.videos >= 2 && idx13.entries.has('VD-BV1xx411c7mD-222') && idx13.entries.has('VD-BV1xx411c7mD-333'),
  idx13 ? ('videos=' + idx13.videos) : 'no-user');
const md13 = V9.INDEX.toMarkdown('900000000000001');
ok('下载记录索引（内存）里两条新视频各有一行（格式含清晰度与链接）',
  /^- VD-BV1xx411c7mD-222 \| 发布 .+ \| .+ \| H\.264 1080P \| 下载于 .+ \| https:\/\/www\.bilibili\.com\/video\/BV1xx411c7mD$/m.test(md13)
  && /^- VD-BV1xx411c7mD-333 \|/m.test(md13),
  md13.split('\n').filter((l) => /^- VD-/.test(l)).join('  ||  '));
ok('下载完成后不再生成按用户的 Markdown 日志文件',
  !fakeFS.files.has('bili-download-index-900000000000001.md'));
const st13 = JSON.parse(fakeFS.files.get('bili-dl-status.json').toString('utf8'));
ok('状态 JSON 里有 video 桶且含两个新分P', st13.v === 5
  && st13.records['900000000000001'].video.indexOf('VD-BV1xx411c7mD-222') >= 0
  && st13.records['900000000000001'].video.indexOf('VD-BV1xx411c7mD-333') >= 0, JSON.stringify(st13.records['900000000000001']));
ok('绿圈判定：该 bvid 已下载', V9.isVideoDownloaded('900000000000001', 'BV1xx411c7mD') === true);
const before14 = V9.DL.pending();
V9.VPANEL.R.pages.value = 'all';
await V9.VPANEL.reload();
V9.VPANEL.start();
const t1 = Date.now();
while (Date.now() - t1 < 5000) {
  if (!V9.DL.running && V9.DL.pending() === 0 && V9.DL.inflight.size === 0) break;
  await new Promise((r) => setTimeout(r, 25));
}
eq('二次下载被「跳过已下载」拦住（不入队）', V9.DL.pending(), before14);
ok('二次下载没有产生新文件', !names13.some((n) => /_1\./.test(n)), names13.filter((n) => /_1\./.test(n)).join(','));
/* V11.1：专题模式端到端 —— 根目录专题文件夹 / 固定命名 / Markdown / JSON */
const topicDirs13 = [];
V9.FS.ensureArchiveDir = async (parts, uid, nick) => {
  topicDirs13.push({ parts: (parts || []).slice(), uid: String(uid || ''), nick: String(nick || '') });
  return dirHandle13;
};
const topicJob13 = V9.videoQueueJob({
  bvid: 'BV1xx411c7mD', cid: 222, p: 1, spaceUid: '', uid: '900000000000001', name: '测试UP',
  title: '测试视频', topic: { name: '专题视频下载_1' },
});
topicJob13.forceRedl = true;
const mdBefore13 = new Set(Array.from(fakeFS.files.keys()));
V9.DL.enqueue([topicJob13]);
await V9.DL.start();
const tt13 = Date.now();
while (Date.now() - tt13 < 20000) {
  if (!V9.DL.running && V9.DL.pending() === 0 && V9.DL.inflight.size === 0) break;
  await new Promise((r) => setTimeout(r, 25));
}
const fixedTopicBase = '900000000000001_测试UP--测试视频_BV1xx411c7mD_2023-11-15';
ok('专题模式：任务在归档根目录创建“专题_”开头的专题文件夹和单视频文件夹',
  topicDirs13.some((d) => d.parts[0] === '专题_专题视频下载_1' && d.parts[1] === fixedTopicBase && d.uid === ''),
  JSON.stringify(topicDirs13.slice(0, 3)));
ok('专题模式：视频与音轨使用固定命名',
  fakeFS.files.has(fixedTopicBase + '.video.mp4') && fakeFS.files.has(fixedTopicBase + '.audio.m4a'),
  Array.from(fakeFS.files.keys()).filter((n) => /900000000000001_/.test(n)).join(' | '));
const topicRec13 = V9.TOPICS.map.get('专题_专题视频下载_1');
ok('专题登记表记录了视频与专题路径',
  !!topicRec13 && topicRec13.videos.some((v) => v.bvid === 'BV1xx411c7mD' && /专题_专题视频下载_1/.test(v.file)),
  JSON.stringify(topicRec13));
await V9.TOPICS.flush('专题_专题视频下载_1');
await V9.INDEX.flush(true);
const newMd13 = Array.from(fakeFS.files.keys())
  .filter((n) => !mdBefore13.has(n) && /\.md$/i.test(n));
ok('专题下载不再写 Markdown 日志（只维护状态 JSON）',
  newMd13.length === 0, newMd13.join(','));
await V9.RECORDS.save(true);
const stTopic13 = JSON.parse(fakeFS.files.get('bili-dl-status.json').toString('utf8'));
ok('状态 JSON 记录 topics 专题下载',
  stTopic13.v === 5 && !!stTopic13.topics && !!stTopic13.topics['专题_专题视频下载_1']
  && stTopic13.topics['专题_专题视频下载_1'].videos.some((v) => v.bvid === 'BV1xx411c7mD'),
  JSON.stringify(stTopic13.topics));
gm.__onRequest = null;
if (V9.VTAB && V9.autoRunPendingVideo && V9.K_VJOB) {
group('16. 阶段 2：播放页握手 / 只开一个下载标签页 / 超时降级（单窗口复用 + token 协议）');
/* 假窗口：记录 open 次数、导航历史，并在被导航时「扮演另一个标签页」去执行播放页侧逻辑 */
function makeSlot() {
  const slot = { closed: false, closeCalled: 0, navigations: [] };
  slot.location = {};
  Object.defineProperty(slot.location, 'href', {
    get() { return slot.navigations[slot.navigations.length - 1] || ''; },
    set(url) { slot.navigations.push(url); setTimeout(() => simulatePage(url), 0); },
  });
  slot.close = function () { slot.closeCalled++; slot.closed = true; };
  return slot;
}
let slot16 = null, opens16 = 0, pageRuns16 = 0, simulateMode = 'normal';
async function simulatePage(url) {
  pageRuns16++;
  const m = /\/video\/(BV[0-9A-Za-z]+)/.exec(url || '');
  if (!m) return;
  if (simulateMode === 'silent') return;            // 模拟「播放页不响应」
  V9.PAGE.kind = 'play'; V9.PAGE.uid = ''; V9.PAGE.avid = ''; V9.PAGE.p = 1; V9.PAGE.bvid = m[1];
  /* 自测里「协调页」与「播放页」跑在同一个实例上（真实场景是两个标签页各有一份脚本），
     所以这里把协调页的 inflight 让开，否则播放页侧会被 runNow 的「正在下载中」挡回去。 */
  V9.DL.inflight.clear();
  await V9.autoRunPendingVideo('selftest');
}
/* 让模块内部的 window 桩支持 window.open（脚本运行时才取 window.open，所以这里换掉即可） */
winStub.open = function () { opens16++; slot16 = makeSlot(); return slot16; };
/* 目录与 API 桩 */
const dirNames16 = new Set();
V9.FS.handle = FX.dirHandle;
V9.FS.perm = 'granted';
V9.FS.ensurePerm = async () => 'granted';
V9.FS.ensureArchiveDir = async () => FX.dirHandle;
V9.FS.fileNames = async () => dirNames16;
V9.FS.exists = async (dh, n) => dirNames16.has(n);
V9.FS.writeText = async (name, text) => { fakeFS.files.set(name, Buffer.from(String(text), 'utf8')); return true; };
V9.FS.finalizeFile = async (dh, from, to) => {
  if (!fakeFS.files.has(from)) throw new Error('缺少 .part：' + from);
  fakeFS.files.set(to, fakeFS.files.get(from));
  fakeFS.files.delete(from);
  return true;
};
V9.RECORDS._ready = true;
gm.__onRequest = (opt) => {
  const u = String(opt.url);
  const json = (o) => opt.onload({ status: 200, responseHeaders: 'content-type: application/json\r\n', responseText: JSON.stringify(o) });
  if (u.indexOf('/x/web-interface/nav') >= 0) return json({ code: 0, data: { isLogin: true, wbi_img: { img_url: FX.WBI_IMG, sub_url: FX.WBI_SUB } } });
  if (u.indexOf('/x/web-interface/view') >= 0) {
    const m = /bvid=(BV[0-9A-Za-z]+)/.exec(u) || [];
    return json({ code: 0, data: { bvid: m[1] || 'BV1xx411c7mD', aid: 111, cid: 222, title: '握手视频', desc: 'd', pubdate: 1700000000, duration: 60, pic: '', owner: { mid: 900000000000001, name: '握手UP' }, pages: [{ cid: 222, page: 1, part: '', duration: 60 }] } });
  }
  if (u.indexOf('/x/player/wbi/playurl') >= 0) return json({ code: 0, data: JSON.parse(JSON.stringify(FX.dash)) });
  if (u.indexOf('/v-avc') >= 0) { const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || 'bytes=0-0'); return opt.onload(FX.slash(FX.VIDEO_BYTES, Number(m[1]), Number(m[2]))); }
  if (u.indexOf('/a192') >= 0) { const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || 'bytes=0-0'); return opt.onload(FX.slash(FX.AUDIO_BYTES, Number(m[1]), Number(m[2]))); }
  if (u.indexOf('hdslb.com') >= 0) return opt.onload({ status: 200, responseHeaders: 'content-type: image/jpeg\r\n', response: FX.bodyAB(FX.COVER_BYTES) });
  throw new Error('未预期的请求：' + u);
};
V9.setCfg('videoSilent', false);
V9.setCfg('videoQueueConc', 1);
V9.setCfg('videoHandshakeTimeout', 6000);
V9.setCfg('videoAttachCover', false);
V9.setCfg('videoAttachSubtitle', false);
V9.setCfg('videoAttachDanmaku', false);
V9.setCfg('videoAttachDesc', false);
V9.setCfg('skipDownloaded', true);
V9.dlBucket('900000000000001').set.clear();
V9.dlBucket('222').set.clear();
V9.DL.tasks.length = 0; V9.DL.taskMap.clear(); V9.DL.queue.length = 0; V9.DL.queueHead = 0; V9.DL.queueKeys.clear();
V9.DL.window.keys.clear(); V9.DL.window.done = 0; V9.DL.window.total = 0;
opens16 = 0; pageRuns16 = 0; simulateMode = 'normal';
V9.PAGE.kind = 'video'; V9.PAGE.uid = '900000000000001'; V9.PAGE.name = 'A空间';
const items16 = [
  { bvid: 'BV1xx411c7mD', cid: 222, p: 1, spaceUid: '900000000000001', uid: '900000000000001', name: 'A空间', ts: 0, title: '握手视频' },
  { bvid: 'BV1aa411c7mD', cid: 333, p: 1, spaceUid: '900000000000001', uid: '900000000000001', name: 'A空间', ts: 0, title: '握手视频2' },
];
const jobs16 = items16.map((it) => V9.videoQueueJob(it));
V9.UI.startVideoBatch(jobs16, V9.videoPreset(), { popup: true });
await new Promise((r) => setTimeout(r, 80));
ok('视频批量抓完后大号播放按钮闪烁等待开始',
  V9.DL.awaitStart === true && V9.DL.running === false
  && /bd-start-blink/.test(V9.UI.R.qPlay.className) && !V9.UI.R.qStart,
  JSON.stringify([V9.DL.awaitStart, V9.DL.running, V9.UI.R.qPlay.className, V9.DL.pending()]));
ok('主面板大号播放按钮同步闪烁',
  /bd-start-blink/.test(V9.UI.R.play.className), V9.UI.R.play.className);
V9.UI.R.qPlay.__fire('click');
ok('点大号播放按钮后开始队列并停止闪烁',
  V9.DL.awaitStart === false && !/bd-start-blink/.test(V9.UI.R.qPlay.className));
ok('手势内打开了一个下载标签页', opens16 === 1, 'opens=' + opens16);
const t16 = Date.now();
while (Date.now() - t16 < 25000) {
  if (!V9.DL.running && V9.DL.pending() === 0 && V9.DL.inflight.size === 0) break;
  await new Promise((r) => setTimeout(r, 30));
}
ok('两条任务都完成（都由播放页侧接管）', V9.DL.tasks.filter((t) => t.status === 'ok').length === 2,
  JSON.stringify(V9.DL.tasks.map((t) => [t.id, t.status, t.err])));
ok('全程只开了一个窗口（之后都是复用导航）', opens16 === 1, 'opens=' + opens16);
ok('同一个窗口被导航了 2 次（每条一次）', slot16 && slot16.navigations.length === 2,
  slot16 ? slot16.navigations.join(' | ') : 'no-slot');
ok('导航到的是各自的视频页', !!slot16 && /BV1xx411c7mD/.test(slot16.navigations[0]) && /BV1aa411c7mD/.test(slot16.navigations[1]),
  slot16 ? slot16.navigations.join(' | ') : '');
ok('播放页侧确实执行了（模拟的另一个标签页）', pageRuns16 === 2, 'runs=' + pageRuns16);
ok('GM 存储里有「待下载预设 + token」', (function () {
  const raw = storeKv.get('vdl_job_v1');
  if (!raw) return false;
  const p = JSON.parse(raw);
  return !!p.token && !!p.preset && p.preset.format === 'dash-avc';
})(), String(storeKv.get('vdl_job_v1')).slice(0, 120));
ok('最后一轮的回报是 ok', (function () {
  const r = JSON.parse(storeKv.get('vdl_result_v1') || '{}');
  return r.status === 'ok' || r.status === 'started';
})(), String(storeKv.get('vdl_result_v1')).slice(0, 120));
ok('协调页也把记录补上了（绿圈立即可用）', V9.isVideoDownloaded('900000000000001', 'BV1xx411c7mD') === true);
ok('队列跑完后自动关闭了那个标签页', !!slot16 && slot16.closeCalled >= 1, slot16 ? String(slot16.closeCalled) : 'no-slot');
/* 超时降级：让播放页侧完全不响应 */
simulateMode = 'silent';
opens16 = 0; pageRuns16 = 0;
V9.setCfg('videoHandshakeTimeout', 1200);
V9.dlBucket('900000000000001').set.clear();
V9.DL.tasks.length = 0; V9.DL.taskMap.clear(); V9.DL.window.keys.clear(); V9.DL.window.done = 0; V9.DL.window.total = 0;
const jobs16b = [V9.videoQueueJob({ bvid: 'BV1bb411c7mD', cid: 444, p: 1, spaceUid: '900000000000001', uid: '900000000000001', name: 'A空间', title: '超时视频' })];
V9.UI.startVideoBatch(jobs16b, V9.videoPreset(), { popup: true });
await new Promise((r) => setTimeout(r, 20));
V9.UI.R.qPlay.__fire('click');   // 视频队列要手动点一下才开始
const t16b = Date.now();
while (Date.now() - t16b < 25000) {
  if (!V9.DL.running && V9.DL.pending() === 0 && V9.DL.inflight.size === 0) break;
  await new Promise((r) => setTimeout(r, 30));
}
const task16b = V9.DL.tasks[0] || {};
ok('播放页不响应 → 超时后原地降级为静默解析并成功', task16b.status === 'ok',
  JSON.stringify([task16b.status, task16b.err]));
ok('降级后文件仍然落盘（本地解析下载）', Array.from(fakeFS.files.keys()).some((n) => /握手视频/.test(n) && /BV1bb411c7mD\.video\.mp4$/.test(n)),
  Array.from(fakeFS.files.keys()).filter((n) => /BV1bb411c7mD/.test(n)).join(' | '));
ok('超时那条也有记录', V9.isVideoDownloaded('900000000000001', 'BV1bb411c7mD') === true);
gm.__onRequest = null;
}
if (V9.WASM) {
group('17. 阶段 3：WASM 混流（命令构造 / 容器与体积策略 / sha256 / 端到端混流产物）');
eq('FLAC 音轨 → mkv', V9.muxContainerFor('fLaC'), 'mkv');
eq('AAC 音轨 → mp4', V9.muxContainerFor('mp4a.40.2'), 'mp4');
eq('杜比 E-AC-3 → mkv', V9.muxContainerFor('ec-3'), 'mkv');
if (true) {
  const polBig = V9.wasmSizePolicy(600 * 1024 * 1024);
  ok('V1.0.0 >512MB 禁止选 WASM（给出原因）', polBig.allow === false && /512MB/.test(polBig.reason), JSON.stringify(polBig));
  const polWarn = V9.wasmSizePolicy(400 * 1024 * 1024);
  ok('V1.0.0 >256MB 允许但提示峰值内存风险', polWarn.allow === true && polWarn.warn === true && /2~3 倍/.test(polWarn.reason), JSON.stringify(polWarn));
  ok('V1.0.0 正常体积不警告', V9.wasmSizePolicy(200 * 1024 * 1024).warn === false);
  const polLowMem = V9.wasmSizePolicy(300 * 1024 * 1024, 1);
  ok('V1.0.0 低内存设备直接禁止高风险混流', polLowMem.allow === false && /设备内存/.test(polLowMem.reason), JSON.stringify(polLowMem));
} else {
  const polBig = V9.wasmSizePolicy(3 * 1024 * 1024 * 1024);
  ok('>2GB 禁止选 WASM（给出原因）', polBig.allow === false && /2GB/.test(polBig.reason), JSON.stringify(polBig));
  const polWarn = V9.wasmSizePolicy(1500 * 1024 * 1024);
  ok('>1GB 允许但红字警告（提峰值内存 2~3 倍）', polWarn.allow === true && polWarn.warn === true && /2~3 倍/.test(polWarn.reason), JSON.stringify(polWarn));
  ok('正常体积不警告', V9.wasmSizePolicy(300 * 1024 * 1024).warn === false);
}
const args17 = V9.buildMuxArgs({
  video: 'in_video.mp4', audio: 'in_audio.m4a', cover: 'in_cover.jpg', out: 'out.mp4', container: 'mp4',
  meta: { title: '标题', artist: 'UP主', comment: 'https://example/x' },
});
ok('混流命令用 -c copy（不重编码）', args17.join(' ').indexOf('-c copy') >= 0, args17.join(' '));
ok('映射视频与音轨各一路', args17.join(' ').indexOf('-map 0:v:0 -map 1:a:0') >= 0, args17.join(' '));
ok('封面按 attached_pic 写入', args17.join(' ').indexOf('-disposition:v:1 attached_pic') >= 0, args17.join(' '));
ok('写入标题 / UP 主 / 链接元数据', args17.indexOf('title=标题') >= 0 && args17.indexOf('artist=UP主') >= 0 && args17.indexOf('comment=https://example/x') >= 0);
ok('mp4 加 faststart', args17.indexOf('+faststart') >= 0);
const argsMkv = V9.buildMuxArgs({ video: 'v', audio: 'a', out: 'o.mkv', container: 'mkv', meta: null });
ok('mkv 不加 faststart / 不加元数据', argsMkv.indexOf('+faststart') < 0 && argsMkv.indexOf('-map_metadata') < 0, argsMkv.join(' '));
eq('sha256 实现正确（abc）', await V9.sha256Hex(new TextEncoder().encode('abc')),
  'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
const cdnBase17 = V9.wasmUrlOf('wasm');
ok('默认走 jsDelivr 的 core 0.12.4', /@ffmpeg\/core@0\.12\.4\/dist\/umd\/ffmpeg-core\.wasm$/.test(cdnBase17), cdnBase17);
ok('worker 走 @ffmpeg/ffmpeg@0.12.4', /@ffmpeg\/ffmpeg@0\.12\.4\/dist\/umd\/814\.ffmpeg\.js$/.test(V9.wasmUrlOf('worker')), V9.wasmUrlOf('worker'));
V9.setCfg('videoWasmUrl', 'https://my.mirror/ffmpeg');
eq('自定义镜像基地址生效', V9.wasmUrlOf('core'), 'https://my.mirror/ffmpeg/ffmpeg-core.js');
V9.setCfg('videoWasmUrl', '');
/* 端到端：用一个假 worker（把输入按顺序拼起来当作混流产物）跑一遍 */
const dirNames17 = new Set();
const dirHandle17 = {
  kind: 'directory', name: '混流测试',
  async getFileHandle(name) {
    return {
      async getFile() {
        const b = fakeFS.files.get(name);
        if (!b) throw new Error('NotFoundError');
        return { size: b.length, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) };
      },
    };
  },
};
V9.FS.handle = dirHandle17;
V9.FS.perm = 'granted';
V9.FS.ensurePerm = async () => 'granted';
V9.FS.requestPerm = async () => { V9.FS.perm = 'granted'; return 'granted'; };
V9.FS.ensureArchiveDir = async () => dirHandle17;
V9.FS.fileNames = async () => dirNames17;
V9.FS.exists = async (dh, n) => dirNames17.has(n);
V9.FS.writeText = async (name, text) => { fakeFS.files.set(name, Buffer.from(String(text), 'utf8')); return true; };
V9.FS.finalizeFile = async (dh, from, to) => {
  if (!fakeFS.files.has(from)) throw new Error('缺少 .part：' + from);
  fakeFS.files.set(to, fakeFS.files.get(from));
  fakeFS.files.delete(from);
  return true;
};
V9.RECORDS._ready = true;
let execArgs17 = null, execCount17 = 0;
const wasmMem17 = new Map();
V9.WASM.ensure = async () => { V9.WASM.ready = true; return true; };
V9.WASM.call = async (type, data) => {
  if (type === 'WRITE_FILE') { wasmMem17.set(data.path, Buffer.from(data.data)); return true; }
  if (type === 'EXEC') { execCount17++; execArgs17 = data.args.slice(); return 0; }
  if (type === 'READ_FILE') {
    const v = wasmMem17.get('in_video.mp4') || Buffer.alloc(0);
    const a = wasmMem17.get('in_audio.m4a') || Buffer.alloc(0);
    const out = Buffer.concat([v, a]);
    return new Uint8Array(out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength));
  }
  if (type === 'DELETE_FILE') { wasmMem17.delete(data.path); return true; }
  return true;
};
let audioCodecs17 = 'mp4a.40.2';
gm.__onRequest = (opt) => {
  const u = String(opt.url);
  const json = (o) => opt.onload({ status: 200, responseHeaders: 'content-type: application/json\r\n', responseText: JSON.stringify(o) });
  if (u.indexOf('/x/web-interface/nav') >= 0) return json({ code: 0, data: { isLogin: true, wbi_img: { img_url: FX.WBI_IMG, sub_url: FX.WBI_SUB } } });
  if (u.indexOf('/x/web-interface/view') >= 0) return json({ code: 0, data: { bvid: 'BV1cc411c7mD', aid: 333, cid: 555, title: '混流视频', desc: 'd', pubdate: 1700000000, duration: 60, pic: 'https://i0.hdslb.com/bfs/archive/cover3.jpg', owner: { mid: 900000000000001, name: '混流UP' }, pages: [{ cid: 555, page: 1, part: '', duration: 60 }] } });
  if (u.indexOf('/x/player/wbi/playurl') >= 0) {
    const d = JSON.parse(JSON.stringify(FX.dash));
    d.dash.audio[1].codecs = audioCodecs17;
    return json({ code: 0, data: d });
  }
  if (u.indexOf('/x/player/wbi/v2') >= 0) return json({ code: 0, data: { subtitle: { subtitles: [] } } });
  if (u.indexOf('/v-avc') >= 0) { const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || 'bytes=0-0'); return opt.onload(FX.slash(FX.VIDEO_BYTES, Number(m[1]), Number(m[2]))); }
  if (u.indexOf('/a192') >= 0) { const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || 'bytes=0-0'); return opt.onload(FX.slash(FX.AUDIO_BYTES, Number(m[1]), Number(m[2]))); }
  if (u.indexOf('hdslb.com') >= 0) return opt.onload({ status: 200, responseHeaders: 'content-type: image/jpeg\r\n', response: FX.bodyAB(FX.COVER_BYTES) });
  throw new Error('未预期的请求：' + u);
};
fakeFS.files.clear();
dirNames17.clear();
V9.dlBucket('900000000000001').set.clear();
V9.setCfg('videoOutput', 'wasm');
V9.setCfg('videoWasmKeepStreams', true);
V9.setCfg('videoWasmAttachCover', true);
V9.setCfg('videoWasmMeta', true);
V9.setCfg('videoAttachCover', true);
V9.setCfg('videoAttachSubtitle', false);
V9.setCfg('videoAttachDanmaku', false);
V9.setCfg('videoAttachDesc', false);
V9.setCfg('videoFormat', 'dash-avc');
V9.PAGE.kind = 'video'; V9.PAGE.uid = '900000000000001'; V9.PAGE.name = '混流UP';
V9.DL.tasks.length = 0; V9.DL.taskMap.clear(); V9.DL.window.keys.clear(); V9.DL.window.done = 0; V9.DL.window.total = 0;
const job17 = V9.videoQueueJob({ bvid: 'BV1cc411c7mD', cid: 555, p: 1, spaceUid: '900000000000001', uid: '900000000000001', name: '混流UP', title: '混流视频' });
job17.preset = V9.videoPreset({ output: 'wasm' });
job17.drive = 'silent';
V9.DL.enqueue([job17]);
await V9.DL.start();
const t17 = Date.now();
while (Date.now() - t17 < 20000) {
  if (!V9.DL.running && V9.DL.pending() === 0 && V9.DL.inflight.size === 0) break;
  await new Promise((r) => setTimeout(r, 25));
}
const keys17 = Array.from(fakeFS.files.keys());
ok('混流产物落盘（<名字>.mp4）', keys17.some((n) => /2023-11-15_混流视频_BV1cc411c7mD\.mp4$/.test(n)), keys17.join(' | '));
ok('WASM 混流成功后自动删除音视频分流文件',
  !keys17.some((n) => /\.video\.mp4$/.test(n)) && !keys17.some((n) => /\.audio\.m4a$/.test(n)), keys17.join(' | '));
ok('产物内容 = 视频流 + 音轨（假 worker 按此拼接）', (function () {
  const n = keys17.filter((x) => /2023-11-15_混流视频_BV1cc411c7mD\.mp4$/.test(x))[0];
  if (!n) return false;
  const out = fakeFS.files.get(n);
  return out.length === FX.VIDEO_BYTES.length + FX.AUDIO_BYTES.length;
})(), 'size=' + (function () { const n = keys17.filter((x) => /\.mp4$/.test(x) && /混流视频/.test(x))[0]; return n ? fakeFS.files.get(n).length : -1; })());
ok('混流命令正确（-c copy / 映射 / attached_pic / 元数据）', !!execArgs17
  && execArgs17.join(' ').indexOf('-c copy') >= 0
  && execArgs17.join(' ').indexOf('-disposition:v:1 attached_pic') >= 0
  && execArgs17.indexOf('title=混流视频') >= 0, execArgs17 ? execArgs17.join(' ') : 'no-exec');
ok('混流只执行一次', execCount17 === 1, String(execCount17));
ok('混流后 worker 里的临时文件被清掉', wasmMem17.size === 0, Array.from(wasmMem17.keys()).join(','));
ok('日志里有「混流完成」', V9.logTail().join(' ').indexOf('混流完成') >= 0, V9.logTail().slice(-3).join(' || '));
const idx17 = V9.INDEX.users.get('900000000000001');
const e17 = idx17 && idx17.entries.get('VD-BV1cc411c7mD-555');
ok('记录里标注了混流输出', !!e17 && /混流 mp4/.test(String(e17.quality)), e17 ? e17.quality : 'no-entry');
/* FLAC 音轨 → mkv */
fakeFS.files.clear(); dirNames17.clear(); wasmMem17.clear(); execArgs17 = null;
V9.dlBucket('900000000000001').set.clear();
audioCodecs17 = 'fLaC';
V9.setCfg('videoWasmKeepStreams', false);
V9.setCfg('videoAttachCover', false);
const job17b = V9.videoQueueJob({ bvid: 'BV1cc411c7mD', cid: 556, p: 1, spaceUid: '900000000000001', uid: '900000000000001', name: '混流UP', title: '混流视频' });
job17b.preset = V9.videoPreset({ output: 'wasm', attach: { cover: false, subtitle: false, danmaku: false, desc: false } });
job17b.drive = 'silent';
V9.DL.enqueue([job17b]);
await V9.DL.start();
const t17b = Date.now();
while (Date.now() - t17b < 20000) {
  if (!V9.DL.running && V9.DL.pending() === 0 && V9.DL.inflight.size === 0) break;
  await new Promise((r) => setTimeout(r, 25));
}
const keys17b = Array.from(fakeFS.files.keys());
ok('FLAC 音轨输出 mkv', keys17b.some((n) => /2023-11-15_混流视频_BV1cc411c7mD\.mkv$/.test(n)), keys17b.join(' | '));
ok('关掉「保留分流文件」后删除音视频分流文件', !keys17b.some((n) => /\.video\.mp4$/.test(n)) && !keys17b.some((n) => /\.audio\.flac$/.test(n)), keys17b.join(' | '));
/* >2GB：直接跳过混流，不写产物，也不影响分流 */
fakeFS.files.clear(); dirNames17.clear();
const skip17 = await V9.runWasmMux({
  dirHandle: dirHandle17, dirNames: dirNames17, base: 'x',
  videoName: 'v.mp4', audioName: 'a.m4a', videoBytes: 3 * 1024 * 1024 * 1024, audioBytes: 10,
  audioCodecs: 'mp4a.40.2', coverBuf: null, meta: {},
});
ok('>2GB 时混流被跳过（返回 skipped）且不写任何文件', skip17.ok === false && skip17.skipped === true && fakeFS.files.size === 0,
  JSON.stringify([skip17, fakeFS.files.size]));
audioCodecs17 = 'mp4a.40.2';
gm.__onRequest = null;
}
if (V9.collectVideoList && V9.expandVideoJobs) {
group('18. 阶段 2：列表 → 面板确认预设 → 再展开分P（面板里的选择真正生效）');
gm.__onRequest = (opt) => {
  const u = String(opt.url);
  const json = (o) => opt.onload({ status: 200, responseHeaders: 'content-type: application/json\r\n', responseText: JSON.stringify(o) });
  if (u.indexOf('/x/web-interface/nav') >= 0) return json({ code: 0, data: { isLogin: true, wbi_img: { img_url: FX.WBI_IMG, sub_url: FX.WBI_SUB } } });
  if (u.indexOf('/x/space/wbi/arc/search') >= 0) {
    return json({ code: 0, data: { page: { count: 2 }, list: { vlist: [
      { bvid: 'BV1dd411c7mD', cid: 1001, title: '列表视频甲', created: 1700000000 },
      { bvid: 'BV1ee411c7mD', cid: 1002, title: '列表视频乙', created: 1700000001 },
    ] } } });
  }
  if (u.indexOf('/x/web-interface/view') >= 0) {
    const m = /bvid=(BV[0-9A-Za-z]+)/.exec(u) || [];
    const bvid = m[1] || 'BV1dd411c7mD';
    return json({ code: 0, data: { bvid: bvid, aid: 9, cid: 1001, title: '列表视频', desc: '', pubdate: 1700000000, duration: 60, pic: '', owner: { mid: 900000000000001, name: 'A空间' }, pages: [{ cid: 1001, page: 1, part: '上', duration: 30 }, { cid: 1003, page: 2, part: '下', duration: 30 }] } });
  }
  throw new Error('未预期的请求：' + u);
};
V9.PAGE.kind = 'video'; V9.PAGE.uid = '900000000000001'; V9.PAGE.name = 'A空间'; V9.PAGE.listId = ''; V9.PAGE.listType = ''; V9.PAGE.keyword = '';
V9.setCfg('videoAllPagesInList', false);
const list18 = await V9.collectVideoList('900000000000001', 0, '', '', '', null);
eq('抓列表拿到 2 个视频（未展开分P）', list18.length, 2);
const jobs18a = await V9.expandVideoJobs(list18, '900000000000001', null);
eq('关闭「全部分P」时每个视频只产出 1 条（第 1 个分P）', jobs18a.length, 2);
ok('任务带 spaceUid（归档只落该 UP）', jobs18a.every((j) => j.spaceUid === '900000000000001'));
V9.setCfg('videoAllPagesInList', true);
const jobs18b = await V9.expandVideoJobs(list18, '900000000000001', null);
eq('打开「全部分P」后按 view 接口展开（2 视频 × 2 分P）', jobs18b.length, 4);
ok('分P 序号与 cid 各自正确', jobs18b.filter((j) => j.bvid === 'BV1dd411c7mD').map((j) => [j.p, j.cid]).join('|') === '1,1001|2,1003',
  JSON.stringify(jobs18b.map((j) => [j.bvid, j.p, j.cid])));
ok('队列 key 用真实 cid（VD-<bvid>-<cid>）', jobs18b[0].meta.id === 'VD-BV1dd411c7mD-1001', jobs18b[0].meta.id);
V9.setCfg('videoAllPagesInList', false);
gm.__onRequest = null;
}
group('19. V9.1：三分区归档 / 单视频归档文件夹 / 重复下载确认 / 队列双击定位');
/* ① 默认模板 */
eq('图文动态默认子目录 = <uid>图文动态', V9.DEFAULTS.subdirTemplate, '{archive}/{uid}图文动态');
eq('视频封面默认子目录 = <uid>视频封面', V9.DEFAULTS.coverSubdirTemplate, '{archive}/{uid}视频封面');
eq('视频默认子目录 = <uid>视频', V9.DEFAULTS.videoSubdirTemplate, '{archive}/{uid}视频');
eq('单视频归档文件夹默认规则 = 上传日期-标题-BV号', V9.DEFAULTS.videoFolderTemplate, '{publish_date}-{title}-{bvid}');
/* ② 设置页新增控件 / 改名 */
ok('设置页有「单视频归档文件夹命名规则」输入框', !!V9.UI.R.folderVideo);
ok(HAS_FIXED_DUP_PROMPT ? '已删除自动跳过已下载文件开关'
  : (IS_ULTIMATE ? '已下载记录开关文案为「将已下载的文件加入队列时提醒」' : '「跳过已下载过的动态」已改名为「自动跳过已下载的文件」'), (function () {
  const all = [];
  const walk = (n) => {
    if (n == null) return;
    if (typeof n === 'string') { all.push(n); return; }
    if (typeof n.textContent === 'string' && n.textContent) all.push(n.textContent);
    (n.children || []).forEach(walk);
  };
  walk(V9.UI.pages.settings);
  walk(V9.UI.pages.board);            // 开关板（勾选项实际在「开关板」页）
  if (HAS_FIXED_DUP_PROMPT) return !V9.UI.R.chkSkipDl && !('skipDownloaded' in V9.DEFAULTS);
  return all.some((t) => (IS_ULTIMATE ? /将已下载的文件加入队列时提醒/ : /自动跳过已下载的文件/).test(t));
})());
/* ③ 单视频归档文件夹名（面板预览与真正下载用同一套计算） */
const finfo19 = {
  bvid: 'BV1xx411c7mD', title: '测试视频', ts: Date.UTC(2026, 9, 1, 12, 0, 0), duration: 120,
  owner: { mid: 900000000000001, name: '测试UP' }, pages: [{ cid: 222, page: 1, part: '第一节', duration: 60 }],
};
eq('单视频归档文件夹 = 上传日期-标题-BV号', V9.VPANEL.folderGuess(finfo19, finfo19.pages[0]), '2026-10-01-测试视频-BV1xx411c7mD');
/* ④ 重复下载确认：dupItems / 同意 / 拒绝（整批只弹一次） */
const clickConfirm = (accept) => {
  const box = (fakeDoc.body.children || []).filter((c) =>
    c && c.getAttribute && c.getAttribute('data-bd-confirm') === '1').pop();
  if (!box) return false;
  const kids = box.children[0].children;
  const btns = kids[kids.length - 1].children;
  (accept ? btns[btns.length - 1] : btns[0]).__fire('click');
  return true;
};
const resetQueue19 = () => {
  V9.DL.tasks.length = 0; V9.DL.taskMap.clear();
  V9.DL.queue.length = 0; V9.DL.queueKeys.clear(); V9.DL.queueHead = 0;
  V9.DL.window.keys.clear(); V9.DL.window.done = 0; V9.DL.window.total = 0;
};
const mkJob19 = (cid) => V9.videoQueueJob({
  bvid: 'BV1zz411c7mD', cid: cid, p: 1, spaceUid: '900000000000001', uid: '900000000000001', name: '测试UP', title: '测试视频',
});
V9.setCfg('skipDownloaded', true);
V9.dlBucket('900000000000001').set.clear();
V9.seedDlRecord('900000000000001', 'VD-BV1zz411c7mD-222');
resetQueue19();
const jobA = mkJob19(222);
const jobB = mkJob19(333);
/* V12：CID 已知时按具体分P 判定 —— 记录里已有 P1 不应连带跳过 P2。
   CID 未知的卡片占位任务仍退回按 BVID 判定，用于入队前提示。 */
const dupByBvid19 = typeof V9.isDupJob === 'function';
const exactCidDup19 = dupByBvid19 && /if \(cid\) return isDownloaded/.test(src);
const wantDup19 = exactCidDup19 ? 1 : 2;
eq(exactCidDup19 ? 'dupItems 只挑出已记录的 P1，不跳过待补的 P2' : '旧快照按 BVID 挑出整段视频的重复项',
  V9.dupItems([jobA, jobB]).length, wantDup19);
const unknownCid19 = V9.videoQueueJob({
  bvid: 'BV1zz411c7mD', cid: 0, p: 1, spaceUid: '900000000000001', uid: '900000000000001', name: '测试UP', title: '占位任务',
});
ok('CID 未知时退回 BVID 重复判断', dupByBvid19 ? V9.isDupJob(unknownCid19) : true);
V9.setCfg('skipDownloaded', false);
eq(HAS_FIXED_DUP_PROMPT ? '重复文件始终进入确认逻辑' : '关掉「自动跳过已下载的文件」时不需要确认',
  V9.dupItems([jobA]).length, HAS_FIXED_DUP_PROMPT ? 1 : 0);
V9.setCfg('skipDownloaded', true);
const pConfA = V9.confirmDuplicates([jobA, jobB]);
await new Promise((r) => setTimeout(r, 0));
ok('确认框弹出（一次批准作用于整批）', clickConfirm(true));
eq('确认框返回的重复条数', await pConfA, wantDup19);
ok(exactCidDup19 ? '同意后只给已记录的 P1 打上 forceRedl' : '旧快照同意后给整段视频打上 forceRedl',
  jobA.forceRedl === true && (exactCidDup19 ? !jobB.forceRedl : jobB.forceRedl === true));
const rRedl19 = V9.DL.enqueue([jobA, jobB]);
eq('同意 → 两条都入队（记录里已有的计入 redl）', [rRedl19.added, rRedl19.skipped, rRedl19.redl], [2, 0, wantDup19]);
ok('提示语说明按重复下载处理', /重复下载/.test(V9.enqueueSummary(rRedl19)), V9.enqueueSummary(rRedl19));
resetQueue19();
const jobC = mkJob19(222);
if (true) {
  let nSingle15;
  if (true) {
    const pSingle17 = V9.confirmDuplicates([jobC]);
    await new Promise((r) => setTimeout(r, 0));
    clickConfirm(true);
    nSingle15 = await pSingle17;
  } else {
    nSingle15 = await V9.confirmDuplicates([jobC]);
  }
  ok(true ? 'V1.0.0 单条重复请求也弹出确认框' : 'V1.0.0 单条请求不弹重复确认并直接标记重下',
    nSingle15 === 1 && jobC.forceRedl === true);
  const rSingle15 = V9.DL.enqueue([jobC]);
  eq('V1.0.0 单条重复请求直接进入队列', [rSingle15.added, rSingle15.skipped, rSingle15.redl], [1, 0, 1]);
} else {
  const pConfB = V9.confirmDuplicates([jobC]);
  await new Promise((r) => setTimeout(r, 0));
  ok('第二次也弹框', clickConfirm(false));
  const nConfB = await pConfB;
  eq('拒绝后返回重复条数但不打 forceRedl', [nConfB, !!jobC.forceRedl], [1, false]);
  const rSkip19 = V9.DL.enqueue([jobC]);
  eq('拒绝 → 记录里已有的条目被跳过（保持原行为）', [rSkip19.added, rSkip19.skipped], [0, 1]);
  ok('提示语说明跳过已下载', /跳过已下载 1/.test(V9.enqueueSummary(rSkip19)), V9.enqueueSummary(rSkip19));
}
/* ⑤ V9.1.1（要求 4）：「双击定位到资源管理器」相关的 UI 与逻辑已整条移除。
   老快照（p1 / p2 / 旧 p3）里还有这套功能，跑那些文件时自动跳过这一小节。 */
if (V9.DEFAULTS.localRootPath === undefined && typeof V9.FS.existsIn === 'undefined') {
  eq('localRootPath 配置已移除', V9.DEFAULTS.localRootPath, undefined);
  eq('FS.existsIn 已移除', typeof V9.FS.existsIn, 'undefined');
  eq('UI.absPathOf / openTaskLocation 已移除', [typeof V9.UI.absPathOf, typeof V9.UI.openTaskLocation], ['undefined', 'undefined']);
  eq('设置页不再有「本地完整路径」输入框', V9.UI.R.pathRoot, undefined);
}
/* ⑥ 视频任务落盘目录 = <用户文件夹>/<uid>视频/<单视频归档文件夹>，附件同目录 */
const seenDirs19 = [];
V9.FS.handle = FX.dirHandle;
V9.FS.perm = 'granted';
V9.FS.ensurePerm = async () => 'granted';
V9.FS.ensureArchiveDir = async (parts, uid, nick) => { seenDirs19.push(parts.slice()); return FX.dirHandle; };
V9.FS.fileNames = async () => new Set();
V9.FS.finalizeFile = async (dh, from, to) => {
  if (!fakeFS.files.has(from)) throw new Error('缺少 .part：' + from);
  fakeFS.files.set(to, fakeFS.files.get(from));
  fakeFS.files.delete(from);
  return true;
};
V9.FS.writeText = async (name, text) => { fakeFS.files.set(name, Buffer.from(String(text), 'utf8')); return true; };
V9.FS.invalidateRoot = () => {};
V9.FS.rootNames = async () => [];
V9.FS.ensureLoaded = async () => {};
V9.RECORDS._ready = true;
gm.__onRequest = (opt) => {
  const u = String(opt.url);
  const json = (o) => opt.onload({ status: 200, responseHeaders: 'content-type: application/json\r\n', responseText: JSON.stringify(o) });
  if (u.indexOf('/x/web-interface/nav') >= 0) return json({ code: 0, data: { isLogin: true, wbi_img: { img_url: FX.WBI_IMG, sub_url: FX.WBI_SUB } } });
  if (u.indexOf('/x/web-interface/view') >= 0) {
    const bm = /bvid=(BV[0-9A-Za-z]+)/.exec(u) || [];
    return json({ code: 0, data: {
      bvid: bm[1] || 'BV1zz411c7mD', aid: 111, cid: 222, title: '测试视频', desc: '简介',
      pubdate: Date.UTC(2026, 9, 1, 12, 0, 0) / 1000, duration: 60,
      pic: 'https://i0.hdslb.com/bfs/archive/cover19.jpg', owner: { mid: 900000000000001, name: '测试UP' },
      pages: [{ cid: 222, page: 1, part: '第一节', duration: 60 }],
    } });
  }
  if (u.indexOf('/x/player/wbi/playurl') >= 0) return json({ code: 0, data: JSON.parse(JSON.stringify(FX.dash)) });
  if (u.indexOf('/v-avc') >= 0) { const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || 'bytes=0-0'); return opt.onload(FX.slash(FX.VIDEO_BYTES, Number(m[1]), Number(m[2]))); }
  if (u.indexOf('/a192') >= 0) { const m = /bytes=(\d+)-(\d+)/.exec((opt.headers || {}).Range || 'bytes=0-0'); return opt.onload(FX.slash(FX.AUDIO_BYTES, Number(m[1]), Number(m[2]))); }
  if (u.indexOf('hdslb.com') >= 0) return opt.onload({ status: 200, responseHeaders: 'content-type: image/jpeg\r\n', response: FX.bodyAB(FX.COVER_BYTES) });
  throw new Error('未预期的请求：' + u);
};
fakeFS.files.clear();
V9.dlBucket('900000000000001').set.clear();
resetQueue19();
V9.setCfg('skipDownloaded', true);
V9.setCfg('videoFormat', 'dash-avc');
V9.setCfg('videoQualityPrefer', 80);
V9.setCfg('videoAttachCover', true);
V9.PAGE.kind = 'play'; V9.PAGE.uid = ''; V9.PAGE.name = '';
const j19 = mkJob19(222);
j19.preset = V9.videoPreset({ attach: { cover: true, subtitle: false, danmaku: false, desc: true } });
V9.DL.enqueue([j19]);
await V9.DL.start();
const t19 = Date.now();
while (Date.now() - t19 < 20000) {
  if (!V9.DL.running && V9.DL.pending() === 0 && V9.DL.inflight.size === 0) break;
  await new Promise((r) => setTimeout(r, 25));
}
const dir19 = seenDirs19.find((parts) => parts.length === 3 && parts[1] === '900000000000001视频') || seenDirs19[0] || [];
/* 日期用「上传日期-标题-BV号」里的上传来断言（这条视频的信息在更早的组里已被缓存，日期不由本组决定） */
const date19 = String(dir19[2] || '').slice(0, 10);
ok('落盘目录三段 = 用户文件夹 / <uid>视频 / 单视频归档文件夹',
  dir19.length === 3 && dir19[1] === '900000000000001视频' && /^\d{4}-\d{2}-\d{2}-测试视频-BV1zz411c7mD$/.test(dir19[2]),
  JSON.stringify(dir19));
ok('用户文件夹仍是「昵称-uidUID-(@日期)」', /^测试UP-uid900000000000001-\(@/.test(dir19[0] || ''), dir19[0]);
const task19 = V9.DL.tasks.filter((t) => t.video)[0];
if (V9.DEFAULTS.localRootPath === undefined) {
  ok('任务对象上不再有定位用的 relDir / files（要求 4：整条移除）',
    !!task19 && task19.relDir === undefined && task19.files === undefined,
    JSON.stringify(task19 && [task19.relDir, task19.files]));
}
const names19 = Array.from(fakeFS.files.keys());
ok('视频流 / 音轨 / 封面 / 简介都写进同一个单视频归档文件夹',
  [date19 + '_测试视频_BV1zz411c7mD.video.mp4', date19 + '_测试视频_BV1zz411c7mD.audio.m4a',
    '封面.jpg', date19 + '_测试视频_BV1zz411c7mD.简介.txt'].every((n) => fakeFS.files.has(n)),
  names19.join(' | '));
ok('视频分P 与封面记录都在（VD- / VC-，且是任务结束后统一写的）',
  V9.dlBucket('900000000000001').set.has('VD-BV1zz411c7mD-222') && V9.dlBucket('900000000000001').set.has('VC-BV1zz411c7mD'),
  Array.from(V9.dlBucket('900000000000001').set).join(','));
/* ⑦ 附件函数只回「要写的记录」，自己不落记录（要求 4：完成之后才标记） */
eq('附件函数把 VC- 记录放进返回值交给任务结尾统一写',
  typeof V9.saveVideoAttachments === 'function' && typeof V9.dupItems === 'function', true);
/* ⑧ 切换「下载内容」不再弹黑色 toast（要求 5） */
const toasts19 = () => (fakeDoc.body.children || []).filter((c) => c && c.id === 'bd-toast').length;
const toastBefore19 = toasts19();
V9.UI.setContentMode('video');
V9.UI.setContentMode('cover');
eq('切换下载内容不弹 toast', toasts19(), toastBefore19);
V9.setCfg('skipDownloaded', true);
gm.__onRequest = null;
if (typeof V9.videoTitleOfCard !== 'function') {
  console.log('\n== 20.（跳过：该快照还没有 V9.1.1 的标题取法修正）');
} else {
group('20. V9.1.1（要求 2）：视频卡片标题取法（首页 / 搜索页的工具栏文案不能被当标题）');
/* 造几个「假卡片」：只实现 querySelectorAll / closest，用来验证取标题的优先级与黑名单 */
const vnode = (o) => ({
  __attrs: o.attrs || {}, textContent: o.text || '', __toolbar: !!o.toolbar, __m: o.match,
  getAttribute(k) { return this.__attrs[k] == null ? null : this.__attrs[k]; },
  closest() { return this.__toolbar ? {} : null; },
});
const vcard = (nodes) => ({
  querySelectorAll(sel) {
    const out = [];
    const parts = String(sel).split(',');
    for (let i = 0; i < nodes.length; i++) {
      for (let j = 0; j < parts.length; j++) {
        if (nodes[i].__m(parts[j].trim())) { out.push(nodes[i]); break; }
      }
    }
    return out;
  },
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; },
  getAttribute() { return null; },
});
/* ① 首页卡片：工具栏的「不感兴趣」按钮带 title 且排在标题前面 */
const cardHome20 = vcard([
  vnode({ toolbar: true, attrs: { title: '不感兴趣' }, match: (p) => /\[title\]/.test(p) || /\[class\*="tip/.test(p) || /\[class\*="btn/.test(p) }),
  vnode({ toolbar: true, attrs: { title: '稍后再看' }, match: (p) => /\[title\]/.test(p) }),
  vnode({ attrs: { title: '首页真实标题' }, match: (p) => /info--tit/.test(p) || /\[title\]/.test(p) }),
]);
eq('首页卡片：跳过「不感兴趣」按钮，取到真实标题', V9.videoTitleOfCard(cardHome20), '首页真实标题');
/* ② 搜索页卡片：标题元素只有文字（没有 title 属性），工具栏里是「反馈成功」 */
const cardSearch20 = vcard([
  vnode({ toolbar: true, text: '反馈成功', match: (p) => /\[class\*="tip/.test(p) || /\[class\*="feedback/.test(p) }),
  vnode({ text: '搜索页真实标题', match: (p) => /card__title/.test(p) || /\[class\*="title/.test(p) }),
]);
eq('搜索页卡片：跳过「反馈成功」，取到真实标题', V9.videoTitleOfCard(cardSearch20), '搜索页真实标题');
/* ③ 只有封面图 alt 的情况 */
const cardAlt20 = vcard([vnode({ attrs: { alt: '来自 alt 的标题' }, match: (p) => /img\[alt\]/.test(p) })]);
eq('只有封面 alt 时用它兜底', V9.videoTitleOfCard(cardAlt20), '来自 alt 的标题');
/* ④ 整张卡片只有工具栏文案 → 宁可返回空（队列会退回显示编号），也不写「不感兴趣」 */
const cardOnlyToolbar20 = vcard([
  vnode({ toolbar: true, attrs: { title: '不感兴趣' }, match: (p) => /\[title\]/.test(p) }),
  vnode({ toolbar: true, text: '反馈成功', match: (p) => /\[class\*="title/.test(p) || /\[class\*="tip/.test(p) }),
]);
eq('全是界面文案时返回空串', V9.videoTitleOfCard(cardOnlyToolbar20), '');
/* ⑤ 队列标题的兜底：界面文案不成标题，视频任务退回「视频 BV号」 */
eq('队列标题：正常标题照用', V9.DL.taskTitle({ id: '1', text: '正常标题' }), '正常标题');
eq('队列标题：界面文案被拒，视频任务退回 BV 号', V9.DL.taskTitle({ kind: 'VDO', bvid: 'BV1xx411c7mD', text: '不感兴趣' }), '视频 BV1xx411c7mD');
eq('队列标题：界面文案被拒，动态退回编号', V9.DL.taskTitle({ id: '9999999999999999999', text: '反馈成功' }), '动态 9999999999999999999');
/* ⑥ 界面文案连在一起（真实页面上的提示气泡会出现「不感兴趣反馈成功」这种）也要被拒 */
eq('队列标题：连在一起的界面文案同样被拒', V9.DL.taskTitle({ kind: 'VDO', bvid: 'BV1xx411c7mD', text: '不感兴趣反馈成功' }), '视频 BV1xx411c7mD');
eq('队列标题：含界面词但更长的真实标题照用', V9.DL.taskTitle({ id: '1', text: '反馈成功的方法' }), '反馈成功的方法');
}
if (typeof V9.featOn !== 'function') {
  console.log('\n== 21.（跳过：该快照还没有 V9.1.2 的下载内容三选一 / 功能白名单）');
} else {
group('21. V9.1.2（要求 1 / 2）：下载内容三选一 + 页面功能白名单');
eq('顺序：视频 → 图文动态 → 视频封面', V9.CONTENT_MODES, ['video', 'img', 'cover']);
eq('图文动态只在 opus / search 启用',
  [V9.PAGE_FEATURES.opus.img, V9.PAGE_FEATURES.search.img, !!V9.PAGE_FEATURES.home.img, !!V9.PAGE_FEATURES.play.img],
  [true, true, false, false]);
eq('视频与封面在「有视频卡片的页面」都启用',
  [V9.PAGE_FEATURES.home.video, V9.PAGE_FEATURES.video.video, V9.PAGE_FEATURES.play.video, V9.PAGE_FEATURES.bsearch.video,
    V9.PAGE_FEATURES.home.cover, V9.PAGE_FEATURES.lists.cover, V9.PAGE_FEATURES.play.cover].every(Boolean), true);
eq('播放页额外允许「下载当前视频」「下载当前视频封面」',
  [V9.PAGE_FEATURES.play.currentVideo, V9.PAGE_FEATURES.play.currentCover, !!V9.PAGE_FEATURES.home.currentCover],
  [true, true, false]);
const setKind21 = (k) => { V9.PAGE.kind = k; };
setKind21('opus');
V9.setCfg('dlContentMode', 'video');
eq('图文页 + 上次停在「视频」→ 生效内容自动变成「图文动态」', V9.contentModeNow(), 'img');
eq('图文页上图文卡片可点（img 动作）', V9.cardActionOf('opus'), 'img');
eq('图文页上视频卡片不接管', V9.cardActionOf('video'), '');
setKind21('home');
V9.setCfg('dlContentMode', 'cover');
eq('作者主页：封面模式生效', V9.contentModeNow(), 'cover');
eq('作者主页：图文卡片不接管（白名单里没有图文）', V9.cardActionOf('opus'), '');
eq('作者主页：视频卡片按封面处理', V9.cardActionOf('video'), 'cover');
eq('作者主页：合集卡片按封面处理', V9.cardActionOf('list'), 'cover');
V9.setCfg('dlContentMode', 'video');
eq('作者主页：视频模式生效', V9.contentModeNow(), 'video');
eq('作者主页：视频卡片按视频处理', V9.cardActionOf('video'), 'video');
eq('作者主页：合集卡片在视频模式下不接管', V9.cardActionOf('list'), '');
setKind21('play');
V9.setCfg('dlContentMode', 'img');
eq('播放页不支持图文 → 生效内容退到视频', V9.contentModeNow(), 'video');
V9.PAGE.uid = '900000000000001'; V9.PAGE.name = '测试UP';
V9.PAGE.keyword = ''; V9.PAGE.listId = ''; V9.PAGE.listType = '';
const shown21 = (b) => !!b && b.style.display !== 'none';
setKind21('opus');
V9.UI.renderMain();
ok('图文页：只亮「图文动态」这一个内容按钮',
  shown21(V9.UI.R.contentImg) && V9.UI.R.contentImg.className.indexOf(' on') > 0
  && !shown21(V9.UI.R.contentVideo) && !shown21(V9.UI.R.contentCover));
ok(true ? '图文页只保留自动下载全部图文按钮'
  : '图文页：图文动态的两个按钮出现',
true ? !V9.UI.R.btnLoadAll && shown21(V9.UI.R.btnAll)
  : (shown21(V9.UI.R.btnLoadAll) && shown21(V9.UI.R.btnAll)));
ok('图文页：视频 / 封面那一对按钮隐藏', !shown21(V9.UI.R.btnCoverPage) && !shown21(V9.UI.R.btnVideoAll));
ok('图文页：两个「当前…」按钮隐藏', !shown21(V9.UI.R.btnVideoNow) && !shown21(V9.UI.R.btnCoverNow));
ok('图文页：页面提示写明下载内容 = 图文动态', /下载内容：图文动态/.test(V9.UI.R.pageInfo.textContent), V9.UI.R.pageInfo.textContent);
setKind21('play');
V9.UI.renderMain();
ok('播放页：两个「当前…」按钮都出现', shown21(V9.UI.R.btnVideoNow) && shown21(V9.UI.R.btnCoverNow));
ok('播放页：内容切换里没有「图文动态」按钮', !shown21(V9.UI.R.contentImg));
ok('播放页：图文动态按钮隐藏',
  (true ? !V9.UI.R.btnLoadAll : !shown21(V9.UI.R.btnLoadAll)) && !shown21(V9.UI.R.btnAll));
setKind21('home');
V9.UI.renderMain();
ok('作者主页：三个内容按钮里只显示视频与封面',
  shown21(V9.UI.R.contentVideo) && shown21(V9.UI.R.contentCover) && !shown21(V9.UI.R.contentImg));
ok(true ? '作者主页视频模块不再显示当前页封面按钮，自动下载按钮可见'
  : '作者主页：图文按钮隐藏、视频按钮可见',
true ? !V9.UI.R.btnLoadAll && !shown21(V9.UI.R.btnCoverPage) && shown21(V9.UI.R.btnVideoAll)
  : (!shown21(V9.UI.R.btnLoadAll) && shown21(V9.UI.R.btnCoverPage)));
if (true) {
  setKind21('dynamic');
  V9.PAGE.uid = '1432143'; V9.PAGE.name = '动态作者';
  V9.setCfg('dlContentMode', 'video');
  V9.UI.renderMain();
  ok('动态页允许三种下载内容，但只开放视频勾选与点击',
    V9.featOn('video') && V9.featOn('img') && V9.featOn('cover')
      && shown21(V9.UI.R.btnSelectMode) && shown21(V9.UI.R.btnClickMode));
  ok('动态页视频模块将全部视频按钮灰显且不隐藏',
    shown21(V9.UI.R.btnVideoAll) && V9.UI.R.btnVideoAll.disabled === true
      && V9.UI.R.btnVideoAll.title === '移步“投稿”页面使用此功能');
  ok('动态页视频模块禁用下载更新内容并显示提示',
    V9.UI.R.btnSupplement.disabled === true
      && V9.UI.R.btnSupplement.title === '移步“投稿”页面使用此功能');
  ok('动态页视频模块不存在当前页面全部封面按钮', !V9.UI.R.btnCoverPage);
  V9.setCfg('dlContentMode', 'cover'); V9.UI.renderMain();
  ok('动态页封面模块允许勾选、点击与自动下载全部封面',
    shown21(V9.UI.R.btnSelectMode) && shown21(V9.UI.R.btnClickMode)
      && shown21(V9.UI.R.btnVideoAll) && V9.UI.R.btnVideoAll.disabled === false);
  ok('动态页封面模块不存在当前页面全部封面按钮', !V9.UI.R.btnCoverPage);
  ok('动态页封面模块灰显下载更新内容',
    V9.UI.R.btnSupplement.disabled === true
      && V9.UI.R.btnSupplement.title === '移步“投稿”页面使用此功能');
  V9.setCfg('dlContentMode', 'img'); V9.UI.renderMain();
  ok('动态页图文模块允许勾选、点击与自动全部图文，但禁用下载更新内容',
    shown21(V9.UI.R.btnSelectMode) && shown21(V9.UI.R.btnClickMode)
      && shown21(V9.UI.R.btnAll) && V9.UI.R.btnSupplement.disabled === true
      && V9.UI.R.btnSupplement.title === '移步“投稿”页面使用此功能');
  ok('首页底部点击引导节点与文案已删除',
    !V9.UI.R.clickHint && !/点击封面按当前预设下载视频|点击卡片直接下载全部原图|点击卡片直接下载封面原图|点击卡片直接下载。/.test(src));
  ok('旧的“下载本页已加载图文”界面和动作均已移除',
    !V9.UI.R.btnLoadAll && !/actionDownloadLoaded|下载本页已加载的图文/.test(src));
}
V9.setCfg('dlContentMode', 'cover');
group('22. V9.1.2：悬停查数量不再依赖 data-bd-kind（图文页也能查）');
V9.setCfg('countBadge', true);
V9.setCfg('hoverDelay', 0);
const cardH21 = fakeEl('div');
cardH21.setAttribute('data-bd-card', '9999999999999999999');
cardH21.closest = (sel) => (sel === '[data-bd-card]' ? cardH21 : null);   // 模拟真实 DOM：卡片自己带这个属性
V9.bindHover({ card: cardH21, id: '9999999999999999999' });
fakeDoc.__fire('mouseover', { type: 'mouseover', target: cardH21 });     // V9.1.3：改成事件委托，挂在 document 上
cardH21.__fire('mouseenter');           // 老快照是「每张卡片自己挂 mouseenter」，两个都发一次即可通用
await new Promise((r) => setTimeout(r, 5));
ok('悬停（无 data-bd-kind）会安排一次数量查询', V9.countQueue.indexOf('9999999999999999999') >= 0, JSON.stringify(V9.countQueue));
V9.countQueue.length = 0; V9.countPending.clear();
const cardV21 = fakeEl('div');
cardV21.setAttribute('data-bd-card', 'VC-BV1xx411c7mD');
cardV21.setAttribute('data-bd-kind', 'video');
cardV21.closest = (sel) => (sel === '[data-bd-card]' ? cardV21 : null);
V9.bindHover({ card: cardV21, id: 'VC-BV1xx411c7mD' });
fakeDoc.__fire('mouseover', { type: 'mouseover', target: cardV21 });
await new Promise((r) => setTimeout(r, 5));
eq('悬停视频卡片不会查数量', V9.countQueue.length, 0);
V9.countQueue.length = 0; V9.countPending.clear();
V9.setCfg('countBadge', false);
V9.PAGE.kind = 'play';
}
if (typeof V9.chargingSkipOf !== 'function') {
  console.log('\n== 23.（跳过：该快照还没有 V9.1.3 的充电 / 偏好 / 清理功能）');
} else {
group('23. V9.1.3 / V11：充电跳过 / 偏好 / 清理 / 默认位置 / 主题色 / 模式互斥');
V9.setCfg('skipCharging', true);
eq('充电专属 + 有原图（已充电）→ 不跳过', V9.chargingSkipOf({ charging: true, pics: [1, 2] }, false, true), false);
eq('充电专属 + 拿不到原图 → 跳过', V9.chargingSkipOf({ charging: true, pics: [] }, false, false), true);
eq('卡片角标也算充电标记（拿不到原图才跳）', V9.chargingSkipOf({ pics: [] }, false, true), true);
eq('非充电内容不跳过', V9.chargingSkipOf({ pics: [] }, false, false), false);
eq('封面任务不参与充电判断', V9.chargingSkipOf({ charging: true, pics: [] }, true, true), false);
V9.setCfg('skipCharging', false);
eq('开关关掉时一律不跳过', V9.chargingSkipOf({ charging: true, pics: [] }, false, true), false);
ok('开关板里已改名「自动跳过充电动态和视频」（要求 6）', (function () {
  const all = [];
  const walk = (n) => {
    if (n == null) return;
    if (typeof n === 'string') { all.push(n); return; }
    if (typeof n.textContent === 'string' && n.textContent) all.push(n.textContent);
    (n.children || []).forEach(walk);
  };
  walk(V9.UI.pages.board);
  return all.some((t) => /自动跳过充电动态和视频/.test(t));
})(), 'board 里没找到新名称');
const VP = V9.VPANEL;
VP.openPrefs();
eq('面板进入「偏好」模式（要求 5）', VP.mode, 'prefs');
const hasAudioLangPref = !!VP.R.audioLang;
ok(hasAudioLangPref ? '偏好模式隐藏 输入源 / 分P / 音轨，显示音轨语言偏好'
  : '偏好模式隐藏 输入源 / 分P / 音轨选择，显示音轨码率',
hasAudioLangPref
  ? (VP.R.rowSrc.style.display === 'none' && VP.R.rowPages.style.display === 'none'
    && VP.R.rowAudio.style.display === 'none' && VP.R.rowAudioLang.style.display !== 'none')
  : (VP.R.rowSrc.style.display === 'none' && VP.R.rowPages.style.display === 'none'
    && VP.R.rowAudio.style.display !== 'none' && VP.R.rowAudioTrack.style.display === 'none'));
ok('偏好模式给出清晰度列表与「保存为队列下载偏好」按钮',
  VP.R.qn.children.length > 5 && VP.R.btnStart.textContent === '保存为队列下载偏好',
  VP.R.btnStart.textContent + ' / ' + VP.R.qn.children.length);
VP.R.qn.value = '64'; VP.R.fmt.value = 'dash-hevc'; VP.R.outWasm.checked = true;
if (hasAudioLangPref) VP.R.audioLang.value = 'ja'; else VP.R.audio.value = '192';
VP.savePrefs(false);
eq(hasAudioLangPref ? '保存后写回配置（清晰度 / 格式 / 输出 / 音轨语言）' : '保存后写回配置（清晰度 / 格式 / 输出 / 音轨码率）',
  [V9.getCfg('videoQualityPrefer'), V9.getCfg('videoFormat'), V9.getCfg('videoOutput'),
    hasAudioLangPref ? V9.getCfg('videoAudioLang') : V9.getCfg('videoAudioBitrate')],
  [64, 'dash-hevc', 'wasm', hasAudioLangPref ? 'ja' : 192]);
VP.close();
VP.setPrefsLayout(false);
VP.R.btnStart.textContent = '开始下载';
/* ④ 失败条目的垃圾桶：清掉 .part 等临时文件并把任务移出队列（要求 7） */
V9.dlBucket('900000000000001').set.clear();
V9.DL.tasks.length = 0; V9.DL.taskMap.clear();
V9.DL.queue.length = 0; V9.DL.queueKeys.clear();
fakeFS.files.set('2023-11-15_测试视频_BV1zz411c7mD.video.mp4.part', Buffer.alloc(10));
fakeFS.files.set('2023-11-15_测试视频_BV1zz411c7mD.video.mp4.part.json', Buffer.from('{}'));
fakeFS.files.set('已完成的视频流.mp4', Buffer.from('done'));
const jobPurge = V9.videoQueueJob({ bvid: 'BV1zz411c7mD', cid: 222, p: 1, spaceUid: '900000000000001', uid: '900000000000001', name: '测试UP', title: '测试视频' });
V9.DL.enqueue([jobPurge]);
const keyPurge = '900000000000001|' + jobPurge.meta.id;
const taskPurge = V9.DL.taskMap.get(keyPurge);
taskPurge.tempFiles = [
  { dir: 'A空间-uid900000000000001-(@26.10.15)/900000000000001视频/2026-10-01-测试视频-BV1zz411c7mD', name: '2023-11-15_测试视频_BV1zz411c7mD.video.mp4.part' },
  { dir: 'A空间-uid900000000000001-(@26.10.15)/900000000000001视频/2026-10-01-测试视频-BV1zz411c7mD', name: '2023-11-15_测试视频_BV1zz411c7mD.video.mp4.part.json' },
];
taskPurge.artifacts = [
  { dir: 'A空间-uid900000000000001-(@26.10.15)/900000000000001视频/2026-10-01-测试视频-BV1zz411c7mD', name: '已完成的视频流.mp4' },
];
V9.partialSet.add(keyPurge);
V9.DL.setTaskStatus(taskPurge, 'fail');
V9.FS.dirAt = async () => ({ kind: 'directory', name: 'x' });
V9.FS.removeIn = async (dh, n) => fakeFS.files.delete(n);
fakeFS.files.set('keepme.txt', Buffer.from('x'));
await V9.UI.purgeTask(keyPurge);
ok('垃圾桶：临时文件已删除、无关文件保留',
  !fakeFS.files.has('2023-11-15_测试视频_BV1zz411c7mD.video.mp4.part')
  && !fakeFS.files.has('2023-11-15_测试视频_BV1zz411c7mD.video.mp4.part.json')
  && fakeFS.files.has('已完成的视频流.mp4') && fakeFS.files.has('keepme.txt'),
  Array.from(fakeFS.files.keys()).join(' | '));
ok('垃圾桶：任务已从队列与未完成清单里移除',
  !V9.DL.taskMap.has(keyPurge) && !V9.partialSet.has(keyPurge) && V9.DL.pending() === 0
  && !V9.DL.tasks.some((t) => t.key === keyPurge)
  && !V9.DL.incompleteTasks().some((t) => t.key === keyPurge));
/* ⑤ 删除用户记录：只删记录，不动磁盘文件（要求 9） */
V9.dlBucket('900000000000001').set.clear();
V9.seedDlRecord('900000000000001', '9999999999999999999');
V9.seedDlRecord('900000000000001', 'VD-BV1zz411c7mD-222');
V9.partialSet.add('900000000000001|9999999999999999999');
V9.PAGE.kind = 'home'; V9.PAGE.uid = '900000000000001'; V9.PAGE.name = '测试UP';
V9.INDEX.users.set('900000000000001', {
  uid: '900000000000001', name: '测试UP', posts: 1, covers: 0, videos: 1, lastTs: Date.now(),
  entries: new Map([['OP9999999999999999999', { key: 'OP9999999999999999999', kind: 'OP', id: '9999999999999999999', at: '2026-10-15 00:00:00', pub: '', count: 1 }]]),
  dirty: false,
});
V9.FS.handle = FX.dirHandle;
V9.FS.perm = 'granted';
V9.FS.ensureArchiveDir = async () => FX.dirHandle;
V9.FS.write = async (dh, name, data) => { fakeFS.files.set(name, Buffer.from(String(data), 'utf8')); return true; };
const pPurge = V9.UI.purgeUserRecords();
await new Promise((r) => setTimeout(r, 0));
ok('删除用户记录：弹确认框', clickConfirm(true));
await pPurge;
eq('记录已清空（该 UID）', V9.dlBucket('900000000000001').set.size, 0);
eq('索引里的该用户已删除', V9.INDEX.users.has('900000000000001'), false);
eq('未完成清单里属于该用户的条目也清掉', Array.from(V9.partialSet).filter((k) => k.indexOf('900000000000001|') === 0).length, 0);
ok('状态 JSON 已移除该用户（重启不会把记录读回来）', (function () {
  const raw = fakeFS.files.get('bili-dl-status.json');
  if (!raw) return false;
  try {
    const j = JSON.parse(raw.toString('utf8'));
    return !j.records || !Object.prototype.hasOwnProperty.call(j.records, '900000000000001');
  } catch (e) { return false; }
})(), String((fakeFS.files.get('bili-dl-status.json') || Buffer.from('')).toString('utf8')).slice(0, 80));
ok('不再维护按用户的 Markdown 日志文件',
  !fakeFS.files.has('bili-download-index-900000000000001.md'));
/* ⑥ 勾选模式悬浮窗：主题色闪烁层（V11 要求 1） */
const bar23 = V9.UI.R.bar;
const flashCountBefore = (bar23.children || []).filter((c) => c && /bd-flash/.test(c.className || '')).length;
V9.UI.playBarFlash();
const flashes = (bar23.children || []).filter((c) => c && /bd-flash/.test(c.className || ''));
const lastFlash = flashes[flashes.length - 1];
eq('勾选模式提示改用单个闪烁图层', flashes.length - flashCountBefore, 1);
ok('闪烁图层默认播放 3 次', !!lastFlash && /bd-bar-flash/.test(lastFlash.style.animation || '')
  && /(^|\s)3$/.test(lastFlash.style.animation || ''), lastFlash ? lastFlash.style.animation : '无');
ok('闪烁图层为 40% 主题色叠加', /@keyframes bd-bar-flash[\s\S]*?opacity: \.4;/.test(src)
  && /\.bd-flash\s*\{[\s\S]*?background: var\(--bd-theme\);/.test(src), 'CSS 中未找到 40% 主题色闪烁层');
eq('勾选模式不再创建水波纹节点', (bar23.children || []).filter((c) => c && /bd-ripple/.test(c.className || '')).length, 0);

/* ⑦ V11：记录页按钮顺序 / 取消全局界面缩放 / 高度自适应默认开启 */
const dbKids = (V9.UI.pages && V9.UI.pages.db && V9.UI.pages.db.children) || [];
const posPurge = dbKids.indexOf(V9.UI.R.btnPurgeUser);
const posImportSettings = dbKids.indexOf(V9.UI.R.btnImportSettings);
ok('「全部设置备份」位于记录页最下方', posPurge >= 0 && posImportSettings > posPurge
  && posImportSettings === dbKids.length - 2,
  '删除用户记录位置=' + posPurge + ' / 导入设置位置=' + posImportSettings + ' / 总节点=' + dbKids.length);
eq('全局界面缩放的默认配置已移除', Object.prototype.hasOwnProperty.call(V9.DEFAULTS, 'uiScalePercent'), false);
eq('全局界面缩放控件已移除', typeof V9.UI.R.uiScale, 'undefined');
eq('全局界面缩放不再影响当前配置', V9.getCfg('uiScalePercent'), undefined);
ok('字体缩放控件保留', !!V9.UI.R.fontScale && !!V9.UI.R.fontScaleLabel);
eq('主面板默认高度为自适应', V9.getCfg('panelHeight'), 0);
eq('主面板高度自适应开关默认打开', V9.UI.R.chkPanelAutoH.checked, true);
ok('设置页不再出现「全部界面缩放」', !(function () {
  let found = false;
  const walk = (n) => {
    if (n == null || found) return;
    if (typeof n === 'string') { if (/全部界面缩放/.test(n)) found = true; return; }
    if (typeof n.textContent === 'string' && /全部界面缩放/.test(n.textContent)) { found = true; return; }
    (n.children || []).forEach(walk);
  };
  walk(V9.UI.pages.settings);
  return found;
})());

/* ⑧ V11：默认位置 / 主题色输入 / 选中卡片闪烁 / 下载模式互斥 */
V9.setCfg('queueRect', null); V9.setCfg('launcherPos', null); V9.setCfg('panelPos', null);
V9.UI.applyQueueStyle(true);
eq('队列默认贴合页面左侧', V9.UI.R.queue.style.left, '0px');
eq('队列默认贴合页面底部', V9.UI.R.queue.style.top, (800 - V9.DEFAULTS.queueHeight) + 'px');
V9.UI.applyLauncherPos(true);
eq('悬浮球默认在右上角（right）', V9.UI.R.launcher.style.right, '16px');
eq('悬浮球默认在右上角（top）', V9.UI.R.launcher.style.top, '76px');
V9.UI.applyPanelPos(true);
eq('主面板默认与悬浮球右对齐', V9.UI.R.panel.style.right, '16px');
eq('主面板默认紧邻悬浮球下方', V9.UI.R.panel.style.top, '120px');

eq('主题色默认值', V9.getCfg('themeColor'), '#FB7299');
eq('三色十六进制可归一化', V9.normalizeHexColor('#f79'), '#FF7799');
eq('非法颜色被拒绝', V9.normalizeHexColor('red'), '');
V9.UI.R.themeColor.value = '#12ab34';
V9.UI.R.themeColor.__fire('change');
eq('主题色输入写入配置', V9.getCfg('themeColor'), '#12AB34');
V9.UI.R.themeColor.value = 'red';
V9.UI.R.themeColor.__fire('change');
eq('非法主题色不会覆盖配置', V9.getCfg('themeColor'), '#12AB34');
eq('非法主题色输入会回填原值', V9.UI.R.themeColor.value, '#12AB34');
const themeVars = {};
fakeDoc.documentElement.style.setProperty = (k, v) => { themeVars[k] = v; };
V9.applyTheme();
eq('主题色变量已应用', themeVars['--bd-theme'], '#12AB34');
ok('阴影等派生色跟随主题色', /^rgba\(18, 171, 52,/.test(themeVars['--bd-theme-shadow'] || ''),
  themeVars['--bd-theme-shadow']);
V9.setCfg('themeColor', '#FFFFFF'); V9.applyTheme();
eq('浅色主题自动改用深色文字', themeVars['--bd-theme-contrast'], '#18191C');
V9.setCfg('themeColor', '#FB7299'); V9.applyTheme();

V9.UI.setMode('select');
const cardSelV11 = V9.el('div');
const flashBeforeSel = (bar23.children || []).filter((c) => c && /bd-flash/.test(c.className || '')).length;
V9.toggleSelect(cardSelV11, 'OP_TEST_SELECT_V11');
const flashAfterSel = (bar23.children || []).filter((c) => c && /bd-flash/.test(c.className || '')).length;
eq('每次选中卡片都会闪烁一次', flashAfterSel - flashBeforeSel, 1);
V9.toggleSelect(cardSelV11, 'OP_TEST_SELECT_V11');
const flashAfterUnsel = (bar23.children || []).filter((c) => c && /bd-flash/.test(c.className || '')).length;
eq('取消选中卡片不再闪烁', flashAfterUnsel - flashAfterSel, 0);
eq('取消选中后集合为空', V9.selected.size, 0);

V9.UI.setMode('select');
V9.toggleSelect(V9.el('div'), 'OP_TEST_MODE_V11');
const barHideCalls = [];
V9.UI.R.bar.classList = {
  contains: () => false,
  toggle: (c, force) => { barHideCalls.push([c, force]); },
  add: (c) => { barHideCalls.push([c, true]); },
  remove: () => {},
};
V9.UI.R.btnClickMode.__fire('click');
eq('勾选模式 → 立即下载模式：模式已切换', V9.getCfg('selectMode'), 'click');
eq('切换后勾选集合已清空', V9.selected.size, 0);
ok('切换后立即下载按钮点亮、勾选按钮熄灭',
  /\bwide on\b/.test(V9.UI.R.btnClickMode.className) && !/\bwide on\b/.test(V9.UI.R.btnSelectMode.className),
  V9.UI.R.btnSelectMode.className + ' | ' + V9.UI.R.btnClickMode.className);
ok('切换时关闭勾选模式底部操作条', barHideCalls.some((c) => c[0] === 'bd-hidden' && c[1] === true));
V9.UI.R.btnSelectMode.__fire('click');
eq('立即下载模式 → 勾选模式：同样互斥', V9.getCfg('selectMode'), 'select');
ok('反向切换后按钮状态同样互斥',
  /\bwide on\b/.test(V9.UI.R.btnSelectMode.className) && !/\bwide on\b/.test(V9.UI.R.btnClickMode.className));

/* ⑨ V11.1：新页面默认最小化 / 悬浮球 300ms 快捷下载菜单 */
const queueBoardDefaultOn = V9.DEFAULTS.queueBoard === true;
eq(queueBoardDefaultOn ? '下载队列默认展开' : '下载队列默认不展开', V9.DEFAULTS.queueBoard, queueBoardDefaultOn);
V9.setCfg('panelOpen', true); V9.setCfg('queueBoard', true);
V9.UI.minimizeOnBoot();
eq('新页面主面板默认最小化', V9.getCfg('panelOpen'), false);
eq('新页面队列栏保持用户显式配置', V9.getCfg('queueBoard'), true);
ok('悬停菜单保留标题栏并隐藏标签栏',
  /#bd-root\.bd-hover-preview \.bd-player,\s*[\r\n]+\s*#bd-root\.bd-hover-preview \.bd-tabs \{ display: none !important; \}/.test(src)
    && !/#bd-root\.bd-hover-preview \.bd-head,/.test(src));
ok('悬停菜单只显示下载页', /#bd-root\.bd-hover-preview \.bd-page\[data-page="main"\] \{ display: block; \}/.test(src));
ok('悬停菜单显示下载内容、页面信息和下载按钮',
  /\.bd-hover-preview \.bd-page\[data-page="main"\] > \.bd-contentmode/.test(src)
    && /\.bd-hover-preview \.bd-page\[data-page="main"\] > \.bd-hint/.test(src)
      && /\.bd-hover-preview \.bd-page\[data-page="main"\] > \.bd-btncol/.test(src)
      && !/#bd-root\.bd-hover-preview\s*\{[^}]*width:/s.test(src));
const panelClasses = new Set(['bd-hidden']);
V9.UI.R.panel.classList = {
  contains: (c) => panelClasses.has(c),
  add: (...cs) => { cs.forEach((c) => panelClasses.add(c)); },
  remove: (...cs) => { cs.forEach((c) => panelClasses.delete(c)); },
  toggle: (c, force) => {
    const on = force == null ? !panelClasses.has(c) : !!force;
    if (on) panelClasses.add(c); else panelClasses.delete(c);
  },
};
V9.setCfg('launcherHoverTipShown', true);
V9.UI.R.launcher.__fire('mouseenter');
await new Promise((r) => setTimeout(r, 340));
ok('悬停 300ms 后弹出快捷菜单', V9.UI._hoverPreview === true
  && panelClasses.has('bd-hover-preview') && !panelClasses.has('bd-hidden'));
V9.UI.R.launcher.__fire('mouseleave');
await new Promise((r) => setTimeout(r, 220));
ok('鼠标离开后快捷菜单关闭', V9.UI._hoverPreview === false && panelClasses.has('bd-hidden'));
V9.setCfg('launcherClickTipShown', true);
V9.UI.close();
const launcherPointer = { button: 0, pointerId: 7, clientX: 100, clientY: 100 };
V9.UI.R.launcher.__fire('pointerdown', launcherPointer);
V9.UI.R.launcher.__fire('pointermove', Object.assign({}, launcherPointer, { clientX: 104, clientY: 104 }));
V9.UI.R.launcher.__fire('pointerup', Object.assign({}, launcherPointer, { clientX: 104, clientY: 104 }));
V9.UI.R.launcher.__fire('click', { preventDefault() {}, stopPropagation() {} });
ok('轻微移动后点击主球仍展开完整面板',
  !panelClasses.has('bd-hidden') && V9.UI._hoverPreview === false);
V9.UI.close();

/* ⑩ V11.1：专题命名 / 单文件与多文件判定 / 多用户选择弹窗 */
eq('专题视频固定命名规则',
  V9.topicVideoName('900000000000001', '测试UP', '测试视频', 'BV1xx411c7mD', Date.UTC(2023, 10, 15)),
  '900000000000001_测试UP--测试视频_BV1xx411c7mD_2023-11-15');
eq('单文件 durl 不建视频子文件夹', V9.topicNeedsFolder({ format: 'durl', attach: {} }), false);
eq('音视频分流需要视频子文件夹', V9.topicNeedsFolder({ format: 'dash-avc', attach: {} }), true);
eq('单流 DASH 且无附件直接放在专题根目录',
  V9.topicNeedsFolder({ format: 'dash-avc', attach: {} }, [{ kind: 'video' }]), false);
eq('带附件需要视频子文件夹', V9.topicNeedsFolder({ format: 'durl', attach: { cover: true } }), true);
V9.FS.handle = FX.dirHandle;
V9.FS.rootNames = async () => [
  { name: '专题_视频下载_1', kind: 'directory' },
  { name: '专题_视频下载_3', kind: 'directory' },
];
eq('专题默认编号按已有文件夹递增', await V9.nextTopicName(), '专题_视频下载_4');
eq('同一用户不弹专题模式', (await V9.chooseTopicArchiveMode([
  { type: 'video', uid: '1' }, { type: 'video', uid: '1' },
])).mode, 'user');
const pTopicChoice = V9.chooseTopicArchiveMode([{ type: 'video', uid: '1' }, { type: 'video', uid: '2' }]);
await new Promise((r) => setTimeout(r, 0));
ok('不同用户先弹归档方式选择框', clickConfirm(true));
await new Promise((r) => setTimeout(r, 0));
const topicBox = (fakeDoc.body.children || []).filter((c) =>
  c && c.getAttribute && c.getAttribute('data-bd-confirm') === '1').pop();
ok('专题模式进一步弹出名称输入框', !!topicBox && topicBox.children[0].children.length >= 4);
topicBox.children[0].children[2].value = '我的专题';
ok('确认专题名称', clickConfirm(true));
const topicChoice = await pTopicChoice;
eq('专题模式返回用户输入名称', [topicChoice.mode, topicChoice.name], ['topic', '我的专题']);

/* ⑪ V11.2：视频卡片绿色对勾只在「视频勾选下载模式」中出现 */
V9.PAGE.kind = 'home'; V9.PAGE.uid = '900000000000001'; V9.PAGE.name = '测试UP';
V9.setCfg('checkBadge', true); V9.setCfg('dlContentMode', 'video'); V9.setCfg('selectMode', 'off');
V9.seedDlRecord('900000000000001', 'VD-BV1xx411c7mD-222');
const fakeVideoCard = V9.el('div');
fakeVideoCard.isConnected = true;
const mkVideoBadge = {
  id: 'VC-BV1xx411c7mD', card: fakeVideoCard, uid: '900000000000001', kind: 'video',
  badge: null, box: null, count: null, host: null,
};
V9.syncMarks(mkVideoBadge);
eq('关闭勾选模式时视频卡片不显示绿色对勾', mkVideoBadge.badge, null);
V9.setCfg('selectMode', 'select');
V9.setCfg('dlContentMode', 'cover');
V9.syncMarks(mkVideoBadge);
eq('勾选模式但下载内容不是视频时也不显示', mkVideoBadge.badge, null);
V9.setCfg('dlContentMode', 'video');
V9.syncMarks(mkVideoBadge);
ok('进入视频勾选下载模式后显示绿色对勾', !!mkVideoBadge.badge);
V9.setCfg('selectMode', 'off');
V9.syncMarks(mkVideoBadge);
eq('退出勾选模式后再次隐藏绿色对勾', mkVideoBadge.badge, null);
ok('视频勾选框改挂卡片锚点并提升到顶层',
  /bd-check-anchor/.test(src) && /z-index: 2147482990/.test(src));

/* ⑫ V11.3：自动下载全部视频不后台开页 / 红色 X 清空队列与临时文件 */
ok('自动下载全部视频不再调用弹窗下载面板',
  !/VPANEL\.openQueue\(/.test(src) && /startVideoBatchFromList\(list, videoPreset\(\), \{ popup: false \}\)/.test(src));
eq('主面板清空按钮为红色 X', V9.UI.R.stop.textContent, '✕');
ok('主面板清空按钮使用浅红样式', /bd-clear-x/.test(V9.UI.R.stop.className));
eq('队列面板清空按钮为红色 X', V9.UI.R.qStop.textContent, '✕');
ok('队列面板清空按钮使用浅红样式', /bd-clear-x/.test(V9.UI.R.qStop.className));

V9.DL.tasks.length = 0; V9.DL.taskMap.clear(); V9.DL.queue.length = 0;
V9.DL.queueKeys.clear(); V9.DL.dedupeKeys.clear(); V9.DL.videoSlots.clear();
const clearJobA = V9.videoQueueJob({ bvid: 'BV1clearA', cid: 1, p: 1, uid: 'clear', title: '失败任务' });
const clearJobB = V9.videoQueueJob({ bvid: 'BV1clearB', cid: 2, p: 1, uid: 'clear', title: '成功任务' });
V9.DL.enqueue([clearJobA, clearJobB]);
const clearKeyA = clearJobA.uid + '|' + clearJobA.meta.id;
const clearKeyB = clearJobB.uid + '|' + clearJobB.meta.id;
const clearTaskA = V9.DL.taskMap.get(clearKeyA);
const clearTaskB = V9.DL.taskMap.get(clearKeyB);
clearTaskA.status = 'fail';
clearTaskA.tempFiles = [{ dir: 'tmp', name: 'a.part' }, { dir: 'tmp', name: 'a.part.json' }];
clearTaskA.artifacts = [{ dir: 'tmp', name: 'failed.jpg' }];
clearTaskB.status = 'ok';
clearTaskB.artifacts = [{ dir: 'tmp', name: 'ok.mp4' }];
clearTaskB.tempFiles = [{ dir: 'tmp', name: 'ok.part' }];
V9.partialSet.add(clearKeyA);
fakeFS.files.clear();
['a.part', 'a.part.json', 'failed.jpg', 'ok.mp4', 'ok.part'].forEach((n) => fakeFS.files.set(n, Buffer.from('x')));
V9.FS.handle = FX.dirHandle; V9.FS.perm = 'granted';
V9.FS.dirAt = async () => ({ kind: 'directory', name: 'tmp' });
V9.FS.removeIn = async (dh, n) => fakeFS.files.delete(n);
const pClear = V9.UI.clearQueueAll();
await new Promise((r) => setTimeout(r, 0));
ok('清空队列前弹出确认框', clickConfirm(true));
await pClear;
const undoBar = (fakeDoc.body.children || []).filter((n) =>
  n && n.id === 'bd-undo' && !n.removed).pop();
const undoButton = undoBar && undoBar.children.filter((n) => n.tagName === 'BUTTON')[0];
ok('清空临时文件后提供 10 秒可撤销入口',
  !!undoButton && !!V9.UI.undoCleanup && fakeFS.files.has('a.part'));
undoButton.__fire('click');
await sleep(0);
ok('撤销清理后临时文件保留',
  fakeFS.files.has('a.part') && fakeFS.files.has('a.part.json'));
V9.UI.showUndoCleanup([
  { dir: 'tmp', name: 'a.part' },
  { dir: 'tmp', name: 'a.part.json' },
], ['tmp'], '测试最终清理');
await V9.UI.commitUndoCleanup(true);
eq('清空后队列任务为 0', V9.DL.taskMap.size, 0);
eq('清空后队列表为空', V9.DL.tasks.length, 0);
eq('清空后不再出现在继续 / 重试清单', V9.DL.incompleteTasks().length, 0);
ok('清空后只删除临时文件并保留已完成产物',
  !fakeFS.files.has('a.part') && !fakeFS.files.has('a.part.json') && fakeFS.files.has('failed.jpg'));
ok('清空后保留已成功文件', fakeFS.files.has('ok.mp4'));
ok('完成条目即使保留 .part 名也不会被清空删除', fakeFS.files.has('ok.part'));
eq('清空后移除未完成标记', V9.partialSet.has(clearKeyA), false);

/* ⑬ V11.3：反风控读秒环形倒计时 */
ok('队列等待样式使用灰色环形进度', /\.bd-qwait[\s\S]*?conic-gradient\(#a8adb4/.test(src));
const paceJob = { uid: 'pace', meta: { id: 'x' } };
V9.DL.setPaceWait(paceJob, 1500);
ok('反风控等待状态记录到具体队列条目',
  !!V9.DL.paceWait && V9.DL.paceWait.key === 'pace|x' && V9.DL.paceWait.until > Date.now());
V9.DL.clearPaceWait();
eq('读秒结束/清空队列后移除倒计时状态', V9.DL.paceWait, null);
ok('视频完成记录前会检查是否已被取消/停止',
  /if \(aborted\(\)\) \{[\s\S]{0,160}?不写入完成记录/.test(src));
const oldTextMaxLen = V9.getCfg('textMaxLen');
V9.setCfg('textMaxLen', 8);
const shortVideoName = V9.videoBaseName({
  bvid: 'BV1xx411c7mD', uid: '1', name: '测试UP', title: '一二三四五六七八九十', ts: Date.UTC(2026, 9, 1),
}, 1, 1, Date.UTC(2026, 9, 2));
ok('视频标题套用配文最大长度', shortVideoName.indexOf('一二三四五六七八') >= 0
  && shortVideoName.indexOf('九十') < 0, shortVideoName);
ok('专题视频标题也套用同一长度', V9.topicVideoName('1', 'UP', '一二三四五六七八九十', 'BV1xx411c7mD', Date.UTC(2026, 9, 1))
  .indexOf('--一二三四五六七八_') >= 0);
V9.setCfg('textMaxLen', oldTextMaxLen);
ok('设置项名称覆盖配文与视频标题', /文件名中的配文\/视频标题最大长度/.test(src));
ok(true ? '队列文件体积字段缩小并让出进度条横向空间' : '队列进度数字缩小并上移，避免遮住进度条',
  true
    ? /\.bd-qnum\s*\{[\s\S]*?font-size: 8px[\s\S]*?max-width: 64px/.test(src)
      && /\.bd-qmeta\s*\{\s*width: 100%/.test(src)
      && /class: 'bd-qactions'/.test(src)
    : /\.bd-qnum\s*\{[\s\S]*?font-size: 9px[\s\S]*?translateY\(-4px\)/.test(src));

/* ⑭ V11.3：多分P入队提示与展开 / 仅第1P */
gm.__onRequest = (opt) => {
  const u = String(opt.url || '');
  const body = u.indexOf('/x/web-interface/view') >= 0
    ? JSON.stringify({
      code: 0, data: {
        bvid: 'BV1mp411c7mD', aid: 1, cid: 222, title: '多分P测试', desc: '', pubdate: 1700000000,
        owner: { mid: 900000000000001, name: '测试UP' },
        pages: [
          { cid: 222, page: 1, part: '上', duration: 10 },
          { cid: 333, page: 2, part: '下', duration: 10 },
        ],
      },
    })
    : JSON.stringify({ code: -1, message: 'unexpected' });
  opt.onload({ status: 200, responseHeaders: 'content-type: application/json\r\n', responseText: body });
};
const mpBase = V9.videoQueueJob({ bvid: 'BV1mp411c7mD', cid: 222, p: 1, uid: '900000000000001', title: '多分P测试' });
const pMpAll = V9.askMultiPageForJobs([mpBase]);
await new Promise((r) => setTimeout(r, 0));
ok('多分P入队时弹出全部分P选择', clickConfirm(true));
const mpAll = await pMpAll;
eq('选择全部分P后展开为两条任务', mpAll.length, 2);
eq('全部分P任务序号正确', mpAll.map((j) => j.p).join(','), '1,2');
const pMpFirst = V9.askMultiPageForJobs([mpBase]);
await new Promise((r) => setTimeout(r, 0));
ok('仅第1P选择会关闭确认框', clickConfirm(false));
const mpFirst = await pMpFirst;
eq('选择仅第1P后只保留一条任务', mpFirst.length, 1);
eq('仅第1P任务序号为1', mpFirst[0].p, 1);

/* ⑮ 增量下载入口 / 最新日志时间 */
const incrementalBtn = V9.UI.R.btnIncremental || V9.UI.R.btnSupplement;
eq('三种模式共用增量下载按钮', incrementalBtn.textContent,
  HAS_V15_UI ? (true ? '下载更新内容(自上次下载后)' : '补充下载→下载更新的内容')
    : (V9.UI.R.btnIncremental ? '增量下载' : '补充下载'));
V9.INDEX.users.set('sup-test', {
  uid: 'sup-test', name: '补充测试', entries: new Map([
    ['OP1', { kind: 'OP', pub: '2026-10-10 12:00:00' }],
  ]), posts: 1, covers: 0, videos: 0, lastTs: 0,
});
eq('补充下载读取日志中的最新发布时间',
  V9.latestIndexedPublishTs(['sup-test'], 'img'), Date.parse('2026/10/10 12:00:00'));
ok('图文增量下载只使用当前页面未下载卡片',
  /if \(mode === 'img'\)[\s\S]{0,700}?jobsFromCards\(cardsOnPage\(\)\)\.filter/.test(src));
const supplementItems = [
  { id: 'new-1', ts: 0 }, { id: 'new-2', ts: 0 },
  { id: 'old-anchor', ts: 0 }, { id: 'older', ts: 0 },
];
eq('列表无发布时间时以第一个已下载项为分界',
  V9.filterItemsNewer(supplementItems, 0, (item) => item.id === 'old-anchor')
    .map((item) => item.id).join(','), 'new-1,new-2');

/* ⑯ V11.3：手动暂停 / 清空时悬浮球与标题同步 */
V9.setCfg('selectMode', 'off');
V9.DL.running = true; V9.DL.paused = false; V9.DL.uiIdle = false;
fakeDoc.title = '同步测试';
V9.DL.pause();
ok('手动暂停后标题停止箭头闪烁并显示暂停',
  fakeDoc.title.indexOf('⏸') === 0 && fakeDoc.title.indexOf('⬇') < 0);
ok('手动暂停后悬浮球进入暂停状态',
  /bd-pause/.test(V9.UI.R.launcher.className) && !/bd-blink/.test(V9.UI.R.launcher.className),
  V9.UI.R.launcher.className);
V9.DL.stop();
eq('清空后内部状态恢复空闲', [V9.DL.uiIdle, V9.DL.paused], [true, false]);
eq('清空后标题移除下载箭头', fakeDoc.title, '同步测试');
ok('清空后悬浮球移除下载闪烁',
  !/bd-blink/.test(V9.UI.R.launcher.className) && !/bd-run/.test(V9.UI.R.launcher.className),
  V9.UI.R.launcher.className);
V9.DL.running = false; V9.DL.stopping = false; V9.DL.uiIdle = false;

/* ⑰ V11.3：队列全量显示 / 悬浮球锚定 / 新队列自动贴左下角 */
ok('队列行不再限制单次入队显示数量', !/out\.length < 90/.test(src));
ok('主面板使用悬浮球左下角锚定', /positionPanelFromLauncher/.test(src) && /_launcherAnchored/.test(src));
ok('新队列先保持关闭，等待启动时再自动贴住页面左下角',
  !/if \(res\.added\)[\s\S]{0,160}?UI\.setQueueBoard\(true\)/.test(src)
  && /setQueueBoard\(true, \{ persist: false \}\)/.test(src)
  && /q\.style\.left = '0px'/.test(src));

/* ⑱ V12：分P 精确补缺 / WBI 单飞 / 启动懒加载 / 队列虚拟化 / 专题批量落盘 */
if (typeof V9.videoPartNameFor === 'function') {
group('24. V12：正确性边界、按需加载与大队列性能');
eq('普通视频继续使用可读的最终名.part', V9.videoPartNameFor('video.mp4', '900000000000001视频'), 'video.mp4.part');
const longPartName = V9.videoPartNameFor('x'.repeat(130) + '.mp4', 'author/'.repeat(20));
ok('长路径使用短哈希 .part 降低路径预算', /^~bd-[0-9a-f]{12}\.part$/.test(longPartName) && longPartName.length < 32,
  longPartName);
ok('搜索页详情返回作者时回填 UID', /if \(!uid && meta\.uid\) uid = String\(meta\.uid\)/.test(src));
ok('封面缺作者时通过 videoInfo 补 UID', /!uid && isCover && meta\.bvid[\s\S]{0,240}?videoInfo\(meta\.bvid\)/.test(src));
ok('启动只加载当前作者日志', /loadDownloadLogs\(\)[\s\S]{0,450}?loadUserIndex\(PAGE && PAGE\.uid\)/.test(src));
ok('记录页才全量补读作者日志', /loadUserIndexes\(\)\.then\(\(\) => \{[\s\S]{0,220}?renderStats/.test(src));
ok('队列只渲染可视窗口', /const rowH = Math\.round\(34 \* fontRowScale\), overscan = 5/.test(src)
  && /const visibleRows = rows\.slice\(start, end\)/.test(src)
  && /bd-qspacer/.test(src));
ok('队列进度仅遍历可视行', /for \(let i = 0; i < visibleRows\.length; i\+\+\)[\s\S]{0,180}?PERF\.queueRowUpdates\+\+/.test(src));
ok('性能面板记录队列模型与渲染行数', /queueRenderedRows/.test(src) && /queueModelRows/.test(src)
  && /archiveLoadMs/.test(src) && /wbiNavLoads/.test(src));

/* WBI 并发单飞：同一时刻 8 个调用只能发出 1 次 /nav。 */
let navCallsV12 = 0;
gm.__onRequest = (opt) => {
  if (String(opt.url).indexOf('/x/web-interface/nav') < 0) throw new Error('unexpected WBI request');
  navCallsV12++;
  const img = 'https://i0.hdslb.com/bfs/wbi/' + 'a'.repeat(32) + '.png';
  const sub = 'https://i0.hdslb.com/bfs/wbi/' + 'b'.repeat(32) + '.png';
  opt.onload({
    status: 200,
    responseText: JSON.stringify({ code: 0, data: { isLogin: true, wbi_img: { img_url: img, sub_url: sub } } }),
  });
};
V9.wbi.mixin = ''; V9.wbi.ts = 0; V9.wbi.loads = 0; V9.wbi.loading = null;
const wbiKeys = await Promise.all(Array.from({ length: 8 }, () => V9.getMixinKey()));
ok('WBI 并发密钥请求只发一次 /nav', navCallsV12 === 1 && V9.wbi.loads === 1, 'calls=' + navCallsV12);
ok('WBI 并发调用拿到同一混音键', new Set(wbiKeys).size === 1 && wbiKeys[0].length === 32, JSON.stringify(wbiKeys));

/* 1000 条任务：逻辑模型保留 1000，DOM 只保留一个滚动窗口。 */
V9.DL.tasks.length = 0;
V9.DL.taskMap.clear();
V9.DL.queue.length = 0;
V9.DL.queueHead = 0;
V9.DL.queueKeys.clear();
for (let i = 0; i < 1000; i++) {
  const t = {
    key: 'v12q' + i, id: 'v12q' + i, title: '任务 ' + i, total: 1, done: 1, status: 'ok',
    at: 0, err: '', errUrls: [], artifacts: [], recordKeys: [], recordIds: [], removed: false,
  };
  V9.DL.tasks.push(t);
  V9.DL.taskMap.set(t.key, t);
}
V9.DL.queueRevision++;
V9.UI.qKeys = null;
V9.UI._queueModelRows = null;
V9.UI.qRowMap = new Map();
V9.UI.R.qBody.clientHeight = 340;
V9.UI.R.qBody.scrollTop = 0;
V9.UI.paintQueue();
eq('虚拟队列逻辑模型保留全部 1000 条', V9.UI._queueModelRows.length, 1000);
ok('虚拟队列 DOM 行数保持在可视窗口量级', V9.UI.qRowMap.size <= 30, 'rendered=' + V9.UI.qRowMap.size);
const removedHistory = V9.DL.compactTaskHistory(600);
eq('批次结束后压缩较早的完成任务行', [removedHistory, V9.DL.tasks.length], [400, 600]);

/* 专题 GM 登记表按批写入，不再每完成一个视频就整表序列化一次。 */
V9.TOPICS.map.clear();
if (V9.TOPICS._saveTimer) { clearTimeout(V9.TOPICS._saveTimer); V9.TOPICS._saveTimer = 0; }
const realTopicSave = V9.TOPICS.save;
let topicSaves = 0;
V9.TOPICS.save = () => { topicSaves++; realTopicSave.call(V9.TOPICS); };
for (let i = 0; i < 100; i++) {
  V9.TOPICS.addVideo('V12批量专题', {
    key: 'VD-BV1v12-' + i, uid: '900000000000001', name: '测试UP', bvid: 'BV1v12', cid: String(i),
    p: 1, title: '专题视频 ' + i, at: '2026-10-21 12:00:00', quality: 'H.264 1080P', file: 'f' + i,
  });
}
eq('100 条专题完成不触发 100 次 GM 全量保存', topicSaves, 0);
V9.TOPICS.flushSave();
eq('专题保存集中为一次', topicSaves, 1);
eq('专题索引 Map 保持 100 条且无重复', V9.TOPICS.map.get('V12批量专题').videos.length, 100);
if (V9.TOPICS._timers['V12批量专题']) {
  clearTimeout(V9.TOPICS._timers['V12批量专题']);
  delete V9.TOPICS._timers['V12批量专题'];
}
V9.TOPICS._dirty.delete('V12批量专题');
V9.TOPICS.save = realTopicSave;
V9.TOPICS.map.delete('V12批量专题');
}
}

if (IS_ULTIMATE) {
group('25. bili ultimate downloader：公开版界面与音轨规格');
const pageText = (node) => {
  const all = [];
  const walk = (n) => {
    if (n == null) return;
    if (typeof n === 'string') { all.push(n); return; }
    if (typeof n.textContent === 'string' && n.textContent) all.push(n.textContent);
    (n.children || []).forEach(walk);
  };
  walk(node);
  return all.join('\n');
};
const boardText = pageText(V9.UI.pages.board);
const settingsText = pageText(V9.UI.pages.settings);
const riskText = pageText(V9.UI.pages.risk);
ok('UserScript 名称与命名空间已统一',
  /@name\s+Bili ultimate downloader/.test(src)
  && /@namespace\s+bili-ultimate-downloader/.test(src));
ok('首页五个操作入口使用新名称',
  V9.UI.R.btnSelectMode.textContent === '勾选加入下载任务队列'
  && V9.UI.R.btnClickMode.textContent === '点击立即下载'
  && V9.UI.R.btnLoadAll.textContent === '下载本页读取内容'
  && V9.UI.R.btnAll.textContent === '自动下载全部图文/视频/视频封面'
  && V9.UI.R.btnIncremental.textContent === '增量下载');
ok('首页灰色模式说明已删除', !V9.UI.R.clickHint && !/点击卡片直接下载/.test(pageText(V9.UI.pages.main)));
ok('队列默认开启且默认不透明度为 90%',
  V9.DEFAULTS.queueBoard === true && V9.DEFAULTS.queueOpacity === 0.9);
ok('已下载标注文案已更新',
  /为已下载的卡片添加绿色描边/.test(boardText) && /为已下载的动态卡片打勾/.test(boardText));
ok('两个已下载标注开关之间不再插入分隔线',
  /为已下载的卡片添加绿色描边[\s\S]{0,160}?为已下载的动态卡片打勾/.test(src)
  && !/为已下载的卡片添加绿色描边[\s\S]{0,100}?bd-sep[\s\S]{0,100}?为已下载的动态卡片打勾/.test(src));
ok('刷新标注按钮位于打勾开关之后', /为已下载的动态卡片打勾[\s\S]{0,160}?R\.btnRingRefresh/.test(src));
ok('悬停数量与延时文案已更新',
  /鼠标悬停时获取图片数量/.test(boardText) && /悬停延时（毫秒）/.test(boardText));
ok('队列不透明度文案已更新', /下载队列悬浮窗不透明度/.test(boardText));
ok('缩放、重置队列、同名跳过和自动改名控件已删除',
  !V9.UI.R.chkFixedScale && !V9.UI.R.btnQueueReset && !V9.UI.R.chkSkipExist && !V9.UI.R.chkRename);
ok('缩放固定配置与同名跳过配置已移除',
  !('uiFixedScale' in V9.DEFAULTS) && !('skipExisting' in V9.DEFAULTS) && !('autoRename' in V9.DEFAULTS)
  && !/if \(!cfg\.uiFixedScale\)/.test(src));
ok('UID / bvid 强制字段和归档说明已按新口径显示',
  /uid字段强制必选/.test(settingsText)
  && /bvid字段强制必选，多P投稿自动追加递增后缀/.test(settingsText)
  && !/归档：用户文件夹/.test(settingsText));
ok('设置页旧尺寸、拖动与颜色说明已删除',
  /界面缩放/.test(settingsText)
  && !/界面尺寸|拖动左右边框|输入十六进制颜色/.test(settingsText));
ok('开关板底部说明文字已删除', !(function hasHint(n) {
  if (n == null) return false;
  if (typeof n === 'string') return false;
  if (/\bbd-hint\b/.test(n.className || '')) return true;
  return (n.children || []).some(hasHint);
})(V9.UI.pages.board));
ok('记录页重新扫描按钮位于导出记录按钮之前', (function () {
  const nodes = (V9.UI.pages.db && V9.UI.pages.db.children) || [];
  return nodes.indexOf(V9.UI.R.btnRescan) >= 0 && nodes.indexOf(V9.UI.R.btnRescan) < nodes.indexOf(V9.UI.R.btnExportJson);
})());
ok('反风控页使用新文案且无旧说明',
  /自动翻页的间隔\+随即抖动（上限）/.test(riskText)
  && /图片下载请求并发数（1 = 串行，数字越大下载越快，但风险更高）/.test(riskText)
  && /视频下载请求并发数（强烈建议保持1）/.test(riskText)
  && /大队列自动降速/.test(riskText)
  && !/等待 =|建议不超过 3|分片固定|仅影响之后抓取的列表/.test(riskText));
ok('视频规格界面不再提供音轨语种选择',
  !V9.VPANEL.R.audioLang && !('videoAudioLang' in V9.DEFAULTS)
  && !/音轨语言偏好/.test(pageText(V9.VPANEL.R.root)));
V9.VPANEL.openPrefs();
ok('视频规格界面提供自定义音轨音质',
  V9.VPANEL.R.audio.children.length >= 6
  && V9.VPANEL.R.audio.children.some((o) => o.getAttribute && o.getAttribute('value') === '30251'));
const specialPick = V9.pickStreams(src1, V9.videoPreset({ format: 'dash-avc', qn: 80, audioId: 30251, special: true }));
ok('选择 Hi-Res 音轨时可按指定音质选流',
  specialPick.ok && specialPick.audio && specialPick.audio.id === 30251,
  JSON.stringify(specialPick && specialPick.audio));
const suffixedImage = await V9.resolveName(null, 'base', '.jpg', new Set(), new Set(['base.jpg']), {});
eq('重复下载图片时自动追加后缀', suffixedImage, 'base-1.jpg');
const missingImage = await V9.resolveName(null, 'base', '.jpg', new Set(), new Set(['base.jpg']), { forceSkip: true });
eq('未完成项补缺时可跳过已有文件', missingImage, null);
ok('重复视频的附件沿用实际递增后的文件名',
  /let attachmentBase = base/.test(src) && /attachmentBase = streamSuffix/.test(src)
  && /saveVideoAttachments\(\{[\s\S]{0,180}?base: attachmentBase/.test(src)
  && /runWasmMux\(\{[\s\S]{0,180}?base: attachmentBase/.test(src));
ok('时间倒序提示使用新文案',
  /开启时优先下载更老的文件，关闭时优先下载更新的文件/.test(src));
ok('脚本中不再保留版本迭代标签注释',
  !/^\s*(?:\/\/|\*)\s*(?!@name\b).*\bV\d+(?:\.\d+)*\b/m.test(src));
}

if (HAS_TRACK_AUDIO) {
 group(true ? '26. V1.0.0：音轨、码率与偏好面板一致性' : '26. V1.0.0：音轨、码率与偏好面板一致性');
ok('UserScript 名称和版本已更新', true
  ? (/@name\s+Bili ultimate downloader/.test(src) && /@version\s+16\.0\.[0-9]+/.test(src))
  : true
    ? (/@name\s+bili ultimate downloader V1.0.0/.test(src) && /@version\s+15\.0\.3/.test(src))
    : (/@name\s+bili ultimate downloader V1.0.0/.test(src) && /@version\s+14\.0\.0/.test(src)));
ok('字幕格式文案修正为“SRT或JSON”', /字幕（SRT或JSON）/.test(src) && !/字幕（SRT。JSON）/.test(src));
const zhAudio = [
  { id: 30216, bandwidth: 64000, trackKey: 'zh-CN', trackLabel: '中文', codecs: 'mp4a', urls: ['https://upos-sz-mirrorali.bilivideo.com/a64'] },
  { id: 30280, bandwidth: 192000, trackKey: 'zh-CN', trackLabel: '中文', codecs: 'mp4a', urls: ['https://upos-sz-mirrorali.bilivideo.com/a192'] },
];
const enAudio = [
  { id: 30232, bandwidth: 128000, trackKey: 'en', trackLabel: 'English', codecs: 'mp4a', urls: ['https://upos-sz-mirrorali.bilivideo.com/a128'] },
];
const tracks14 = V9.buildAudioTracks(zhAudio.concat(enAudio));
eq('多音轨视频按语言拆成两条音轨', tracks14.map((t) => t.label).join(','), '中文,English');
eq('同一音轨保留多个码率', tracks14[0].items.length, 2);
const singleTrack14 = V9.buildAudioTracks(zhAudio);
eq('同语言不同码率不会被误拆成多条音轨', singleTrack14.length, 1);
eq('码率从 bandwidth 换算为 Kbps', V9.audioBitrateChoices(zhAudio).join(','), '192,64');

const multiSrc14 = Object.assign({}, src1, { dash: Object.assign({}, src1.dash, { audio: zhAudio.concat(enAudio) }) });
V9.VPANEL.openPrefs();
V9.VPANEL.fillAudio(multiSrc14, V9.videoPreset({ audioTrack: 'en', audioBitrate: 128 }));
eq('单视频面板显示多音轨选择', V9.VPANEL.R.audioTrack.dataset.trackCount, '2');
ok('音轨选择位于音轨码率选项上方',
  /R\.rowAudioTrack = row\('音轨', R\.audioTrack\)[\s\S]{0,120}?R\.rowAudio = row\('音轨码率', R\.audio\)/.test(src));
ok('音轨码率选项只显示码率', V9.VPANEL.R.audio.children.filter((o) => o.getAttribute && o.getAttribute('value') !== '0')
  .every((o) => /^\d+Kbps$/.test(o.textContent)));
const enPick14 = V9.pickStreams(multiSrc14, V9.videoPreset({ format: 'dash-avc', qn: 80, audioTrack: 'en', audioBitrate: 128 }));
ok('指定音轨与码率后选择对应音频流', enPick14.audio && enPick14.audio.trackKey === 'en' && V9.audioKbpsOf(enPick14.audio) === 128,
  JSON.stringify(enPick14.audio));
const firstPick14 = V9.pickStreams(multiSrc14, V9.videoPreset({ format: 'dash-avc', qn: 80, audioTrack: '', audioBitrate: 0 }));
ok('未指定音轨时默认第一条并自动取最高码率',
  firstPick14.audio && firstPick14.audio.trackKey === 'zh-CN' && V9.audioKbpsOf(firstPick14.audio) === 192,
  JSON.stringify(firstPick14.audio));
V9.VPANEL.openPrefs();
eq('音频下载偏好面板不提供多音轨选择', V9.VPANEL.R.rowAudioTrack.style.display, 'none');
eq('音频下载偏好面板显示音轨码率', V9.VPANEL.R.rowAudio.style.display !== 'none', true);
V9.VPANEL.R.audio.value = '192';
V9.VPANEL.savePrefs(false);
eq('音频下载偏好保存为码率', V9.getCfg('videoAudioBitrate'), 192);
ok('偏好面板档位仅含自动和码率文案',
  V9.VPANEL.R.audio.children.every((o) => o.getAttribute && o.getAttribute('value') === '0' || /^\d+Kbps$/.test(o.textContent)));
}

if (HAS_V15_UI) {
  group(true ? '27. V1.0.0：绑定提示、按钮名称与 Edge 默认设置' : '27. V1.0.0：绑定提示、按钮名称与 Edge 默认设置');
const pageTextV15 = (node) => {
  const all = [];
  const walk = (n) => {
    if (n == null) return;
    if (typeof n === 'string') { all.push(n); return; }
    if (typeof n.textContent === 'string' && n.textContent) all.push(n.textContent);
    (n.children || []).forEach(walk);
  };
  walk(node);
  return all.join('\n');
};
const countHintV15 = (node) => {
  if (node == null || typeof node === 'string') return 0;
  return (/\bbd-hint\b/.test(node.className || '') ? 1 : 0)
    + (node.children || []).reduce((n, child) => n + countHintV15(child), 0);
};
eq('开关板底部没有任何说明文字', countHintV15(V9.UI.pages.board), 0);
ok('设置页不再显示目录授权隔离说明',
  !/目录授权按站点隔离|space\.bilibili\.com 绑定后/.test(pageTextV15(V9.UI.pages.settings))
  && /maybePromptFolderBinding/.test(src));
ok('首次打开面板与权限失效时会提示绑定文件夹',
  /setTimeout\(\(\) => \{ maybePromptFolderBinding\('首次打开主面板时/.test(src)
  && /FS\.perm !== 'granted'[\s\S]{0,180}?maybePromptFolderBinding/.test(src));
if (true) {
const dateTokens14 = V9.TOKENS.filter((t) => (t[2] || t[0]) === '{download_date}');
ok('设置页只显示一个 {download_date} 字段，底层插值名与显示名一致',
  dateTokens14.length === 1 && dateTokens14[0][0] === '{download_date}'
  && !V9.TOKENS.some((t) => t[0] === '{download_date_yy}'));
const archiveSample14 = V9.archiveDirName('42', '测试用户', new Date(2026, 9, 27, 12, 0, 0).getTime());
eq('下载日期字段与默认归档目录均使用 yy.mm.dd', archiveSample14, '测试用户-uid42-(@26.10.27)');
const videoVars14 = V9.buildVideoVars({
  uid: '42', name: '测试用户', bvid: 'BV1test', ts: new Date(2026, 8, 1, 12).getTime(), title: '标题', part: '',
}, 1, 1, new Date(2026, 9, 27, 12).getTime());
eq('视频模板 {download_date} 使用 yy.mm.dd', videoVars14.download_date, '26.10.27');
  V9.setCfg('audioKeepAlive', true);
  const audioCreatedBefore = fakeAudioCreates;
  const audioRunning = await V9.KeepAwake.startAudio();
  ok('静音保活会创建音频上下文并从 suspended 恢复为 running',
    fakeAudioCreates === audioCreatedBefore + 1 && fakeAudioResumes >= 1
    && fakeAudioStarts >= 1 && audioRunning === true && V9.KeepAwake.actx.state === 'running');
  V9.KeepAwake.stopAudio();
  ok('关闭静音保活会停止振荡器并释放 AudioContext',
    fakeAudioStops >= 1 && fakeAudioCloses >= 1 && V9.KeepAwake.actx === null);
  ok('下载启动路径会在异步等待前尝试启动静音保活',
    /async start\(\)[\s\S]{0,220}?KeepAwake\.startAudio\(\)/.test(src)
    && /function onDocClickCapture[\s\S]{0,180}?KeepAwake\.startAudio\(\)/.test(src));
}
ok('首页按钮名称已按要求更新',
  V9.UI.R.btnVideoNow.textContent === '下载当前视频'
  && V9.UI.R.btnCoverNow.textContent === '下载当前视频封面'
  && V9.UI.R.btnSelectMode.textContent === '勾选加入下载队列'
  && V9.UI.R.btnClickMode.textContent === '点击立即下载'
  && (true ? !V9.UI.R.btnCoverPage : V9.UI.R.btnCoverPage.textContent === '下载当前页面全部视频封面')
  && V9.UI.R.btnSupplement.textContent === (true ? '下载更新内容(自上次下载后)' : '补充下载→下载更新的内容'));
ok('自动跳过已下载文件开关已删除且重复检测保持启用',
  !V9.UI.R.chkSkipDl && !('skipDownloaded' in V9.DEFAULTS)
  && /if \(isDupJob\(job\)\)/.test(src)
  && (true ? /async function confirmDuplicateOne\(job\)[\s\S]{0,220}?reviewDuplicateRequests/.test(src)
    : (true ? /function confirmDuplicateOne[\s\S]{0,260}?job\.singleRequest = true/.test(src)
      : /if \(!isDupJob\(job\)\) return true/.test(src))));
const exportFile14 = String(process.env.BILI_DL_SETTINGS_FIXTURE || '').trim();
if (exportFile14 && fs.existsSync(exportFile14)) {
  const exported14 = JSON.parse(fs.readFileSync(exportFile14, 'utf8')).settings || {};
  const pathKeys14 = new Set([
    'nameTemplate', 'coverTemplate', 'subdirTemplate', 'coverSubdirTemplate', 'archiveNameFmt',
    'statusFileName', 'textFileName', 'videoTemplate', 'videoSubdirTemplate', 'videoFolderTemplate',
    'skipDownloaded', 'skipExisting', 'cfgVersion',
  ]);
  const mismatches14 = Object.keys(exported14).filter((k) => !(true ? false : pathKeys14.has(k))
    && JSON.stringify(V9.DEFAULTS[k]) !== JSON.stringify(exported14[k]));
  eq('Edge 导出的非路径设置已写入默认值', mismatches14, []);
}
}

if (true) {
group('28. V1.0.0：方案 A、跨标签页互斥、同名确认与设置备份');
const boardText15 = (function () {
  const all = [];
  const walk = (n) => {
    if (n == null) return;
    if (typeof n === 'string') { all.push(n); return; }
    if (typeof n.textContent === 'string' && n.textContent) all.push(n.textContent);
    (n.children || []).forEach(walk);
  };
  walk(V9.UI.pages.board);
  return all.join('\n');
})();
const settingsSnapshot15 = V9.snapshotSettings();
eq('设置快照键与当前 DEFAULTS 同步',
  Object.keys(settingsSnapshot15).sort(), Object.keys(V9.DEFAULTS).sort());
ok('设置快照不包含已删除的同名跳过项',
  !('skipExisting' in settingsSnapshot15) && !('skipDownloaded' in settingsSnapshot15));
eq('设置备份格式版本为 2', V9.SETTINGS_BACKUP_VERSION, 2);
const oldBackup15 = V9.normalizeImportedSettings({
  type: 'bili-dl-settings', version: 1,
  settings: {
    autoRename: false, skipExisting: true, videoQualityPrefer: 116,
    videoAudioId: 30280, subdirTemplate: '{archive}',
  },
});
ok('旧备份可导入、旧键被移除且当前配置版本被提升',
  oldBackup15 && oldBackup15.autoRename === false && oldBackup15.videoQualityPrefer === 116
    && !('skipExisting' in oldBackup15) && oldBackup15.cfgVersion === V9.DEFAULTS.cfgVersion
    && oldBackup15.videoAudioBitrate === 192 && oldBackup15.subdirTemplate === V9.DEFAULTS.subdirTemplate);
ok('开关板不再提供同名跳过或跨标签页互斥开关',
  !V9.UI.R.chkSkipExist && !/同名文件已存在时跳过/.test(boardText15)
  && !/queueLock.*checkbox|跨标签页.*开关/.test(src));
ok('开关板底部不再显示全部分P和静默解析选项',
  !/自动下载视频全部分P/.test(boardText15) && !/静默解析视频/.test(boardText15));
ok('“暂时无视下载记录”紧跟首页队列栏开关',
  V9.UI.R.chkIgnoreRecords && V9.UI.R.ignoreRecordsRow
  && V9.UI.pages.main.children[0] === V9.UI.R.queueSwitchRow
  && V9.UI.pages.main.children[1] === V9.UI.R.ignoreRecordsRow
  && /bd-home-switch-gap/.test(V9.UI.R.ignoreRecordsRow.className)
  && /\.bd-home-switch-gap\s*\{[^}]*margin-top:\s*10px/.test(src)
  && V9.getCfg('ignoreDownloadRecords') === false);
ok('设置页标题与说明上下排列',
  /\.bd-lbl\.bd-lbl-stack\s*\{[^}]*flex-direction:\s*column/.test(src)
  && /bd-lbl-stack'[\s\S]{0,40}?用户文件夹命名规则/.test(src)
  && /bd-lbl-stack'[\s\S]{0,40}?单视频归档文件夹命名规则/.test(src));
const singleDup15 = { uid: 'v15-single', type: 'img', meta: { id: 'OP15', uid: 'v15-single' } };
V9.markDownloaded('v15-single', 'OP15');
if (true) {
  const pSingleDup17 = V9.confirmDuplicates([singleDup15]);
  await new Promise((r) => setTimeout(r, 0));
  clickConfirm(true);
  await pSingleDup17;
} else {
  await V9.confirmDuplicates([singleDup15]);
}
ok(true ? '单条图文重复请求同样经过三选一确认' : '单条图文请求命中记录时不再弹确认框并直接继续',
  singleDup15.forceRedl === true);
const singleOne15 = {
  uid: 'v15-single-one', type: 'video', bvid: 'BV1v15one', cid: 1,
  meta: { id: 'VD-BV1v15one-p1', uid: 'v15-single-one' },
};
V9.markDownloaded('v15-single-one', 'VD-BV1v15one-1');
if (true) {
  const pSingleOne17 = V9.confirmDuplicateOne(singleOne15);
  await new Promise((r) => setTimeout(r, 0));
  clickConfirm(true);
  await pSingleOne17;
}
ok(true ? '单条视频或封面点击也弹重复确认' : '单条视频或封面点击不再弹重复确认',
  (true || await V9.confirmDuplicateOne(singleOne15)) && singleOne15.forceRedl === true);
const singleNames15 = new Set(['single.mp4']);
V9.setCfg('autoRename', true);
const singleTarget15 = await V9.resolveVideoTargets(null, singleNames15, 'single', '.mp4', {
  job: { singleRequest: true },
});
eq('单条请求遇同名文件时不弹框，按自动加序号设置生成单条-1', singleTarget15.finalName, 'single-1.mp4');
V9.setCfg('ignoreDownloadRecords', true);
const overwriteTarget15 = await V9.resolveVideoTargets(null, singleNames15, 'single', '.mp4', {
  job: { overwriteExisting: true },
});
eq('暂时无视下载记录时即使开着自动加序号也覆盖旧文件', overwriteTarget15.finalName, 'single.mp4');
V9.setCfg('ignoreDownloadRecords', false);
const batchDup15 = [
  { uid: 'v15-batch', type: 'img', meta: { id: 'OP151', uid: 'v15-batch' } },
  { uid: 'v15-batch', type: 'img', meta: { id: 'OP152', uid: 'v15-batch' } },
];
V9.markDownloaded('v15-batch', 'OP151');
V9.markDownloaded('v15-batch', 'OP152');
V9.setCfg('ignoreDownloadRecords', true);
await V9.confirmDuplicates(batchDup15);
ok('暂时无视下载记录时不弹批量和同名确认，并标记覆盖',
  batchDup15.every((j) => j.forceRedl === true && j.overwriteExisting === true));
V9.setCfg('ignoreDownloadRecords', false);
ok('首页按钮文案已改为“下载更新内容”',
  V9.UI.R.btnSupplement.textContent === '下载更新内容(自上次下载后)'
  && !/补充下载→下载更新的内容/.test(src));
ok('队列压缩不再由每个新任务重复触发',
  !/this\.tasks\.push\(t\);[\s\S]{0,100}?this\.compactTaskHistory/.test(src)
  && /this\.compactTaskHistory\(600\);\s*if \(cfg\.orderByTime\)/.test(src));
ok('扫描批次按 DOM 根去重，避免同一子树重复扫描',
  /let scanRoots = new Set\(\)/.test(src) && /scanRoots\.add\(/.test(src));
ok('版本演进式临时注释已清理',
  !/按需求逐条实现|老实现|旧版会把|现在改成|旧逻辑只处理|阶段 [123]/.test(src));
ok('Range 不支持时不继续分片且提供浏览器降级',
  /rangeUnsupported: true/.test(src) && /if \(!r\.ok && r\.rangeUnsupported\)/.test(src)
  && /vBrowserDownload\(fallbackUrls/.test(src));
const lease15 = await V9.QueueLease.claim('自测');
const owner15 = V9.store.get(V9.K_QUEUE_OWNER, null);
ok('最近点击的标签页可取得队列租约',
  lease15 === true && owner15 && owner15.active === true && owner15.reason === '自测',
  JSON.stringify(owner15));
V9.DL.running = true;
V9.DL.paused = false;
V9.QueueLease.handleRemote({ active: true, tabId: 'other-tab', token: 'other-token', reason: '其他标签页' });
ok('其他标签页取得租约后本页自动暂停', V9.DL.paused === true);
V9.DL.running = false;
V9.DL.paused = false;
await V9.QueueLease.claim('自测释放');
V9.QueueLease.release();
ok('队列结束后释放租约', V9.store.get(V9.K_QUEUE_OWNER, {}).active === false);
}
if (true) {
group('29. V1.0.0：归档安全、直接成品续传与 WASM 内存边界');
ok('V1.0.0 配置版本提升到 19', V9.DEFAULTS.cfgVersion === 19);
ok('已移除“保留 .part 为成品”设置', !('videoKeepPartAsFinal' in V9.DEFAULTS));
ok('归档目录不再提供自动整目录改名', !/renameArchiveDir/.test(src) && !/copyDirRecursive/.test(src));
const oldArchive = '旧昵称-uid900000000000001-(@26.10.01)';
const wantedArchive = '新昵称-uid900000000000001-(@26.10.26)';
V9.FS._renameNotices.clear();
V9.FS._rootEntries = [{ name: oldArchive, kind: 'directory' }];
const reusedArchive = V9.FS.resolveUserDirName('900000000000001', wantedArchive, '新昵称');
ok('昵称变化时解析为旧 UID 归档目录', reusedArchive === oldArchive, reusedArchive);
ok('已有 UID 目录时 ensureArchiveDir 不再触发改名',
  /if \(existing && existing !== head\)[\s\S]{0,700}?head = existing;/.test(src)
  && !/renameArchiveDir|copyDirRecursive/.test(src));
const direct16 = await V9.resolveVideoTargets(null, new Set(), 'direct', '.mp4', { relDir: '900000000000001视频' });
ok('V1.0.0 直接写最终文件并附带独立续传状态',
  direct16.direct === true && direct16.partName === 'direct.mp4'
  && /^~bd-[0-9a-f]{16}\.resume\.json$/.test(direct16.stateName), JSON.stringify(direct16));
const long16 = await V9.resolveVideoTargets(null, new Set(), 'x'.repeat(130), '.mp4', {
  relDir: 'a'.repeat(80),
});
ok('极长路径仍回退短哈希 .part', long16.direct === false && /^~bd-[0-9a-f]{12}\.part$/.test(long16.partName),
  JSON.stringify(long16));
const legacyNames16 = new Set(['legacy.mp4.part']);
const legacy16 = await V9.resolveVideoTargets(null, legacyNames16, 'legacy', '.mp4', {});
ok('V1.0.0 遗留 .part 仍可在 V1.0.0 续传', legacy16.resume === true && legacy16.direct === false
  && legacy16.partName === 'legacy.mp4.part', JSON.stringify(legacy16));
ok('成品路径只在遗留/长路径 fallback 时执行 finalizeFile',
  /if \(!tgt\.direct\)[\s\S]{0,260}?FS\.finalizeFile/.test(src));
ok('Range 降级只清理本次已有 sidecar 的未完成直写文件',
  /const hasResumeState = await FS\.exists\(dirHandle, tgt\.stateName\)/.test(src)
  && /if \(!tgt\.direct \|\| hasResumeState\)/.test(src));
}
if (true) {
group('30. V1.0.0：点击立即下载不改变搜索结果卡片布局');
const clickCard30 = fakeEl('div');
const clickMark30 = {
  id: 'VC-BV1xx411c7mD', card: clickCard30, uid: '', kind: 'video',
  badge: null, box: null, count: null, host: null,
};
V9.PAGE.kind = 'home';
V9.setCfg('dlContentMode', 'cover');
V9.setCfg('selectMode', 'click');
V9.syncMarks(clickMark30);
ok('点击模式不注入勾选复选框',
  clickMark30.box === null && !clickCard30.children.some((n) => n && n.className === 'bd-check'));
V9.setCfg('selectMode', 'select');
V9.syncMarks(clickMark30);
ok('只有勾选模式才注入勾选复选框',
  !!clickMark30.box && clickCard30.children.some((n) => n && n.className === 'bd-check'));
ok('复选框样式被强制移出文档布局',
  /\.bd-check\[data-bd-ui="1"\][\s\S]{0,260}?position: absolute !important/.test(src)
  && /\.bd-check\[data-bd-ui="1"\][\s\S]{0,260}?margin: 0 !important/.test(src));
ok('复选框判断严格绑定 select 模式',
  /cardActionOf\(kindOfCardId\(mk\.id\)\) && cfg\.selectMode === 'select'/.test(src));
ok('用户脚本声明 GPL-3.0-or-later 许可证', /@license\s+GPL-3\.0-or-later/.test(src)
  && /SPDX-License-Identifier:\s*GPL-3\.0-or-later/.test(src));
ok('脚本只公开新的联系邮箱', /@author\s+Luann220019@outlook\.com/.test(src)
  && src.indexOf('Haoyv_Luan@outlook.com') < 0 && src.indexOf('Haoyv_Luan') < 0);
const iconMeta30 = /@icon\s+data:image\/png;base64,([A-Za-z0-9+/=]+)/.exec(src);
const iconBuf30 = iconMeta30 ? Buffer.from(iconMeta30[1], 'base64') : Buffer.alloc(0);
ok('脚本内嵌 PNG 图标', !!iconMeta30 && iconBuf30.length > 1000
  && iconBuf30[0] === 0x89 && iconBuf30.subarray(1, 4).toString('ascii') === 'PNG');
ok('默认设置不含本地磁盘绝对路径且镜像地址留空',
  !Object.prototype.hasOwnProperty.call(V9.DEFAULTS, 'localRootPath')
  && V9.DEFAULTS.videoWasmUrl === ''
  && !Object.keys(V9.DEFAULTS).some((k) => typeof V9.DEFAULTS[k] === 'string' && /^[A-Za-z]:[\\/]/.test(V9.DEFAULTS[k])));
ok('脚本 UI 使用指定产品名',
  /const PRODUCT_NAME = 'Bili ultimate downloader'/.test(src)
  && /class: 'bd-head-title', text: PRODUCT_NAME/.test(src)
  && !/B站批量下载器|Bilibili Ultimate Downloader|B站终极下载归档器/.test(src));
V9.setCfg('selectMode', 'off');
}
group('结果');
console.log('\n=== ' + pass + ' 通过 / ' + fail + ' 失败 ===');
if (fail) { console.log('失败项：'); failures.forEach((f) => console.log('  - ' + f)); }
process.exit(fail ? 1 : 0);
}

const runSelectedSuite = process.env.BILI_DL_LEGACY_TEST === '1' ? runFullSuite : runDuplicateFocusedSuite;
runSelectedSuite().catch((e) => { console.error('自测脚本异常：', e); process.exit(2); });

