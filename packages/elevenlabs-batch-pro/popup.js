document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. 基础工具与 UI 元素定义
  // ==========================================
  const getEl = (id) => document.getElementById(id);
  let showProblemKeysOnly = false;

  // 集中定义 UI 元素，使用安全获取方式
  const ui = {
    // 顶部与弹窗
    themeBtn: getEl('themeToggle'),
    settingsBtn: getEl('openSettingsBtn'),
    settingsModal: getEl('settingsModal'),
    closeSettingsBtn: getEl('closeSettingsBtn'),

    // 错误弹窗
    errorModal: getEl('errorModal'),
    errorMsg: getEl('errorMessage'),
    closeErrorBtn: getEl('closeErrorBtn'),
    confirmErrorBtn: getEl('confirmErrorBtn'),

    // 侧边栏 - 引擎切换 & Gemini / 微软 Edge 控制
    ttsEngineTabs: getEl('ttsEngineTabs'),
    geminiEnginePanel: getEl('geminiEnginePanel'),
    geminiKeyCountBadge: getEl('geminiKeyCountBadge'),
    toggleGeminiKeysBtn: getEl('toggleGeminiKeysBtn'),
    geminiKeyDrawer: getEl('geminiKeyDrawer'),
    geminiKeysInput: getEl('geminiKeysInput'),
    saveGeminiKeysBtn: getEl('saveGeminiKeysBtn'),
    testGeminiKeysBtn: getEl('testGeminiKeysBtn'),
    geminiKeyTestStatus: getEl('geminiKeyTestStatus'),
    geminiModelSelect: getEl('geminiModelSelect'),
    geminiCategorySelect: getEl('geminiCategorySelect'),
    geminiStyleSelect: getEl('geminiStyleSelect'),
    geminiCustomPrompt: getEl('geminiCustomPrompt'),
    edgeEnginePanel: getEl('edgeEnginePanel'),
    edgeVoiceCountBadge: getEl('edgeVoiceCountBadge'),
    edgeLocaleSelect: getEl('edgeLocaleSelect'),
    edgeRate: getEl('edgeRate'),
    edgePitch: getEl('edgePitch'),
    valEdgeRate: getEl('valEdgeRate'),
    valEdgePitch: getEl('valEdgePitch'),
    freeKeyEnginePanel: getEl('freeKeyEnginePanel'),
    freeKeyProviderBadge: getEl('freeKeyProviderBadge'),
    freeKeyCountBadge: getEl('freeKeyCountBadge'),
    toggleFreeKeysBtn: getEl('toggleFreeKeysBtn'),
    freeKeyProviderSelect: getEl('freeKeyProviderSelect'),
    freeKeyDrawer: getEl('freeKeyDrawer'),
    freeKeySignupLink: getEl('freeKeySignupLink'),
    freeKeyHint: getEl('freeKeyHint'),
    freeKeysInput: getEl('freeKeysInput'),
    saveFreeKeysBtn: getEl('saveFreeKeysBtn'),
    testFreeKeysBtn: getEl('testFreeKeysBtn'),
    freeKeyTestStatus: getEl('freeKeyTestStatus'),
    freeKeyModelField: getEl('freeKeyModelField'),
    freeKeyModelSelect: getEl('freeKeyModelSelect'),
    freeKeyLocaleField: getEl('freeKeyLocaleField'),
    freeKeyLocaleSelect: getEl('freeKeyLocaleSelect'),
    freeKeySpeedField: getEl('freeKeySpeedField'),
    deepgramSpeed: getEl('deepgramSpeed'),
    valDeepgramSpeed: getEl('valDeepgramSpeed'),
    exportSrtToggle: getEl('exportSrtToggle'),

    // 侧边栏 - 账号
    statusDot: document.querySelector('.status-dot'),
    aliasDisplay: getEl('currentAliasDisplay'),
    quotaDisplay: getEl('poolQuota'),
    poolApiCount: getEl('poolApiCount'),
    accountCard: getEl('accountCard'),
    accountDropdown: getEl('quickSwitchDropdown'),
    quickKeyInput: getEl('quickKeyInput'),
    quickKeyBtn: getEl('quickKeySubmitBtn'),

    // 侧边栏 - 控制
    voice: getEl('voiceSelect'),
    customVoiceId: getEl('customVoiceId'),
    checkVoiceIdBtn: getEl('checkVoiceIdBtn'),
    refresh: getEl('refreshVoices'),
    multiVoiceToggle: getEl('multiVoiceToggle'),
    multiVoicePanel: getEl('multiVoicePanel'),
    multiVoiceList: getEl('multiVoiceList'),
    multiVoiceSummary: getEl('multiVoiceSummary'),
    multiVoiceSelectAllBtn: getEl('multiVoiceSelectAllBtn'),
    multiVoiceClearBtn: getEl('multiVoiceClearBtn'),
    multiVoiceSyncCurBtn: getEl('multiVoiceSyncCurBtn'),
    autoVoiceSubfolder: getEl('autoVoiceSubfolder'),
    includeVoiceInName: getEl('includeVoiceInName'),
    hideSingleApiVoices: getEl('hideSingleApiVoices'),
    model: getEl('modelSelect'),
    refreshModels: getEl('refreshModels'),
    format: getEl('formatSelect'), 

    // 侧边栏 - 参数
    stab: getEl('stability'),
    sim: getEl('similarity'),
    style: getEl('style'),
    boost: getEl('speakerBoost'),
    speed: getEl('speed'),
    v3Stab: getEl('v3Stability'),
    valStab: getEl('valStab'),
    valSim: getEl('valSim'),
    valStyle: getEl('valStyle'),
    valSpeed: getEl('valSpeed'),
    v2Area: getEl('v2-specifics'),
    stabilityArea: getEl('stability-control'),
    similarityArea: getEl('similarity-control'),
    speedArea: getEl('speed-control'),
    styleArea: getEl('style-control'),
    boostArea: getEl('speaker-boost-control'),
    v3Area: getEl('v3-stability-control'),
    autoSplit3Min: getEl('autoSplit3Min'),
    autoDelete: getEl('autoDelete'),

    // 路径与内容区
    baseFolderInput: getEl('baseFolderInput'),
    quickFolder: getEl('quickFolderInput'),
    pickLocalFolderBtn: getEl('pickLocalFolderBtn'),
    unlinkLocalFolderBtn: getEl('unlinkLocalFolderBtn'),
    continueFolderSeq: getEl('continueFolderSeq'),
    folderSeqHint: getEl('folderSeqHint'),
    openFolder: getEl('quickOpenFolderBtn'),
    container: getEl('listContainer'), // 核心容器
    addBtn: getEl('addCardBtn'),
    clearBtn: getEl('clearAllBtn'),
    splitLongBtn: getEl('splitLongBtn'),
    copySheetBtn: getEl('copySheetBtn'),
    genBtn: getEl('generateBtn'),
    totalChars: getEl('totalCharsDisplay'),
    totalDuration: getEl('totalDurationDisplay'),
    remainChars: getEl('remainingDisplay'),
    statusBar: getEl('status'),

    // 设置与 Key 管理
    apiKeyCategoryTabs: getEl('apiKeyCategoryTabs'),
    elKeyTabCount: getEl('elKeyTabCount'),
    geminiKeyTabCount: getEl('geminiKeyTabCount'),
    freeKeyTabCount: getEl('freeKeyTabCount'),
    elevenlabsKeyManagerPane: getEl('elevenlabsKeyManagerPane'),
    geminiKeyManagerPane: getEl('geminiKeyManagerPane'),
    freeKeyManagerPane: getEl('freeKeyManagerPane'),
    freeKeySubTabs: getEl('freeKeySubTabs'),
    speechifyKeySubCount: getEl('speechifyKeySubCount'),
    inworldKeySubCount: getEl('inworldKeySubCount'),
    deepgramKeySubCount: getEl('deepgramKeySubCount'),
    freeKeySearch: getEl('freeKeySearch'),
    modalTestFreeKeysBtn: getEl('modalTestFreeKeysBtn'),
    renameFreeKeysBtn: getEl('renameFreeKeysBtn'),
    clearFreeKeysBtn: getEl('clearFreeKeysBtn'),
    freeKeyModalStatus: getEl('freeKeyModalStatus'),
    freeKeyList: getEl('freeKeyListContainer'),
    freeKeyListCount: getEl('freeKeyListCount'),
    freeKeyModalSignupLink: getEl('freeKeyModalSignupLink'),
    newFreeKeyAlias: getEl('newFreeKeyAlias'),
    newFreeKeyVal: getEl('newFreeKeyVal'),
    saveNewFreeKeyBtn: getEl('saveNewFreeKeyBtn'),
    freeKeyFileInput: getEl('freeKeyFileInput'),
    geminiKeySearch: getEl('geminiKeySearch'),
    modalTestGeminiKeysBtn: getEl('modalTestGeminiKeysBtn'),
    renameGeminiKeysBtn: getEl('renameGeminiKeysBtn'),
    clearGeminiKeysBtn: getEl('clearGeminiKeysBtn'),
    geminiModalStatus: getEl('geminiModalStatus'),
    geminiKeyList: getEl('geminiKeyListContainer'),
    geminiKeyListCount: getEl('geminiKeyListCount'),
    newGeminiKeyAlias: getEl('newGeminiKeyAlias'),
    newGeminiKeyVal: getEl('newGeminiKeyVal'),
    saveNewGeminiKeyBtn: getEl('saveNewGeminiKeyBtn'),
    geminiKeyFileInput: getEl('geminiKeyFileInput'),
    keyList: getEl('keyListContainer'),
    keySearch: getEl('keySearch'),
    refreshKeysBtn: getEl('refreshKeysBtn'),
    renameKeysSequentialBtn: getEl('renameKeysSequentialBtn'),
    filterProblemKeysBtn: getEl('filterProblemKeysBtn'),
    cleanupKeysBtn: getEl('cleanupKeysBtn'),
    cleanupUserRead: getEl('cleanupUserRead'),
    resetGenerationSkipsBtn: getEl('resetGenerationSkipsBtn'),
    generationSkipCount: getEl('generationSkipCount'),
    generationSkipStatus: getEl('generationSkipStatus'),
    undoKeyCleanupBtn: getEl('undoKeyCleanupBtn'),
    keyCleanupStatus: getEl('keyCleanupStatus'),
    scanVoicePoolBtn: getEl('scanVoicePoolBtn'),
    scanVoiceLibrariesBtn: getEl('scanVoiceLibrariesBtn'),
    voiceLibrarySummary: getEl('voiceLibrarySummary'),
    voiceSearch: getEl('voiceSearch'),
    voicePoolSummary: getEl('voicePoolSummary'),
    keyPrevPage: getEl('keyPrevPage'),
    keyNextPage: getEl('keyNextPage'),
    keyPageInfo: getEl('keyPageInfo'),
    keyListCount: getEl('keyListCount'),
    newAlias: getEl('newKeyAlias'),
    newKey: getEl('newKeyVal'),
    addKeyBtn: getEl('saveNewKeyBtn'),
    exportBtn: getEl('exportDataBtn'),
    importBtn: getEl('importDataBtn'),
    fileInput: getEl('importFileInput'),
    importKeysBtn: getEl('importKeysBtn'),
    keyFileInput: getEl('keyFileInput'),
    exportCsvBtn: getEl('exportCsvBtn'),
    poolConcurrency: getEl('poolConcurrency'),
    voicePriorityPolicy: getEl('voicePriorityPolicy'),
    voicePrioritySummary: getEl('voicePrioritySummary'),
    poolSummary: getEl('poolSummary'),
    scanPoolBtn: getEl('scanPoolBtn'),
    pauseBtn: getEl('pauseBatchBtn'),
    batchProgress: getEl('batchProgress'),
    batchProgressBar: getEl('batchProgressBar'),
    bulkBtn: getEl('bulkImportBtn'),
    bulkModal: getEl('bulkImportModal'),
    closeBulkBtn: getEl('closeBulkBtn'),
    bulkText: getEl('bulkTextInput'),
    bulkMode: getEl('bulkSplitMode'),
    bulkPreview: getEl('bulkPreview'),
    confirmBulkBtn: getEl('confirmBulkBtn'),
    bulkFileBtn: getEl('bulkFileBtn'),
    bulkFile: getEl('bulkTextFile'),

    // 其他工具工坊
    otherToolsBtn: getEl('otherToolsBtn'),
    sidebarOtherToolsBtn: getEl('sidebarOtherToolsBtn'),
    otherToolsModal: getEl('otherToolsModal'),
    closeOtherToolsBtn: getEl('closeOtherToolsBtn'),
    toolKeySelect: getEl('toolKeySelect'),
    otherToolsStatus: getEl('otherToolsStatus'),
    otherToolsAudioPanel: getEl('otherToolsAudioPanel'),
    otherToolsAudioMeta: getEl('otherToolsAudioMeta'),
    otherToolsAudioPlayer: getEl('otherToolsAudioPlayer'),
    otherToolsDownloadBtn: getEl('otherToolsDownloadBtn'),
    otherToolsHistoryWrap: getEl('otherToolsHistoryWrap'),
    otherToolsHistoryList: getEl('otherToolsHistoryList'),
    // 音效
    sfxPrompt: getEl('sfxPrompt'),
    sfxDurationMode: getEl('sfxDurationMode'),
    sfxDuration: getEl('sfxDuration'),
    sfxInfluence: getEl('sfxInfluence'),
    valSfxInfluence: getEl('valSfxInfluence'),
    sfxLoop: getEl('sfxLoop'),
    sfxAutoDownload: getEl('sfxAutoDownload'),
    sfxGenerateBtn: getEl('sfxGenerateBtn'),
    // 音乐
    musicPrompt: getEl('musicPrompt'),
    musicModel: getEl('musicModel'),
    musicDurationMode: getEl('musicDurationMode'),
    musicDurationSec: getEl('musicDurationSec'),
    musicInstrumental: getEl('musicInstrumental'),
    musicAutoDownload: getEl('musicAutoDownload'),
    musicGenerateBtn: getEl('musicGenerateBtn'),
    // 语音变声
    stsAudioFile: getEl('stsAudioFile'),
    stsCustomVoiceId: getEl('stsCustomVoiceId'),
    stsModel: getEl('stsModel'),
    stsRemoveNoise: getEl('stsRemoveNoise'),
    stsAutoDownload: getEl('stsAutoDownload'),
    stsGenerateBtn: getEl('stsGenerateBtn'),
    // 人声提取
    isoAudioFile: getEl('isoAudioFile'),
    isoAutoDownload: getEl('isoAutoDownload'),
    isoGenerateBtn: getEl('isoGenerateBtn'),
    // 语音转文字
    sttAudioFile: getEl('sttAudioFile'),
    sttModel: getEl('sttModel'),
    sttTagEvents: getEl('sttTagEvents'),
    sttDiarize: getEl('sttDiarize'),
    sttGenerateBtn: getEl('sttGenerateBtn'),
    sttOutputText: getEl('sttOutputText'),
    sttCopyBtn: getEl('sttCopyBtn'),
    sttDownloadTxtBtn: getEl('sttDownloadTxtBtn'),
    sttSendToQueueBtn: getEl('sttSendToQueueBtn'),

    // 声音清理与去重
    cleanVoicesBtn: getEl('cleanVoicesBtn'),
    voiceCleanupModal: getEl('voiceCleanupModal'),
    closeVoiceCleanupBtn: getEl('closeVoiceCleanupBtn'),
    cancelVoiceCleanupBtn: getEl('cancelVoiceCleanupBtn'),
    voiceCleanupSummary: getEl('voiceCleanupSummary'),
    voiceCleanupSearch: getEl('voiceCleanupSearch'),
    selectDuplicateVoicesBtn: getEl('selectDuplicateVoicesBtn'),
    clearVoiceSelectionBtn: getEl('clearVoiceSelectionBtn'),
    voiceCleanupList: getEl('voiceCleanupList'),
    voiceCleanupStatus: getEl('voiceCleanupStatus'),
    confirmDeleteVoicesBtn: getEl('confirmDeleteVoicesBtn')
  };

  const KEY_PAGE_SIZE = 50;
  const QUOTA_SCAN_CONCURRENCY = 4;
  // Keep official model IDs selectable when cached lists predate a release or model-list access is restricted.
  const BUILTIN_MODELS = [
    { model_id: 'eleven_v4', name: 'Eleven v4', maximum_text_length_per_request: 10000 },
    { model_id: 'eleven_v4_turbo', name: 'Eleven v4 Turbo' },
    { model_id: 'eleven_multilingual_v2', name: 'Multilingual v2', maximum_text_length_per_request: 10000 },
    { model_id: 'eleven_flash_v2_5', name: 'Flash v2.5', maximum_text_length_per_request: 40000 },
    { model_id: 'eleven_v3', name: 'Eleven v3', maximum_text_length_per_request: 5000 },
    { model_id: 'eleven_turbo_v2_5', name: 'Turbo v2.5' }
  ];
  let modelRequestId = 0;
  let modelLoading = false;
  let quotaScanQueue = [];
  let quotaScanRunning = 0;
  const quotaRequests = new Map();
  const voiceRequests = new Map();
  const voiceScans = new Map();
  const libraryRequests = new Map();
  let libraryScan = null;
  let libraryProgress = null;
  let librarySaveTimer = null;
  let voiceOptionsSignature = '';
  let preferredVoice = '';
  let voiceFamiliesDirty = true;
  let allocationCache = null;
  let quotaSaveTimer = null;
  let quotaSavePromise = Promise.resolve();
  const quotaWaiters = [];
  let quotaRequestRunning = 0;
  let poolScanning = null;
  let poolScanTimer;
  let poolRenderTimer = null;
  let batchJobs = [];
  let activePool = null;
  let bulkLoadedTexts = null;
  let activePreview = null;
  let previewRunning = false;
  let activeBatchVoiceId = '';
  let activeMultiVoicePrefix = '';

  // 全局状态管理
  let state = {
    keys: [],
    currentKey: '',
    currentQuota: 0,
    folder: '',
    baseFolder: 'ElevenLabs_Pro',
    continueFolderSeq: true,
    linkedDirHandle: null,
    folderScanCache: null,
    multiVoiceEnabled: false,
    multiVoiceIds: [],
    multiVoiceIdsByEngine: { elevenlabs: [], gemini: [], edge: [], freekey: [] },
    autoVoiceSubfolder: true,
    includeVoiceInName: false,
    hideSingleApiVoices: true,
    ttsEngine: 'elevenlabs',
    activeKeyTab: 'elevenlabs',
    exportSrt: false,
    geminiKeys: [],
    geminiKeyItems: [],
    geminiKeyStatusMap: {},
    geminiModel: 'gemini-3.8-flash-tts',
    geminiCategory: 'all',
    geminiStyle: 'natural',
    geminiCustomPrompt: '',
    geminiVoice: 'gtrans:zh-CN',
    edgeVoices: [],
    edgeVoicesLoaded: false,
    edgeLocale: 'all',
    edgeRate: 0,
    edgePitch: 0,
    edgeVoice: 'edge:zh-CN-XiaoxiaoNeural',
    freeKeyProvider: 'speechify',
    activeFreeKeySubTab: 'speechify',
    freeKeyItemsByProvider: { speechify: [], inworld: [], deepgram: [] },
    freeKeyStatusMap: {},
    freeKeyModels: { speechify: 'simba-3.5', inworld: 'inworld-tts-2', deepgram: '' },
    freeKeyVoicesByProvider: { speechify: [], inworld: [], deepgram: [] },
    freeKeyVoicesLoaded: { speechify: false, inworld: false, deepgram: false },
    freeKeySelectedVoice: { speechify: 'speechify:geffen_32', inworld: 'inworld:Ashley', deepgram: 'deepgram:aura-2-thalia-en' },
    freeKeyLocale: 'all',
    deepgramSpeed: 1,
    voiceList: [],
    quotaListCache: {},
    voiceAccessCache: new Map(),
    generationSkips: new ElevenApiPool.GenerationSkips(),
    voiceLibraries: new Map(),
    voiceCatalog: new Map(),
    voiceFamilies: new Map(),
    voiceOverrides: {},
    keyMaintenance: false,
    cleanupBackup: null,
    modelList: [],
    keyPage: 0,
    poolSummary: null,
    concurrency: 2,
    voicePriority: 'prefer',
    batchRunning: false,
    pauseRequested: false,
    lastBatchSheetRows: [],
    ready: false
  };

  // ==========================================
  // 2. 核心通用函数
  // ==========================================

  // 状态栏提示
  function setStatus(msg, type = 'normal') {
    if (!ui.statusBar) return;
    ui.statusBar.textContent = msg;
    ui.statusBar.className = 'status-bar';
    if (type === 'error') ui.statusBar.classList.add('status-error');

    // 如果是普通消息，3秒后消失；如果是错误，6秒后消失
    const timeout = type === 'error' ? 6000 : 3000;
    setTimeout(() => {
      if (!state.batchRunning && ui.statusBar.textContent === msg) {
        ui.statusBar.textContent = '就绪';
        ui.statusBar.className = 'status-bar';
      }
    }, timeout);
  }

  // 错误弹窗
  function showError(msg) {
    if (ui.errorMsg && ui.errorModal) {
      ui.errorMsg.textContent = msg;
      ui.errorModal.classList.remove('hidden');
    } else {
      alert(msg); // 兜底
    }
  }

  // ElevenLabs 官方只要求 xi-api-key 请求头，不要求 Key 必须是 sk_ 前缀。
  function stripWrappingQuotes(value) {
    let text = String(value || '').trim();
    while (
      text.length >= 2 &&
      ((text[0] === '"' && text[text.length - 1] === '"') ||
        (text[0] === "'" && text[text.length - 1] === "'") ||
        (text[0] === '`' && text[text.length - 1] === '`'))
    ) {
      text = text.slice(1, -1).trim();
    }
    return text;
  }

  function looksLikeApiKey(value) {
    const key = stripWrappingQuotes(value).replace(/[\u200B-\u200D\uFEFF]/g, '');
    if (!/^[A-Za-z0-9._+=-]{11,}$/.test(key)) return false;
    if (/^sutkn_/i.test(key)) return false;
    return !/^(api[_-]?key|elevenlabs[_-]?api[_-]?key|xi[_-]?api[_-]?key|key[_-]?id)$/i.test(key);
  }

  function findApiKeyInValue(value) {
    if (!value) return '';
    if (typeof value === 'string') return normalizeApiKey(value);
    if (Array.isArray(value)) {
      for (const item of value) {
        const key = findApiKeyInValue(item);
        if (key) return key;
      }
      return '';
    }
    if (typeof value === 'object') {
      const priorityFields = ['xi-api-key', 'xi_api_key', 'ELEVENLABS_API_KEY', 'apiKey', 'api_key', 'api-key', 'key'];
      for (const field of priorityFields) {
        if (Object.prototype.hasOwnProperty.call(value, field)) {
          const key = normalizeApiKey(value[field]);
          if (key) return key;
        }
      }
      for (const item of Object.values(value)) {
        const key = findApiKeyInValue(item);
        if (key) return key;
      }
    }
    return '';
  }

  function normalizeApiKey(raw) {
    if (!raw) return '';
    let text = String(raw).replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
    if (!text) return '';
    text = stripWrappingQuotes(text);

    if ((text.startsWith('{') && text.endsWith('}')) || (text.startsWith('[') && text.endsWith(']'))) {
      try {
        const key = findApiKeyInValue(JSON.parse(text));
        if (key) return key;
      } catch (e) { }
    }

    const labeledPatterns = [
      /(?:xi-api-key|xi_api_key|ELEVENLABS_API_KEY|api[_\s-]*key)\s*[:=]\s*["'`]?([^"'`\s,;]+)/i,
      /-H\s+["'`]xi-api-key:\s*([^"'`\s]+)/i
    ];
    for (const pattern of labeledPatterns) {
      const match = text.match(pattern);
      if (match && looksLikeApiKey(match[1])) return stripWrappingQuotes(match[1]);
    }

    if (looksLikeApiKey(text)) return text;

    const candidates = text.match(/[A-Za-z0-9][A-Za-z0-9._+=-]{10,}/g) || [];
    const key = candidates.find(looksLikeApiKey);
    return key ? stripWrappingQuotes(key) : '';
  }

  function parseCsvLine(line) {
    const cells = [];
    let cell = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        cells.push(stripWrappingQuotes(cell));
        cell = '';
      } else {
        cell += ch;
      }
    }
    cells.push(stripWrappingQuotes(cell));
    return cells.map(c => c.trim()).filter(c => c);
  }

  function parseImportedKeyLine(line, fallbackAlias) {
    const cells = parseCsvLine(line);
    if (cells.length === 0) return null;

    let key = '';
    let keyIndex = -1;
    for (let idx = cells.length - 1; idx >= 0; idx--) {
        const normalized = normalizeApiKey(cells[idx]);
        if (normalized) {
          key = normalized;
          keyIndex = idx;
          break;
        }
    }

    if (!key) key = normalizeApiKey(line);
    if (!key) return null;

    const aliasCells = keyIndex > 0 ? cells.slice(0, keyIndex) : [];
    // Legacy CSV files have a group column before the alias. Ignore it on import.
    const aliasSource = aliasCells.length >= 2 ? aliasCells.slice(1) : aliasCells;
    const alias = aliasSource
      .filter(c => !/^(分组|组|group|备注名|备注|名称|name|alias|api[_\s-]*key|key)$/i.test(c))
      .join(', ')
      .trim() || fallbackAlias;

    return { alias, key };
  }

  function normalizeKeyItems(items, deduplicate = true) {
    const seen = new Set();
    const list = [];
    (Array.isArray(items) ? items : []).forEach((item, idx) => {
      const rawKey = typeof item === 'string' ? item : item && item.key;
      const rawAlias = item && typeof item === 'object' ? item.alias : '';
      const key = normalizeApiKey(rawKey);
      if (!key || (deduplicate && seen.has(key))) return;
      seen.add(key);
      list.push({ alias: String(rawAlias || '账号 ' + (idx + 1)).trim(), key });
    });
    return list;
  }

  function saveKeyList() {
    chrome.storage.local.set({ 'saved_key_list': state.keys });
    pruneVoiceLibraries();
    syncKeyMaintenanceControls();
    renderPoolControls();
    schedulePoolScan();
  }

  function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  async function readElevenError(resp, fallback = 'API 请求失败') {
    let code = '';
    let message = '';

    try {
      const data = await resp.clone().json();
      const detail = data.detail || data;
      if (typeof detail === 'string') {
        message = detail;
      } else if (detail) {
        code = detail.code || detail.status || detail.type || data.code || data.status || '';
        message = detail.message || data.message || '';
      }
    } catch (e) {
      try { message = await resp.clone().text(); } catch (err) { }
    }

    return explainElevenError(resp.status, code, message) || message || `${fallback} (HTTP ${resp.status})`;
  }

  function explainElevenError(status, code, message, param = '') {
    const text = `${code} ${message}`.toLowerCase();
    if (ElevenApiPool.isFormatAccessError({ status, code, message, param })) {
      return `${message || '当前输出格式受套餐限制'}\n此账号套餐不支持所选输出格式，不代表 API Key 无效。可切换 MP3 标准 128k，或使用支持该格式的账号。`;
    }
    if (/max_character_limit_exceeded|text_too_long/.test(text)) return message || '文案超过模型单次字符上限，请拆分。';
    if (/quota_exceeded|credit_limit|insufficient_credits|insufficient_quota/.test(text)) return `${message || '额度不足'}\n这个 Key 的额度或自定义 credit limit 不足，正在匹配其他 API。`;
    if (text.includes('insufficient_permissions')) return `${message || 'API Key 权限不足'}\n请检查这个 Key 的相关接口权限。`;
    if (ElevenApiKeys.isApiKeyIdError({ status, code, rawMessage: message })) {
      return `粘贴的是 Key ID，不是 API 密钥。\n请在 ElevenLabs 后台创建或轮换密钥，复制当次显示的完整 API Key；不能给 Key ID 加 sk_ 来转换。\n\n${message}`;
    }
    if (ElevenApiKeys.isConfirmedInvalid({ status, code })) {
      return `${message || 'API Key 无效或缺失'}\n\n已兼容非 sk_ 前缀 Key。请确认粘贴的是完整 ElevenLabs API Key，不是 Key ID、尾号 hint 或多余说明文字。`;
    }
    if (status === 401) {
      return `${message || '当前接口鉴权失败'}\n不能仅凭 HTTP 401 判断 Key 无效，请检查返回的错误码、有效期和接口权限。`;
    }
    if (status === 403 || text.includes('forbidden') || text.includes('workspace_access_denied')) {
      if (/^(?:api_key_)?ip[ _-](not[ _-]allowed|allow[ _-]?list|whitelist|restricted|blocked)/.test(String(code).toLowerCase()) || /\bip address\b|\ballow[ _-]?list\b|\bwhite[ _-]?list\b|ip ?白名单/.test(text)) {
        return `${message || '请求被拒绝'}\n\n这个 Key 可能开启了 IP allowlist，当前网络不在白名单内。`;
      }
      return `${message || '请求被拒绝'}\n\nKey 已被服务器识别，但权限、工作区访问、套餐或 IP 白名单可能不允许当前操作。`;
    }
    if (status === 429 || text.includes('rate_limit') || text.includes('concurrent_limit')) {
      return `${message || '请求太频繁'}\n\n触发了 ElevenLabs 速率或并发限制，稍等后再继续生成。`;
    }
    if (text.includes('quota') || text.includes('character_limit')) {
      return `${message || '额度不足'}\n\n这个 Key 的字符额度或自定义 credit limit 可能已经用完。`;
    }
    return message;
  }
  // 关闭错误弹窗
  if (ui.closeErrorBtn) ui.closeErrorBtn.addEventListener('click', () => ui.errorModal.classList.add('hidden'));
  if (ui.confirmErrorBtn) ui.confirmErrorBtn.addEventListener('click', () => ui.errorModal.classList.add('hidden'));

  // 切换深色模式
  if (ui.themeBtn) {
    ui.themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      ui.themeBtn.textContent = isDark ? '🌙' : '🌞';
      chrome.storage.local.set({ 'app_theme': isDark ? 'dark' : 'light' });
    });
  }

  // 打开/关闭设置
  if (ui.settingsBtn) {
    ui.settingsBtn.addEventListener('click', () => {
      const targetTab = state.ttsEngine === 'gemini' ? 'gemini' : state.ttsEngine === 'freekey' ? 'freekey' : 'elevenlabs';
      if (targetTab === 'freekey') state.activeFreeKeySubTab = state.freeKeyProvider || 'speechify';
      switchApiKeyTab(targetTab);
      if (ui.settingsModal) ui.settingsModal.classList.remove('hidden');
    });
  }
  if (ui.closeSettingsBtn) {
    ui.closeSettingsBtn.addEventListener('click', () => ui.settingsModal.classList.add('hidden'));
  }

  // ==========================================
  // 3. 初始化加载逻辑
  // ==========================================
  function init() {
    chrome.storage.local.get(null, (res) => {
      // 恢复主题
      if (res.app_theme === 'dark') {
        document.body.classList.add('dark-mode');
        if (ui.themeBtn) ui.themeBtn.textContent = '🌙';
      }

      // 恢复基础数据
      const rawKeyList = res.saved_key_list || [];
      state.keys = normalizeKeyItems(rawKeyList, false);
      state.cleanupBackup = res.api_cleanup_backup && Array.isArray(res.api_cleanup_backup.keys) ? res.api_cleanup_backup : null;
      syncKeyMaintenanceControls();
      state.currentKey = normalizeApiKey(res.xi_key) || '';
      if (!state.currentKey && state.keys.length) state.currentKey = state.keys[0].key;
      state.folder = res.save_folder || '';
      state.continueFolderSeq = res.continue_folder_seq !== false;
      if (ui.continueFolderSeq) ui.continueFolderSeq.checked = state.continueFolderSeq;
      state.multiVoiceEnabled = Boolean(res.multi_voice_enabled);
      const savedByEngine = res.multi_voice_ids_by_engine && typeof res.multi_voice_ids_by_engine === 'object' ? res.multi_voice_ids_by_engine : {};
      const cleanIds = list => Array.isArray(list) ? list.filter(v => typeof v === 'string' && v.trim()) : [];
      state.multiVoiceIdsByEngine = {
        elevenlabs: cleanIds(savedByEngine.elevenlabs !== undefined ? savedByEngine.elevenlabs : res.multi_voice_ids),
        gemini: cleanIds(savedByEngine.gemini),
        edge: cleanIds(savedByEngine.edge),
        freekey: cleanIds(savedByEngine.freekey)
      };
      state.ttsEngine = ['elevenlabs', 'gemini', 'edge', 'freekey'].includes(res.tts_engine) ? res.tts_engine : 'elevenlabs';
      state.multiVoiceIds = state.multiVoiceIdsByEngine[state.ttsEngine] || [];
      state.autoVoiceSubfolder = res.auto_voice_subfolder !== false;
      state.includeVoiceInName = Boolean(res.include_voice_in_name);
      state.hideSingleApiVoices = res.hide_single_api_voices !== false;
      if (ui.hideSingleApiVoices) ui.hideSingleApiVoices.checked = state.hideSingleApiVoices;
      state.exportSrt = Boolean(res.export_srt);
      state.geminiKeyItems = normalizeGeminiKeyItems(res.gemini_api_key_items, res.gemini_api_keys);
      state.geminiKeys = state.geminiKeyItems.map(item => item.key);
      const validGeminiModels = window.ElevenTtsProviders && Array.isArray(window.ElevenTtsProviders.GEMINI_TTS_MODELS)
        ? window.ElevenTtsProviders.GEMINI_TTS_MODELS
        : ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts', 'gemini-2.5-pro-preview-tts'];
      const savedGeminiModel = typeof res.gemini_tts_model === 'string' ? res.gemini_tts_model.trim() : '';
      state.geminiModel = (savedGeminiModel && savedGeminiModel !== 'gemini-2.5-flash-preview-tts' && validGeminiModels.includes(savedGeminiModel))
        ? savedGeminiModel
        : 'gemini-3.8-flash-tts';
      state.geminiCategory = ['all', 'free', 'persona', 'native', 'cloud'].includes(res.gemini_tts_category) ? res.gemini_tts_category : 'all';
      state.geminiStyle = ['natural', 'calm', 'upbeat', 'narrative', 'gentle'].includes(res.gemini_tts_style) ? res.gemini_tts_style : 'natural';
      state.geminiCustomPrompt = typeof res.gemini_tts_custom_prompt === 'string' ? res.gemini_tts_custom_prompt : '';
      const savedGeminiVoice = typeof res.gemini_voice === 'string' && res.gemini_voice.trim() ? res.gemini_voice.trim() : '';
      state.geminiVoice = savedGeminiVoice
        ? (!state.geminiKeys.length && savedGeminiVoice === 'gemini:Vindemiatrix_Prayer' ? 'gtrans:zh-CN' : savedGeminiVoice)
        : (state.geminiKeys.length ? 'gemini:Vindemiatrix_Prayer' : 'gtrans:zh-CN');
      state.edgeLocale = typeof res.edge_tts_locale === 'string' && res.edge_tts_locale.trim() ? res.edge_tts_locale.trim() : 'all';
      state.edgeRate = Number.isFinite(Number(res.edge_tts_rate)) ? Math.max(-50, Math.min(100, Number(res.edge_tts_rate))) : 0;
      state.edgePitch = Number.isFinite(Number(res.edge_tts_pitch)) ? Math.max(-50, Math.min(50, Number(res.edge_tts_pitch))) : 0;
      state.edgeVoice = typeof res.edge_voice === 'string' && res.edge_voice.trim() ? res.edge_voice.trim() : 'edge:zh-CN-XiaoxiaoNeural';
      state.freeKeyProvider = ['speechify', 'inworld', 'deepgram'].includes(res.freekey_provider) ? res.freekey_provider : 'speechify';
      state.activeFreeKeySubTab = state.freeKeyProvider;
      const savedFreeKeys = res.freekey_keys_by_provider && typeof res.freekey_keys_by_provider === 'object' ? res.freekey_keys_by_provider : {};
      state.freeKeyItemsByProvider = {
        speechify: normalizeFreeKeyItems(savedFreeKeys.speechify, 'speechify'),
        inworld: normalizeFreeKeyItems(savedFreeKeys.inworld, 'inworld'),
        deepgram: normalizeFreeKeyItems(savedFreeKeys.deepgram, 'deepgram')
      };
      const savedFreeModels = res.freekey_model_by_provider && typeof res.freekey_model_by_provider === 'object' ? res.freekey_model_by_provider : {};
      state.freeKeyModels = {
        speechify: ['simba-3.5', 'simba-3.2', 'simba-3.0'].includes(savedFreeModels.speechify) ? savedFreeModels.speechify : 'simba-3.5',
        inworld: ['inworld-tts-2', 'inworld-tts-2-flash'].includes(savedFreeModels.inworld) ? savedFreeModels.inworld : 'inworld-tts-2',
        deepgram: ''
      };
      const savedFreeVoices = res.freekey_voice_by_provider && typeof res.freekey_voice_by_provider === 'object' ? res.freekey_voice_by_provider : {};
      state.freeKeySelectedVoice = {
        speechify: typeof savedFreeVoices.speechify === 'string' && savedFreeVoices.speechify.trim() ? savedFreeVoices.speechify.trim() : 'speechify:geffen_32',
        inworld: typeof savedFreeVoices.inworld === 'string' && savedFreeVoices.inworld.trim() ? savedFreeVoices.inworld.trim() : 'inworld:Ashley',
        deepgram: typeof savedFreeVoices.deepgram === 'string' && savedFreeVoices.deepgram.trim() ? savedFreeVoices.deepgram.trim() : 'deepgram:aura-2-thalia-en'
      };
      state.freeKeyLocale = typeof res.freekey_locale === 'string' && res.freekey_locale.trim() ? res.freekey_locale.trim() : 'all';
      state.deepgramSpeed = Number.isFinite(Number(res.deepgram_speed)) ? Math.max(0.7, Math.min(1.5, Number(res.deepgram_speed))) : 1;
      if (ui.freeKeyProviderSelect) ui.freeKeyProviderSelect.value = state.freeKeyProvider;
      if (ui.freeKeyLocaleSelect) ui.freeKeyLocaleSelect.value = state.freeKeyLocale;
      if (ui.deepgramSpeed) ui.deepgramSpeed.value = String(state.deepgramSpeed);
      if (ui.valDeepgramSpeed) ui.valDeepgramSpeed.textContent = `${state.deepgramSpeed.toFixed(2)}x`;
      syncFreeKeySidebarProviderUI();

      if (ui.multiVoiceToggle) ui.multiVoiceToggle.checked = state.multiVoiceEnabled;
      if (ui.autoVoiceSubfolder) ui.autoVoiceSubfolder.checked = state.autoVoiceSubfolder;
      if (ui.includeVoiceInName) ui.includeVoiceInName.checked = state.includeVoiceInName;
      if (ui.exportSrtToggle) ui.exportSrtToggle.checked = state.exportSrt;
      if (ui.geminiKeysInput) ui.geminiKeysInput.value = state.geminiKeys.join('\n');
      if (ui.geminiModelSelect) ui.geminiModelSelect.value = state.geminiModel;
      if (ui.geminiCategorySelect) ui.geminiCategorySelect.value = state.geminiCategory;
      if (ui.geminiStyleSelect) ui.geminiStyleSelect.value = state.geminiStyle;
      if (ui.geminiCustomPrompt) ui.geminiCustomPrompt.value = state.geminiCustomPrompt;
      if (ui.edgeLocaleSelect) ui.edgeLocaleSelect.value = state.edgeLocale;
      if (ui.edgeRate) ui.edgeRate.value = String(state.edgeRate);
      if (ui.valEdgeRate) ui.valEdgeRate.textContent = window.ElevenTtsProviders ? window.ElevenTtsProviders.formatSignedPercent(state.edgeRate) : `${state.edgeRate}%`;
      if (ui.edgePitch) ui.edgePitch.value = String(state.edgePitch);
      if (ui.valEdgePitch) ui.valEdgePitch.textContent = window.ElevenTtsProviders ? window.ElevenTtsProviders.formatSignedHz(state.edgePitch) : `${state.edgePitch}Hz`;
      if (ui.multiVoicePanel) ui.multiVoicePanel.classList.toggle('hidden', !state.multiVoiceEnabled);
      state.keyPage = 0;
      ui.keySearch.value = '';
      chrome.storage.local.remove(['active_key_group', 'pool_scope']);
      if (JSON.stringify(rawKeyList) !== JSON.stringify(state.keys)) {
        saveKeyList();
      }
      if (res.xi_key && state.currentKey && res.xi_key !== state.currentKey) {
        chrome.storage.local.set({ 'xi_key': state.currentKey });
      }
      state.baseFolder = res.base_folder_name || 'ElevenLabs_Pro';
      state.concurrency = Math.max(1, Math.min(4, Number(res.pool_concurrency) || 2));
      state.pauseRequested = false;
      ui.poolConcurrency.value = String(state.concurrency);
      state.voicePriority = res.pool_voice_priority === 'protect' ? 'protect' : 'prefer';
      ui.voicePriorityPolicy.value = state.voicePriority;
      allocationCache = null;
      if (res.custom_voice_id) ui.customVoiceId.value = res.custom_voice_id;
      preferredVoice = res.xi_voice_family || res.xi_voice || '';
      state.voiceOverrides = res.voice_route_overrides && typeof res.voice_route_overrides === 'object' ? res.voice_route_overrides : {};
      state.quotaListCache = {};
      const allowedKeys = new Set(getPoolKeys().map(item => item.key));
      state.generationSkips = new ElevenApiPool.GenerationSkips(Array.isArray(res.generation_skip_cache) ? res.generation_skip_cache.filter(record => record && allowedKeys.has(record.key)) : []);
      if (Array.isArray(res.pool_quota_cache)) for (const record of res.pool_quota_cache) {
        if (record && allowedKeys.has(record.key) && record.info && Number.isFinite(record.info.ts)) state.quotaListCache[record.key] = ElevenApiKeys.normalizeQuotaInfo(record.info);
      }
      const cachedLibraries = res.voice_libraries_cache;
      clearTimeout(librarySaveTimer);
      state.voiceLibraries.clear();
      state.voiceCatalog.clear();
      state.voiceFamilies.clear();
      voiceFamiliesDirty = true;
      state.voiceAccessCache.clear();
      if (Array.isArray(res.voice_access_cache)) for (const info of res.voice_access_cache) {
        if (info && allowedKeys.has(info.key) && /^[A-Za-z0-9_-]+$/.test(info.voice || '') &&
          ['available', 'unavailable', 'unknown'].includes(info.access) && Number.isFinite(info.ts) && info.ts <= Date.now() && Date.now() - info.ts < 300000) {
          state.voiceAccessCache.set(voiceCacheKey(info.key, info.voice), info);
        }
      }
      voiceOptionsSignature = '';
      ui.voice.value = '';
      if (Array.isArray(cachedLibraries)) {
        const allowed = new Set(getPoolKeys().map(item => item.key));
        for (const library of cachedLibraries) {
          if (library && typeof library.key === 'string' && allowed.has(library.key) && Array.isArray(library.voices)) {
            setVoiceLibrary(library.key, library, false);
          }
        }
      }
      renderPoolControls();

      if (ui.quickFolder) ui.quickFolder.value = state.folder;
      if (ui.baseFolderInput) ui.baseFolderInput.value = state.baseFolder;

      updateAccountStatus();

      // 恢复滑块和参数
      if (res.xi_stab != null) updateVal('stab', res.xi_stab);
      if (res.xi_sim != null) updateVal('sim', res.xi_sim);
      if (res.xi_style != null) updateVal('style', res.xi_style);
      if (res.xi_speed != null) updateVal('speed', res.xi_speed);
      ui.v3Stab.value = String(normalizeV3Stability(res.xi_v3_stability ?? (res.xi_model === 'eleven_v3' ? res.xi_stab : 0.5)));
      if (res.xi_v3_stability == null) chrome.storage.local.set({ xi_v3_stability: Number(ui.v3Stab.value) });
      if (res.xi_boost !== undefined && ui.boost) ui.boost.checked = res.xi_boost;
      if (ui.autoSplit3Min) ui.autoSplit3Min.checked = false;
      if (res.auto_del !== undefined && ui.autoDelete) ui.autoDelete.checked = res.auto_del;
      
      // 🌟 恢复格式选择
      if (res.output_format && ui.format) {
          ui.format.value = res.output_format;
      }

      // 加载模型和声音
      renderModels(BUILTIN_MODELS, res.xi_model);
      if (state.currentKey) {
        fetchModels(state.currentKey, res.xi_model);
        loadVoices(state.currentKey, res.xi_voice_family || res.xi_voice);
        fetchQuotaWithCache(state.currentKey, res.quota_cache);
      }

      // 恢复已保存的卡片
      try {
        const cachedBatch = typeof localStorage !== 'undefined' && localStorage.getItem('elevenlabs_last_batch_rows');
        if (cachedBatch) state.lastBatchSheetRows = JSON.parse(cachedBatch);
      } catch (_) {}
      if (ui.container) {
        ui.container.innerHTML = '';
        if (res.saved_jobs && res.saved_jobs.length > 0) {
          res.saved_jobs.forEach(job => addCard(job.text, false, job));
        } else if (res.saved_cards && res.saved_cards.length > 0) {
          res.saved_cards.forEach(t => addCard(t, false));
        } else {
          addCard(); // 默认加一张空卡
        }
        updateStats();
      }
      state.ready = true;
      applyEngineUI(false);
      if (!ui.settingsModal.classList.contains('hidden')) renderKeyList();
      restoreLinkedDirectoryHandle().then(() => refreshFolderSeqHint()).catch(() => refreshFolderSeqHint());
      scanPool();
    });
  }
  init(); // 执行初始化

  // ==========================================
  // 4. 事件监听 - 基础控制与格式修复
  // ==========================================
  if (ui.autoSplit3Min) {
    ui.autoSplit3Min.addEventListener('change', () => {
      chrome.storage.local.set({ auto_split_3m: ui.autoSplit3Min.checked });
      updateBulkPreview();
      updateStats();
    });
  }
  if (ui.autoDelete) ui.autoDelete.addEventListener('change', () => chrome.storage.local.set({ 'auto_del': ui.autoDelete.checked }));
  if (ui.exportSrtToggle) {
    ui.exportSrtToggle.addEventListener('change', () => {
      state.exportSrt = Boolean(ui.exportSrtToggle.checked);
      chrome.storage.local.set({ export_srt: state.exportSrt });
    });
  }
  
  // 🌟 格式选择监听 (修复：增加视觉反馈，不用确认按钮) 🌟
  if (ui.format) {
    ui.format.addEventListener('change', () => {
        const val = ui.format.value;
        chrome.storage.local.set({ 'output_format': val });
        renderVoicePoolSummary();
        renderGenerationSkips();
        
        let label = "MP3";
        if (val === 'mp3_as_mp4') label = "MP4 (视频格式)";
        else if (val.includes('pcm')) label = "WAV (无损)";
        else if (val.includes('192')) label = "MP3 (高质)";
        
        setStatus(`✅ 格式已切换: ${label}`);
        updateStats();
    });
  }

  // 文件夹与续排序号监听
  let folderScanRevision = 0;
  let folderScanTimer = null;

  async function ensureDirectoryPermission(handle, mode = 'readwrite', promptUser = false) {
    if (!handle) return false;
    if (typeof handle.queryPermission !== 'function') return true;
    try {
      const current = await handle.queryPermission({ mode });
      if (current === 'granted') return true;
      if (!promptUser || typeof handle.requestPermission !== 'function') return false;
      return (await handle.requestPermission({ mode })) === 'granted';
    } catch (_) {
      return false;
    }
  }

  async function listDirectoryFilenames(dirHandle) {
    const names = [];
    if (!dirHandle || typeof dirHandle.values !== 'function') return names;
    for await (const entry of dirHandle.values()) {
      if (entry && entry.kind === 'file' && entry.name) names.push(entry.name);
    }
    return names;
  }

  async function restoreLinkedDirectoryHandle() {
    try {
      const handle = await ElevenAudioStore.getHandle('output_dir');
      if (handle && typeof handle === 'object' && handle.name) {
        state.linkedDirHandle = handle;
        if (!state.folder && ui.quickFolder) {
          state.folder = handle.name;
          ui.quickFolder.value = handle.name;
        }
      }
    } catch (_) {
      state.linkedDirHandle = null;
    }
  }

  async function clearLinkedDirectoryHandle(silent = false) {
    state.linkedDirHandle = null;
    await ElevenAudioStore.removeHandle('output_dir').catch(() => {});
    if (ui.unlinkLocalFolderBtn) ui.unlinkLocalFolderBtn.classList.add('hidden');
    if (!silent) setStatus('已取消绑定本地文件夹，改回保存到浏览器下载目录');
    await refreshFolderSeqHint();
  }

  async function scanCurrentFolderSequence(subFolderOverride = undefined, dirHandleOverride = undefined) {
    const useNested = typeof subFolderOverride === 'string' && subFolderOverride.includes('/');
    const targetSub = subFolderOverride !== undefined ? subFolderOverride : state.folder;
    const relDir = ElevenApiPool.normalizeRelativeFolder(state.baseFolder, targetSub, useNested);
    const activeHandle = dirHandleOverride !== undefined ? dirHandleOverride : state.linkedDirHandle;
    if (activeHandle) {
      const granted = await ensureDirectoryPermission(activeHandle, 'read', false);
      if (!granted) {
        return { source: 'local_locked', dirName: activeHandle.name, maxIndex: 0, usedIndices: new Set(), padWidth: 4, fileCount: 0, nextIndex: 1 };
      }
      const names = await listDirectoryFilenames(activeHandle);
      return { source: 'local', dirName: activeHandle.name, ...ElevenApiPool.scanFolderSequences(names, '', 4) };
    }
    const items = await new Promise(resolve => {
      if (!chrome?.downloads?.search) return resolve([]);
      chrome.downloads.search({ state: 'complete' }, list => {
        if (chrome.runtime?.lastError) return resolve([]);
        resolve(Array.isArray(list) ? list : []);
      });
    });
    return { source: 'downloads', dirName: relDir, ...ElevenApiPool.scanFolderSequences(items, relDir, 4) };
  }

  async function refreshFolderSeqHint() {
    const rev = ++folderScanRevision;
    if (ui.unlinkLocalFolderBtn) ui.unlinkLocalFolderBtn.classList.toggle('hidden', !state.linkedDirHandle);
    try {
      const scan = await scanCurrentFolderSequence();
      if (rev !== folderScanRevision) return;
      state.folderScanCache = scan;
      if (!ui.folderSeqHint) return;
      const fmt = n => ElevenApiPool.formatSequenceNumber(n, scan.padWidth || 4);
      if (scan.source === 'local_locked') {
        ui.folderSeqHint.textContent = `📁 ${scan.dirName} (需授权读取)`;
      } else if (!state.continueFolderSeq) {
        ui.folderSeqHint.textContent = '已关闭续排 · 从 0001 起';
      } else if (scan.maxIndex > 0) {
        ui.folderSeqHint.textContent = `${state.linkedDirHandle ? `📁 ` : ''}已有至 ${fmt(scan.maxIndex)} · 从 ${fmt(scan.nextIndex)} 起`;
      } else {
        ui.folderSeqHint.textContent = `${state.linkedDirHandle ? `📁 ${scan.dirName} · ` : ''}下批从 ${fmt(1)} 起`;
      }
    } catch (_) {
      if (ui.folderSeqHint) ui.folderSeqHint.textContent = '下批从 0001 起';
    }
  }

  function scheduleFolderSeqHintRefresh() {
    clearTimeout(folderScanTimer);
    folderScanTimer = setTimeout(() => { refreshFolderSeqHint(); }, 180);
  }

  if (ui.baseFolderInput) {
    ui.baseFolderInput.addEventListener('input', (e) => {
      state.baseFolder = e.target.value.trim() || 'ElevenLabs_Pro';
      chrome.storage.local.set({ 'base_folder_name': state.baseFolder });
      scheduleFolderSeqHintRefresh();
    });
  }
  if (ui.quickFolder) {
    ui.quickFolder.addEventListener('input', (e) => {
      state.folder = e.target.value.trim();
      chrome.storage.local.set({ 'save_folder': state.folder });
      if (state.linkedDirHandle && state.folder !== state.linkedDirHandle.name) {
        clearLinkedDirectoryHandle(true);
      } else {
        scheduleFolderSeqHintRefresh();
      }
    });
  }
  if (ui.continueFolderSeq) {
    ui.continueFolderSeq.addEventListener('change', () => {
      state.continueFolderSeq = Boolean(ui.continueFolderSeq.checked);
      chrome.storage.local.set({ continue_folder_seq: state.continueFolderSeq });
      refreshFolderSeqHint();
    });
  }
  if (ui.unlinkLocalFolderBtn) {
    ui.unlinkLocalFolderBtn.addEventListener('click', () => {
      if (!state.batchRunning) clearLinkedDirectoryHandle(false);
    });
  }
  if (ui.pickLocalFolderBtn) {
    ui.pickLocalFolderBtn.addEventListener('click', async () => {
      if (state.batchRunning) return;
      if (typeof window.showDirectoryPicker !== 'function') {
        return showError('当前浏览器不支持直接选择磁盘文件夹；请在左侧直接填写任务子文件夹名，系统同样会自动延续历史编号。');
      }
      try {
        const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
        if (!handle) return;
        state.linkedDirHandle = handle;
        await ElevenAudioStore.putHandle('output_dir', handle).catch(() => {});
        state.folder = handle.name || state.folder;
        if (ui.quickFolder) ui.quickFolder.value = state.folder;
        chrome.storage.local.set({ save_folder: state.folder });
        await refreshFolderSeqHint();
        const scan = state.folderScanCache;
        const nextLabel = scan && scan.maxIndex > 0
          ? `检测到已有至 ${ElevenApiPool.formatSequenceNumber(scan.maxIndex, scan.padWidth || 4)}，新音频将从 ${ElevenApiPool.formatSequenceNumber(scan.nextIndex, scan.padWidth || 4)} 起直接写入该目录`
          : '该文件夹暂无编号音频，新音频将从 0001 起直接写入该目录';
        setStatus(`📁 已绑定「${handle.name}」：${nextLabel}`);
      } catch (error) {
        if (error && error.name === 'AbortError') return;
        showError(`选择文件夹失败：${error.message || '未获得读写权限'}`);
      }
    });
  }

  // 按钮监听
  if (ui.addBtn) ui.addBtn.addEventListener('click', () => { if (!state.batchRunning) { addCard(); updateStats(); } });
  if (ui.splitLongBtn) {
    ui.splitLongBtn.addEventListener('click', () => {
      if (state.batchRunning) return;
      const count = splitAllOverThreeMinutesCards();
      if (count > 0) setStatus(`✂️ 已将 ${count} 段超 3 分钟文案各智能拆分为 2 份`);
    });
  }
  async function writeTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    ta.remove();
    return true;
  }
  function buildBatchSheetCsvLines(records) {
    const escapeCsv = (val) => {
      const str = String(val ?? '').replace(/\r\n?/g, '\n');
      return '"' + str.replace(/"/g, '""') + '"';
    };
    return records.map(r => [
      escapeCsv(r.indexLabel),
      escapeCsv(r.audioFilename),
      escapeCsv(r.splitNote || '原段'),
      escapeCsv(r.chars),
      escapeCsv(r.duration),
      escapeCsv(r.status || '已完成'),
      escapeCsv(r.text)
    ].join(','));
  }
  function buildBatchSheetCsv(records) {
    const header = '序号,音频文件名,分段说明,字数,预计时长,状态,完整文案';
    return '\uFEFF' + [header, ...buildBatchSheetCsvLines(records)].join('\r\n') + '\r\n';
  }
  async function writeBlobToDirectory(dirHandle, basename, blob) {
    const dot = basename.lastIndexOf('.');
    const stem = dot > 0 ? basename.slice(0, dot) : basename;
    const ext = dot > 0 ? basename.slice(dot) : '';
    let candidate = basename;
    for (let attempt = 1; attempt <= 200; attempt++) {
      let exists = false;
      try {
        await dirHandle.getFileHandle(candidate, { create: false });
        exists = true;
      } catch (_) {
        exists = false;
      }
      if (!exists) break;
      candidate = `${stem} (${attempt})${ext}`;
    }
    const fileHandle = await dirHandle.getFileHandle(candidate, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(blob);
    await writable.close();
    return candidate;
  }
  async function saveBatchSheetCsv(records, cfg) {
    if (!Array.isArray(records) || !records.length) return;
    if (cfg && cfg.dirHandle) {
      try {
        let existingText = '';
        try {
          const existingHandle = await cfg.dirHandle.getFileHandle('000_文案对照表.csv', { create: false });
          const file = await existingHandle.getFile();
          existingText = await file.text();
        } catch (_) {}
        const csvName = '000_文案对照表.csv';
        let finalContent;
        if (existingText && /^(?:\uFEFF)?序号,/.test(existingText)) {
          const prefix = existingText.endsWith('\n') ? existingText : existingText + '\r\n';
          finalContent = prefix + buildBatchSheetCsvLines(records).join('\r\n') + '\r\n';
        } else {
          finalContent = buildBatchSheetCsv(records);
        }
        const fileHandle = await cfg.dirHandle.getFileHandle(csvName, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(new Blob([finalContent], { type: 'text/csv;charset=utf-8;' }));
        await writable.close();
        return;
      } catch (_) { /* Fallback cleanly to browser downloads below */ }
    }
    const relDir = ElevenApiPool.normalizeRelativeFolder(cfg.baseFolder, cfg.folder, Boolean(cfg.nestedFolder));
    const csvPath = `${relDir}/000_文案对照表.csv`;
    const csvContent = buildBatchSheetCsv(records);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    try {
      await new Promise(resolve => {
        chrome.downloads.download({ url, filename: csvPath, saveAs: false, conflictAction: 'uniquify' }, () => {
          if (chrome.runtime && chrome.runtime.lastError) { /* ignore optional CSV backup failure */ }
          resolve();
        });
      });
    } catch (_) {
    } finally {
      setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, 2000);
    }
  }
  async function copyTextsToSheet() {
    const cards = ui.container ? Array.from(ui.container.querySelectorAll('.card')) : [];
    let rows = cards.map(c => {
      const ta = c.querySelector('textarea');
      return ta ? ta.value.trim() : '';
    }).filter(Boolean);
    let fromBackup = false;
    if (rows.length === 0 && Array.isArray(state.lastBatchSheetRows) && state.lastBatchSheetRows.length > 0) {
      rows = state.lastBatchSheetRows.map(r => String(r && r.text || '').trim()).filter(Boolean);
      fromBackup = true;
    }
    if (rows.length === 0) {
      setStatus('当前没有可复制的文案', 'error');
      return;
    }
    const cleanRows = rows.map(t => t.replace(/[\r\n\t]+/g, ' ').trim());
    const sheetText = cleanRows.join('\n');
    await writeTextToClipboard(sheetText);
    if (ui.copySheetBtn) {
      const prev = ui.copySheetBtn.textContent;
      ui.copySheetBtn.textContent = `✅ 已复制 (${cleanRows.length}段)`;
      setTimeout(() => { if (ui.copySheetBtn) ui.copySheetBtn.textContent = prev || '📋 复制到表格'; }, 1800);
    }
    setStatus(fromBackup
      ? `📋 已从刚完成的任务恢复并复制 ${cleanRows.length} 段文案（可直接 Ctrl+V 粘贴到谷歌表格/Excel）`
      : `📋 已复制 ${cleanRows.length} 段文案到剪贴板（可直接 Ctrl+V 粘贴到谷歌表格/Excel，每段占一行）`);
  }
  if (ui.copySheetBtn) {
    ui.copySheetBtn.addEventListener('click', () => { copyTextsToSheet(); });
  }
  if (ui.clearBtn) ui.clearBtn.addEventListener('click', () => {
    if (state.batchRunning || !confirm('确认清空列表?')) return;
    stopActivePreview();
    ui.container.querySelectorAll('.card').forEach(card => ElevenAudioStore.remove(card.taskData.id).catch(() => {}));
    ui.container.innerHTML = ''; addCard(); saveCards(); updateStats();
    batchJobs = []; ui.batchProgress.textContent = '等待开始'; ui.batchProgressBar.value = 0;
  });

  function getBulkTexts() { return bulkLoadedTexts || ElevenApiPool.splitTexts(ui.bulkText.value, ui.bulkMode.value); }
  function updateBulkPreview() {
    const raw = getBulkTexts();
    if (raw.length) {
      const expanded = ElevenApiPool.expandOverThreeMinutes(raw, { speed: currentSpeechSpeed() });
      if (expanded.splitCount > 0) {
        ui.bulkPreview.textContent = `${raw.length} 段（含 ${expanded.splitCount} 段超3分，导入后可点上方红钮拆分）`;
        return;
      }
    }
    ui.bulkPreview.textContent = `${raw.length} 段`;
  }
  ui.bulkBtn.addEventListener('click', () => { if (!state.batchRunning) { ui.bulkModal.classList.remove('hidden'); updateBulkPreview(); } });
  ui.closeBulkBtn.addEventListener('click', () => ui.bulkModal.classList.add('hidden'));
  ui.bulkText.addEventListener('input', () => { bulkLoadedTexts = null; updateBulkPreview(); });
  ui.bulkMode.addEventListener('change', () => { bulkLoadedTexts = null; updateBulkPreview(); });
  ui.bulkFileBtn.addEventListener('click', () => ui.bulkFile.click());
  ui.bulkFile.addEventListener('change', async () => {
    try {
      const texts = [];
      for (const file of ui.bulkFile.files) {
        const content = await file.text();
        if (file.name.toLowerCase().endsWith('.json')) {
          const data = JSON.parse(content);
          const items = Array.isArray(data) ? data : data.texts || data.saved_cards || data.saved_jobs;
          if (!Array.isArray(items)) throw new Error('JSON 文案须为数组，或包含 texts 数组。');
          texts.push(...items.map(item => typeof item === 'string' ? item : item && item.text || '').filter(text => text.trim()));
        } else texts.push(...ElevenApiPool.splitTexts(content, ui.bulkMode.value));
      }
      bulkLoadedTexts = texts;
      ui.bulkText.value = texts.join('\n\n');
      updateBulkPreview();
    } catch (error) { showError(`导入文案失败：${error.message}`); }
    ui.bulkFile.value = '';
  });
  ui.confirmBulkBtn.addEventListener('click', () => {
    if (state.batchRunning) return;
    const rawTexts = getBulkTexts();
    if (!rawTexts.length) return;
    const expanded = ElevenApiPool.expandOverThreeMinutes(rawTexts, { speed: currentSpeechSpeed() });
    const autoPrependEl = document.getElementById('autoPrependTagToggle');
    const prefixInputEl = document.getElementById('prefixTagInput');
    const activePrefix = (autoPrependEl && autoPrependEl.checked && prefixInputEl && prefixInputEl.value.trim())
      ? normalizeBracketTag(prefixInputEl.value)
      : '';
    const texts = activePrefix ? rawTexts.map(t => prependTagToText(t, activePrefix)) : rawTexts;
    const fragment = document.createDocumentFragment();
    ui.container.querySelectorAll('.card').forEach(card => { if (!card.querySelector('textarea').value.trim()) card.remove(); });
    texts.forEach((text) => {
      const c = addCard(text, false);
      fragment.appendChild(c);
    });
    ui.container.appendChild(fragment);
    refreshIndexes(); saveCards(); updateStats();
    ui.bulkText.value = ''; bulkLoadedTexts = null; ui.bulkModal.classList.add('hidden');
    setStatus(expanded.splitCount > 0
      ? `⚠️ 已加入 ${texts.length} 段文案（含 ${expanded.splitCount} 段超 3 分钟，如需拆分请点击上方红色按钮）`
      : `已加入 ${texts.length} 段文案${activePrefix ? '（已自动在开头加上标签）' : ''}`);
  });

  // ==========================================
  // 5. Voice ID 验证逻辑
  // ==========================================
  if (ui.checkVoiceIdBtn) {
    ui.checkVoiceIdBtn.addEventListener('click', () => {
      const id = ui.customVoiceId.value.trim();
      if (!id) return setStatus('请输入 ID', 'error');

      const exists = state.voiceList.find(v => v.voice_id === id);
      if (exists) {
        ui.voiceSearch.value = '';
        ui.voice.value = '';
        preferredVoice = id;
        renderVoiceLibraries();
        const family = [...state.voiceFamilies.values()].find(item => item.voiceIds.has(id));
        ui.voice.value = family ? family.id : id;
        preferredVoice = ui.voice.value;
        ui.customVoiceId.value = '';
        chrome.storage.local.set({ xi_voice: id, xi_voice_family: family ? family.id : '', custom_voice_id: '' });
        renderVoicePoolSummary();
        setStatus(`已选中: ${exists.name}`);
        return;
      }
      setStatus('正在验证 ID...');
      checkVoiceIdFromApi(id);
    });
  }

  async function checkVoiceIdFromApi(id) {
    if (!state.currentKey) return;
    try {
      const res = await fetch(`https://api.elevenlabs.io/v1/voices/${id}`, { headers: { 'xi-api-key': state.currentKey } });
      if (res.ok) {
        const data = await res.json();
        if (data.voice_id !== id) throw new Error('返回的 Voice ID 不匹配');
        const opt = document.createElement('option');
        opt.value = data.voice_id;
        opt.textContent = `✅ [验证通过] ${data.name}`;
        opt.selected = true;
        ui.voice.prepend(opt);
        ui.customVoiceId.value = '';
        preferredVoice = id;
        chrome.storage.local.set({ xi_voice: id, custom_voice_id: '' });
        renderVoicePoolSummary();
        setStatus(`ID 有效: ${data.name}`);
      } else {
        setStatus(await readElevenError(res, 'Voice ID 验证失败'), 'error');
      }
    } catch (e) {
      setStatus(`验证失败：${e.message || '网络错误'}`, 'error');
    }
  }

  // ==========================================
  // 6. 核心生成逻辑 (Batch Generate)
  // ==========================================
  function getPoolKeys() {
    const seen = new Set();
    const keys = state.keys.filter(item => {
      if (seen.has(item.key)) return false;
      seen.add(item.key); return true;
    });
    if (keys.length || !state.currentKey || state.keys.length) return keys;
    return [{ key: state.currentKey, alias: '当前账号' }];
  }

  function renderPoolControls() {
    if (poolRenderTimer !== null) { clearTimeout(poolRenderTimer); poolRenderTimer = null; }
    const items = getPoolKeys();
    const summary = ElevenApiPool.summarize(items.map(item => {
      const info = state.quotaListCache[item.key];
      return { key: item.key, scanned: Boolean(info), remaining: info && info.left, accountId: info && info.accountId,
        disabled: info && info.disabled, invalid: info && info.invalid, quotaState: info && info.quotaState,
        limited: info && info.limited, ceiling: info && info.ceiling };
    }));
    state.poolSummary = summary;
    const balance = summary.known || (summary.total && summary.scanned === summary.total && !summary.unknown) ? summary.remaining.toLocaleString() : '--';
    ui.quotaDisplay.textContent = balance;
    ui.poolApiCount.textContent = `${summary.total.toLocaleString()} 个 API`;
    ui.statusDot.classList.toggle('active', summary.available > 0 || summary.unknown > 0);
    ui.poolSummary.textContent = summary.total ? `已扫描 ${summary.scanned}/${summary.total} · 有额度 ${summary.available}\n用尽 ${summary.exhausted} · 额度权限 ${summary.permissions} · 访问受限 ${summary.restricted}\n未知 ${summary.unknown} · 确认无效 ${summary.invalid}${summary.limited ? ` · 临时受限 ${summary.limited}` : ''}` : '暂无 API';
    ui.remainChars.textContent = `综合额度: ${balance} credits`;
    renderVoiceLibraries();
    renderVoicePoolSummary();
    refreshQueryDetails();
    return summary;
  }

  function schedulePoolRender() {
    if (poolRenderTimer !== null) return;
    poolRenderTimer = setTimeout(() => { poolRenderTimer = null; renderPoolControls(); }, 200);
  }

  function saveQuotaSnapshot() {
    clearTimeout(quotaSaveTimer);
    quotaSavePromise = quotaSavePromise.catch(() => {}).then(writeQuotaSnapshot);
    return quotaSavePromise;
  }

  function writeQuotaSnapshot() {
    const records = getPoolKeys().filter(item => state.quotaListCache[item.key]).map(item => {
      const info = { ...state.quotaListCache[item.key] };
      if (!Number.isFinite(info.ceiling)) delete info.ceiling;
      return { key: item.key, info };
    });
    const keys = new Set(getPoolKeys().map(item => item.key));
    const access = [...state.voiceAccessCache.values()].filter(info => keys.has(info.key) && Date.now() - info.ts < 300000);
    const skips = state.generationSkips.values().filter(record => keys.has(record.key));
    return writeLocal({ pool_quota_cache: records, voice_access_cache: access, generation_skip_cache: skips });
  }

  function scheduleQuotaSave() {
    clearTimeout(quotaSaveTimer);
    quotaSaveTimer = setTimeout(() => saveQuotaSnapshot().catch(() => setStatus('额度快照保存失败，账号未改变', 'error')), 500);
  }

  function schedulePoolScan() {
    if (!state.ready || state.batchRunning) return;
    clearTimeout(poolScanTimer);
    poolScanTimer = setTimeout(() => { renderPoolControls(); scanPool(); updateStats(); }, 400);
  }

  async function scanPool(force = false) {
    if (poolScanning) {
      await poolScanning;
      const missing = getPoolKeys().some(item => !ElevenVoiceIndex.freshQuota(state.quotaListCache[item.key]));
      if (force || missing) return scanPool(force);
      return;
    }
    const items = getPoolKeys().map(item => ({ ...item }));
    ui.scanPoolBtn.disabled = true;
    ui.scanPoolBtn.textContent = '扫描中';
    let cursor = 0;
    poolScanning = (async () => {
      await Promise.all(Array.from({ length: Math.min(QUOTA_SCAN_CONCURRENCY, items.length) }, async () => {
        while (cursor < items.length && (!state.batchRunning || !state.pauseRequested)) {
          const item = items[cursor++];
          await getQuotaInfo(item.key, force);
          schedulePoolRender();
        }
      }));
    })();
    try { await poolScanning; }
    finally {
      poolScanning = null;
      ui.scanPoolBtn.disabled = state.batchRunning;
      ui.scanPoolBtn.textContent = '扫描额度';
      renderPoolControls();
      updateStats();
      const current = state.quotaListCache[state.currentKey];
      if (!state.batchRunning && current && current.disabled) {
        const replacement = getPoolKeys().find(item => state.quotaListCache[item.key] && !state.quotaListCache[item.key].disabled);
        if (replacement) switchKey(replacement.key);
      }
    }
  }

  async function fetchWithTimeout(url, options, timeout = 20000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try { return await fetch(url, { ...options, signal: controller.signal }); }
    catch (error) {
      const msg = String(error?.message || '');
      const isBadHeaderKey = /bytestring|invalid value.*headers|headers.*invalid value|iso-8859-1/i.test(msg);
      const isTimeout = error.name === 'AbortError' || /signal is aborted|aborted without reason/i.test(msg);
      const failure = new Error(isBadHeaderKey ? 'API Key 含有无效字符或空格，无法建立连接' : isTimeout ? '请求超时，请检查网络或代理连接' : (msg || '查询请求未成功'));
      failure.name = error.name || 'Error';
      if (isBadHeaderKey) {
        failure.status = 400;
        failure.code = 'invalid_api_key_format';
      } else {
        failure.code = isTimeout ? 'query_timeout' : 'query_network_error';
      }
      failure.timeoutMs = isTimeout ? timeout : 0;
      throw failure;
    }
    finally { clearTimeout(timer); }
  }

  function queryErrorInfo(error, key, endpoint) {
    const redact = value => String(value || '').split(key).join('[已隐藏]').slice(0, 500);
    return { httpStatus: Number(error.status) || 0, errorCode: redact(error.code),
      errorMessage: redact(error.rawMessage || error.message), message: redact(error.message), errorType: error.name || '',
      timeoutMs: Number(error.timeoutMs) || 0, endpoint };
  }
  function queryResponseError(message, code) {
    return Object.assign(new Error(message), { status: 200, code, rawMessage: message });
  }
  async function readQuotaResponse(response) {
    if (!response.ok) throw await createApiError(response, '额度扫描失败');
    let data;
    try { data = await response.json(); }
    catch { throw queryResponseError('额度接口返回的内容不是有效 JSON，无法读取额度。', 'invalid_quota_response'); }
    const balance = ElevenApiKeys.quotaBalance(data);
    if (!balance) throw Object.assign(queryResponseError('额度接口没有返回有效的 character_limit / character_count，不能据此判定额度为零。', 'invalid_quota_response'),
      { accountId: typeof data?.user_id === 'string' ? data.user_id : '' });
    return { ...balance, accountId: typeof data.user_id === 'string' ? data.user_id : '' };
  }

  async function acquireQuotaSlot() {
    if (quotaRequestRunning < QUOTA_SCAN_CONCURRENCY) { quotaRequestRunning++; return; }
    await new Promise(resolve => quotaWaiters.push(resolve));
  }

  function releaseQuotaSlot() {
    if (quotaWaiters.length) quotaWaiters.shift()();
    else quotaRequestRunning--;
  }

  async function getQuotaInfo(key, force = false) {
    const cached = state.quotaListCache[key];
    if (!force && ElevenVoiceIndex.freshQuota(cached)) return cached;
    if (quotaRequests.has(key)) return quotaRequests.get(key);
    const request = (async () => {
      await acquireQuotaSlot();
      let info;
      let endpoint = '/v1/user';
      const attempts = [];
      let accountId = cached?.accountId || '';
      try {
        if (/[^\x21-\x7e]/.test(String(key || ''))) {
          throw Object.assign(new Error('API Key 含有无效字符或空格，无法建立连接'), { status: 400, code: 'invalid_api_key_format' });
        }
        const headers = { 'xi-api-key': key };
        let res = await fetchWithTimeout('https://api.elevenlabs.io/v1/user', { headers });
        let result;
        try { result = await readQuotaResponse(res); }
        catch (firstError) {
          if (!(res.status === 403 && ElevenApiKeys.quotaErrorState(firstError) !== 'restricted') && firstError.code !== 'invalid_quota_response') throw firstError;
          if (firstError.accountId) accountId = firstError.accountId;
          attempts.push(queryErrorInfo(firstError, key, endpoint));
          endpoint = '/v1/user/subscription'; res = await fetchWithTimeout('https://api.elevenlabs.io' + endpoint, { headers });
          result = await readQuotaResponse(res);
        }
        info = { ...result, accountId: result.accountId || accountId, quotaState: 'ok', httpStatus: 200, endpoint, ts: Date.now() };
      } catch (error) {
        const quotaState = ElevenApiKeys.quotaErrorState(error);
        info = { left: null, disabled: ['invalid', 'restricted'].includes(quotaState),
          invalid: quotaState === 'invalid', quotaState, accountId, ...queryErrorInfo(error, key, endpoint), queryAttempts: attempts, ts: Date.now() };
      } finally { releaseQuotaSlot(); }
      if (state.quotaListCache[key]?.accountId !== info.accountId) allocationCache = null;
      state.quotaListCache[key] = info;
      if (activePool && Array.isArray(activePool.entries)) {
        for (const poolEntry of activePool.entries) {
          if (poolEntry.key === key || (info.accountId && poolEntry.accountId === info.accountId)) {
            if (info.disabled) poolEntry.disabled = true;
            if (info.quotaState === 'quota') {
              poolEntry.account.remaining = 0;
              poolEntry.ceiling = 0;
            } else if (Number.isFinite(info.left)) {
              poolEntry.account.remaining = poolEntry.account.remaining === null ? info.left : Math.min(poolEntry.account.remaining, info.left);
              if (info.left <= 0) poolEntry.ceiling = 0;
            }
          }
        }
      }
      scheduleQuotaSave();
      schedulePoolRender();
      return info;
    })();
    quotaRequests.set(key, request);
    try { return await request; }
    finally { quotaRequests.delete(key); }
  }

  async function createApiError(resp, fallback) {
    let detail = {};
    try { const data = await resp.clone().json(); detail = data.detail || data; } catch (error) { }
    const code = typeof detail === 'object' ? detail.code || detail.status || detail.type || '' : '';
    const message = typeof detail === 'string' ? detail : detail.message || fallback;
    const error = new Error(explainElevenError(resp.status, code, message, typeof detail === 'object' ? detail.param : '') || message);
    error.code = code;
    error.rawMessage = message;
    error.param = typeof detail === 'object' ? detail.param || '' : '';
    error.status = resp.status;
    const retryAfter = resp.headers.get('retry-after');
    error.retryAfterMs = retryAfter ? (Number.isFinite(Number(retryAfter)) ? Number(retryAfter) * 1000 : Math.max(0, Date.parse(retryAfter) - Date.now())) : 0;
    return error;
  }

  /** Preflight check shared by batch generation and single-card preview. */
  async function preflightAccountEntry(entry, text, model, poolInstance) {
    const aliasLabel = `${entry.alias || '未命名账号'} (••••${String(entry.key || '').slice(-4)})`;
    if (/[^\x21-\x7e]/.test(String(entry.key || ''))) {
      throw Object.assign(new Error(`【${aliasLabel}】API Key 含有无效字符或空格，无法建立连接`), {
        status: 400, kind: 'key', code: 'invalid_api_key_format'
      });
    }
    let info = state.quotaListCache[entry.key];
    const recentPermissionSkip = Boolean(info && info.quotaState === 'permission' && Number.isFinite(info.ts) && Date.now() - info.ts < 1800000);
    const knownExhaustedSkip = Boolean(info && !info.needsQuotaRefresh && Number.isFinite(info.left) && info.left <= 0 &&
      Number.isFinite(info.ts) && info.ts <= Date.now() && (!info.resetUnix || info.resetUnix * 1000 > Date.now()));
    let fetchedNow = false;
    if (!ElevenVoiceIndex.freshQuota(info) && !recentPermissionSkip && !knownExhaustedSkip) {
      info = await getQuotaInfo(entry.key);
      fetchedNow = true;
    }
    info = state.quotaListCache[entry.key] || info;
    if (!info) return;
    if (info.disabled) throw Object.assign(new Error(info.message || 'API 不可用'), {
      preflight: true, status: info.httpStatus || (info.invalid ? 401 : 403), code: info.errorCode || (info.invalid ? 'invalid_api_key' : 'workspace_access_denied')
    });
    if (info.quotaState === 'quota') {
      entry.account.remaining = 0;
      entry.ceiling = 0;
      throw Object.assign(new Error('当前账号额度受限 (You have 0 credits remaining)'), { preflight: true, status: 401, code: 'quota_exceeded' });
    }
    const requiredCost = ElevenApiPool.estimateCost(text, model);
    if (fetchedNow && info.quotaState === 'network' && !info.httpStatus) {
      const hasOther = poolInstance && poolInstance.entries.some(other =>
        other.key !== entry.key && !other.disabled && other.ceiling >= requiredCost &&
        (other.account.remaining === null || other.account.remaining >= requiredCost)
      );
      if (hasOther) {
        throw Object.assign(new Error(info.message || '网络预检无法连接 ElevenLabs，已自动跳过此账号 12 小时'), {
          kind: 'key', skipScope: 'uncertain', code: 'preflight_network_unreachable'
        });
      }
    }
    if (Number.isFinite(info.left)) {
      entry.account.remaining = info.left;
      if (info.left < requiredCost) {
        entry.ceiling = Math.min(entry.ceiling, Math.max(0, info.left));
        throw Object.assign(new Error(`当前账号额度不足 (You have ${info.left} credits remaining)`), { preflight: true, status: 401, code: 'quota_exceeded' });
      }
    }
  }

  function lockBatch(locked) {
    if (locked) stopActivePreview();
    state.batchRunning = locked;
    ui.pauseBtn.disabled = !locked || state.pauseRequested;
    for (const element of document.querySelectorAll('input, select, textarea, button, .del-btn')) {
      if (['pauseBatchBtn', 'themeToggle', 'closeErrorBtn', 'confirmErrorBtn', 'closeSettingsBtn'].includes(element.id)) continue;
      if (element.tagName === 'SPAN') element.style.pointerEvents = locked ? 'none' : '';
      else if (locked) { element.dataset.wasDisabled = String(element.disabled); element.disabled = true; }
      else if (element.dataset.wasDisabled !== undefined) { element.disabled = element.dataset.wasDisabled === 'true'; delete element.dataset.wasDisabled; }
    }
    ui.accountCard.style.pointerEvents = locked ? 'none' : '';
    ui.accountDropdown.classList.add('hidden');
    ui.settingsModal.classList.add('hidden');
    ui.scanPoolBtn.disabled = locked || Boolean(poolScanning);
    ui.refreshModels.disabled = locked || modelLoading;
    syncKeyMaintenanceControls();
    updateStats();
  }

  function updateBatchProgress() {
    if (!batchJobs.length) return;
    const count = status => batchJobs.filter(job => job.card.dataset.status === status).length;
    const done = count('done');
    const failed = count('failed') + count('uncertain') + count('download_failed');
    const running = count('running') + count('downloading') + count('waiting');
    ui.batchProgress.textContent = `${activeMultiVoicePrefix}${state.pauseRequested ? '已暂停 · ' : ''}完成 ${done}/${batchJobs.length} · 失败 ${failed} · 处理中 ${running}`;
    ui.batchProgressBar.max = batchJobs.length;
    ui.batchProgressBar.value = done + failed;
  }

  function setTaskStatus(card, status, entry = null, message = '', persist = true) {
    const labels = { pending: '待生成', waiting: '等待中', running: '生成中', downloading: '下载中', done: '已完成', failed: '失败', uncertain: '待确认', download_failed: '下载失败' };
    card.dataset.status = status;
    if (entry) card.taskData.account = entry.alias;
    card.taskData.message = message;
    card.querySelector('.task-status').textContent = `${labels[status] || status}${card.taskData.account ? ` · ${card.taskData.account}` : ''}`;
    card.querySelector('.task-message').textContent = message;
    const retry = card.querySelector('.task-retry');
    retry.classList.toggle('hidden', !['done', 'uncertain', 'download_failed'].includes(status));
    retry.textContent = status === 'download_failed' ? '重试下载' : '重新生成';
    retry.disabled = state.batchRunning;
    if (status === 'done' && ui.autoDelete.checked && !card._suppressAutoDelete) {
      card.remove();
      ElevenAudioStore.remove(card.taskData.id).catch(() => {});
      refreshIndexes();
    }
    if (persist) { saveCards(); updateBatchProgress(); updateStats(); }
  }

  if (ui.scanPoolBtn) ui.scanPoolBtn.addEventListener('click', () => scanPool(true));
  ui.poolConcurrency.addEventListener('change', () => {
    state.concurrency = Number(ui.poolConcurrency.value);
    chrome.storage.local.set({ pool_concurrency: state.concurrency });
  });
  ui.voicePriorityPolicy.addEventListener('change', async () => {
    if (state.batchRunning || state.keyMaintenance) { ui.voicePriorityPolicy.value = state.voicePriority; return; }
    const next = ui.voicePriorityPolicy.value === 'protect' ? 'protect' : 'prefer';
    setKeyMaintenance(true);
    try {
      await writeLocal({ pool_voice_priority: next });
      state.voicePriority = next;
      allocationCache = null;
      renderVoicePoolSummary();
      if (!ui.settingsModal.classList.contains('hidden')) renderKeyList();
    } catch {
      ui.voicePriorityPolicy.value = state.voicePriority;
      setStatus('分配策略保存失败，原策略和账号已保留', 'error');
    } finally { setKeyMaintenance(false); }
  });
  ui.customVoiceId.addEventListener('input', () => {
    chrome.storage.local.set({ custom_voice_id: ui.customVoiceId.value.trim() });
    renderVoicePoolSummary();
    if (!ui.settingsModal.classList.contains('hidden')) renderKeyList();
  });
  let activeExternalAbortController = null;
  ui.pauseBtn.addEventListener('click', () => {
    state.pauseRequested = true;
    ui.pauseBtn.disabled = true;
    if (activeExternalAbortController) {
      try { activeExternalAbortController.abort(); } catch (_) {}
    }
    setStatus('暂停中，等待正在生成的文案完成');
  });
  window.addEventListener('beforeunload', event => {
    if (state.batchRunning) { event.preventDefault(); event.returnValue = ''; }
  });

  async function downloadSrtFile(audioPathOrName, srtText, cfg) {
    if (!state.exportSrt || !srtText) return;
    const raw = String(audioPathOrName || 'audio.mp3');
    const srtTarget = /\.(mp3|wav|mp4|m4a|ogg|aac|flac|webm|opus)$/i.test(raw)
      ? raw.replace(/\.[^.]+$/, '.srt')
      : `${raw}.srt`;
    const blob = new Blob([srtText], { type: 'text/plain;charset=utf-8' });
    if (cfg && cfg.dirHandle) {
      const srtBasename = srtTarget.split('/').pop();
      await writeBlobToDirectory(cfg.dirHandle, srtBasename, blob);
      return;
    }
    const url = URL.createObjectURL(blob);
    try {
      await new Promise((resolve) => {
        chrome.downloads.download({ url, filename: srtTarget, saveAs: false, conflictAction: 'uniquify' }, () => resolve());
      });
    } finally {
      setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, 2000);
    }
  }

  async function runExternalEngineBatch(initialJobs, allJobCards) {
    const TtsProviders = window.ElevenTtsProviders;
    if (!TtsProviders) return showError('扩展音频引擎模块未加载，请刷新插件重试。');
    const engine = state.ttsEngine;
    if (engine === 'gemini') syncUnsavedGeminiKeysFromSidebar();
    if (engine === 'freekey') syncUnsavedFreeKeysFromSidebar();
    const voiceTargets = resolveBatchVoiceTargets();
    if (!voiceTargets.length) {
      return showError(state.multiVoiceEnabled ? '请先在左侧「多选声音批量生成」中勾选至少 1 个声音。' : '请先选择一个可用声音。');
    }
    const needsGeminiKey = engine === 'gemini' && voiceTargets.some(t => !TtsProviders.isKeylessGoogleVoice(t.id));
    if (needsGeminiKey && !state.geminiKeys.length) {
      if (ui.geminiKeyDrawer) ui.geminiKeyDrawer.classList.remove('hidden');
      return showError('当前选中的 Gemini 拟真音色需要免费 Gemini API Key（用免费 Gmail 在 Google AI Studio 领取）；若不想填 Key，可直接选择「🌐 免Key直连」音色立即生成！');
    }
    const activeFreeProvider = engine === 'freekey' ? (state.freeKeyProvider || 'speechify') : '';
    if (engine === 'freekey') {
      const neededProviders = new Set(voiceTargets.map(t => detectFreeProviderFromVoiceId(t.id)));
      for (const prov of neededProviders) {
        if (!getFreeKeys(prov).length) {
          if (ui.freeKeyDrawer) ui.freeKeyDrawer.classList.remove('hidden');
          const meta = getFreeProviderMeta(prov);
          return showError(`请先在左侧「🆓 免费 Key -> ${meta.name}」中填入至少 1 个免费的 ${meta.name} API Key（免信用卡领取）。`);
        }
      }
    }
    let activeDirHandle = state.linkedDirHandle || null;
    if (activeDirHandle) {
      const granted = await ensureDirectoryPermission(activeDirHandle, 'readwrite', true);
      if (!granted) {
        return showError(`未获得本地文件夹「${activeDirHandle.name}」的读写权限。\n请点击生成并在弹窗中允许权限，或点击文件夹旁的「✕」改回默认下载目录。`);
      }
    }

    batchJobs = initialJobs;
    const sourceItems = batchJobs.map(job => ({ card: job.card, text: job.text, initialIndex: job.card.taskData.index }));
    const onScreenBaseMax = allJobCards.reduce((maxVal, item) =>
      !['pending', 'failed'].includes(item.card.dataset.status) && item.card.taskData.index > maxVal ? item.card.taskData.index : maxVal, 0);
    const failedCardsInMulti = new Set();
    let multiProblemCount = 0;
    const uniqueSheetByCardId = new Map();
    const useVoiceSubfolder = Boolean(state.multiVoiceEnabled && state.autoVoiceSubfolder);
    const engineLabel = engine === 'gemini'
      ? (needsGeminiKey ? 'Gemini TTS' : 'Google 免费语音')
      : engine === 'freekey'
        ? getFreeProviderMeta(activeFreeProvider).name
        : '微软 Edge';
    const defaultExt = engine === 'gemini' ? (needsGeminiKey ? 'wav' : 'mp3') : 'mp3';

    state.pauseRequested = false;
    activePool = null;
    activeExternalAbortController = new AbortController();
    lockBatch(true);

    try {
      for (let vIdx = 0; vIdx < voiceTargets.length; vIdx++) {
        if (state.pauseRequested) break;
        const target = voiceTargets[vIdx];
        const isLastVoice = vIdx === voiceTargets.length - 1;
        const voiceDirName = useVoiceSubfolder
          ? (ElevenApiPool.sanitizeFilenameSegment(target.name, 40) || ElevenApiPool.sanitizeFilenameSegment(target.id, 40) || `Voice_${vIdx + 1}`)
          : '';
        const targetSubfolder = useVoiceSubfolder
          ? (state.folder ? `${state.folder}/${voiceDirName}` : voiceDirName)
          : state.folder;
        let targetDirHandle = activeDirHandle;
        if (activeDirHandle && useVoiceSubfolder) {
          targetDirHandle = await activeDirHandle.getDirectoryHandle(voiceDirName, { create: true });
        }

        activeBatchVoiceId = target.id;
        activeMultiVoicePrefix = voiceTargets.length > 1 ? `声音 ${vIdx + 1}/${voiceTargets.length}「${target.name}」 · ` : '';

        if (vIdx > 0) {
          batchJobs = sourceItems.filter(s => s.card && s.card.isConnected).map(s => {
            s.card.taskData.index = 0;
            s.card.taskData.account = '';
            s.card.taskData.downloadId = null;
            return { card: s.card, index: 0, text: s.text };
          });
          if (!batchJobs.length) break;
        }

        const folderScan = await scanCurrentFolderSequence(targetSubfolder, targetDirHandle);
        const padWidth = state.continueFolderSeq && folderScan.padWidth ? folderScan.padWidth : 4;
        const onScreenFloor = (vIdx === 0 && !useVoiceSubfolder) ? onScreenBaseMax : 0;
        const assignedIndices = ElevenApiPool.assignSequenceIndices(
          batchJobs.map(job => ({ cardIndex: vIdx === 0 ? job.card.taskData.index : 0 })),
          { scan: folderScan, continueSeq: state.continueFolderSeq, onScreenMaxIndex: onScreenFloor }
        );
        batchJobs.forEach((job, idx) => {
          job.index = assignedIndices[idx];
          job.card.taskData.index = job.index;
          job.card._suppressAutoDelete = !isLastVoice || failedCardsInMulti.has(job.card);
          setTaskStatus(job.card, 'pending', null, '', false);
        });

        const cfg = {
          fileExt: defaultExt,
          baseFolder: state.baseFolder,
          includeVoiceInName: Boolean(state.includeVoiceInName),
          voice: target.id,
          voiceName: target.name,
          folder: targetSubfolder,
          nestedFolder: useVoiceSubfolder,
          padWidth,
          dirHandle: targetDirHandle
        };
        const batchSpeed = engine === 'edge'
          ? Math.max(0.5, Math.min(2, 1 + state.edgeRate / 100))
          : (engine === 'freekey' && detectFreeProviderFromVoiceId(target.id) === 'deepgram')
            ? state.deepgramSpeed
            : 1;
        const batchSheetRecords = batchJobs.map(job => {
          const est = ElevenApiPool.estimateDuration(job.text, { speed: batchSpeed });
          const fullPath = buildDownloadPath(job.text, cfg, job.index);
          const audioFilename = fullPath.split('/').pop();
          return {
            jobId: job.card.taskData.id,
            index: job.index,
            indexLabel: ElevenApiPool.formatSequenceNumber(job.index, cfg.padWidth || 4),
            audioFilename,
            splitNote: job.card.dataset.splitNote || '原段',
            chars: Array.from(job.text).length,
            duration: est.formatted,
            status: '待生成',
            text: job.text,
            downloaded: false
          };
        });
        for (const rec of batchSheetRecords) {
          if (!uniqueSheetByCardId.has(rec.jobId)) uniqueSheetByCardId.set(rec.jobId, rec);
        }
        state.lastBatchSheetRows = voiceTargets.length > 1 ? [...uniqueSheetByCardId.values()] : batchSheetRecords;
        try { if (typeof localStorage !== 'undefined') localStorage.setItem('elevenlabs_last_batch_rows', JSON.stringify(state.lastBatchSheetRows)); } catch (_) {}
        saveCards(); updateBatchProgress();

        const engineIcon = engine === 'gemini' ? '✨' : engine === 'freekey' ? '🆓' : '🌐';
        setStatus(voiceTargets.length > 1
          ? `${engineIcon} [${engineLabel}] 正在生成声音 ${vIdx + 1}/${voiceTargets.length}：「${target.name}」`
          : `${engineIcon} [${engineLabel}] 开始批量生成...`);

        let cursor = 0;
        const targetFreeProvider = engine === 'freekey' ? detectFreeProviderFromVoiceId(target.id) : '';
        const concurrencyCap = (engine === 'freekey' && targetFreeProvider === 'speechify')
          ? Math.max(1, Math.min(state.concurrency || 2, getFreeKeys('speechify').length || 1))
          : (state.concurrency || 2);
        const workerCount = Math.max(1, Math.min(concurrencyCap, batchJobs.length));
        const runWorker = async () => {
          while (!state.pauseRequested) {
            const idx = cursor++;
            if (idx >= batchJobs.length) return;
            const job = batchJobs[idx];
            const rec = batchSheetRecords.find(r => r.jobId === job.card.taskData.id);
            const aliasEntry = { alias: engineLabel };
            setTaskStatus(job.card, 'running', aliasEntry, `正在调用 ${engineLabel}...`);
            try {
              const synthRes = engine === 'gemini'
                ? await TtsProviders.synthesizeGemini({
                  text: job.text,
                  voiceId: target.id,
                  keys: state.geminiKeys,
                  model: state.geminiModel,
                  style: state.geminiStyle,
                  customPrompt: state.geminiCustomPrompt,
                  signal: activeExternalAbortController.signal
                })
                : engine === 'freekey'
                  ? await synthesizeWithFreeKeyProvider({
                    text: job.text,
                    voiceId: target.id,
                    provider: targetFreeProvider,
                    signal: activeExternalAbortController.signal
                  })
                  : await TtsProviders.synthesizeEdge({
                    text: job.text,
                    voiceId: target.id,
                    rate: state.edgeRate,
                    pitch: state.edgePitch,
                    signal: activeExternalAbortController.signal
                  });

              const finalCfg = { ...cfg, fileExt: synthRes.ext || defaultExt };
              const filename = buildDownloadPath(job.text, finalCfg, job.index);
              const basename = filename.split('/').pop();
              const saved = { blob: synthRes.blob, filename, basename };
              setTaskStatus(job.card, 'downloading', aliasEntry, '正在保存音频...');
              const writtenName = await downloadAudio(job.card, saved, cfg.dirHandle);
              if (state.exportSrt && synthRes.srt) {
                await downloadSrtFile(cfg.dirHandle ? (writtenName || basename) : filename, synthRes.srt, finalCfg).catch(() => {});
              }
              if (rec) {
                rec.downloaded = true;
                rec.status = '已完成';
                rec.audioFilename = writtenName || basename;
              }
              setTaskStatus(job.card, 'done', { alias: synthRes.usedKeyMasked ? `${engineLabel} (${synthRes.usedKeyMasked})` : engineLabel }, '');
            } catch (err) {
              if (err && err.name === 'AbortError') {
                setTaskStatus(job.card, 'pending', null, '已暂停');
                return;
              }
              failedCardsInMulti.add(job.card);
              multiProblemCount++;
              const msg = err && err.message ? err.message : '生成失败';
              if (rec) rec.status = '失败';
              setTaskStatus(job.card, 'failed', aliasEntry, msg);
            }
          }
        };

        await Promise.all(Array.from({ length: workerCount }, () => runWorker()));
        if (batchSheetRecords.some(r => r.downloaded)) {
          await saveBatchSheetCsv(batchSheetRecords, cfg);
        }
      }
    } catch (error) {
      showError(error.message || '批量任务异常');
    } finally {
      activeExternalAbortController = null;
      activeBatchVoiceId = '';
      activeMultiVoicePrefix = '';
      for (const s of sourceItems) { if (s.card) delete s.card._suppressAutoDelete; }
      lockBatch(false);
      ui.pauseBtn.disabled = true;
      updateBatchProgress();
      saveCards();
      refreshFolderSeqHint();
      if (state.pauseRequested) setStatus(`已暂停 [${engineLabel}]，可继续未完成文案`);
      else if (voiceTargets.length > 1) setStatus(`${engineLabel} 多声音完成（共 ${voiceTargets.length} 个声音${multiProblemCount ? ` · 失败 ${multiProblemCount} 次` : ''}）`, multiProblemCount ? 'error' : undefined);
      else setStatus(`${engineLabel} ${ui.batchProgress.textContent}`, multiProblemCount ? 'error' : undefined);
    }
  }

  if (ui.genBtn) ui.genBtn.addEventListener('click', async () => {
    if (state.batchRunning || state.keyMaintenance) return;
    const cards = Array.from(ui.container.querySelectorAll('.card'));
    const allJobCards = cards.map((card, index) => ({ card, index: card.taskData.index || index + 1, text: card.querySelector('textarea').value.trim() }));
    const readyJobs = allJobCards.filter(job => job.text && ['pending', 'failed'].includes(job.card.dataset.status));
    if (state.ttsEngine === 'gemini' || state.ttsEngine === 'edge' || state.ttsEngine === 'freekey') {
      if (!readyJobs.length) return showError('没有待生成文案。');
      return await runExternalEngineBatch(readyJobs, allJobCards);
    }
    if (!getPoolKeys().length) return showError('请在设置中导入 API Key。');
    batchJobs = readyJobs;
    if (!batchJobs.length) {
      const uncertainCards = allJobCards.filter(job => job.text && job.card.dataset.status === 'uncertain');
      if (uncertainCards.length) {
        const failedNames = [...new Set(uncertainCards.map(job => job.card.taskData.account).filter(Boolean))];
        const accountHint = failedNames.length ? `（上次出错账号：${failedNames.join('、')}）` : '';
        return showError(`没有待生成文案，但有 ${uncertainCards.length} 段处于「待确认」状态${accountHint}。\n\n为防止重复扣费，程序已跳过出错账号并暂停自动重发；\n请先确认是否已生成，再点文案右上角「重新生成」后继续，或在「全局设置」搜索该账号名称删除/检查。`);
      }
      return showError('没有待生成文案。');
    }
    const voiceTargets = resolveBatchVoiceTargets();
    if (!voiceTargets.length) {
      return showError(state.multiVoiceEnabled ? '请先在左侧「多选声音批量生成」中勾选至少 1 个声音。' : '请选择已汇总的声音，或输入有效 Voice ID。');
    }
    for (const target of voiceTargets) {
      if (!getVoiceRoutes(target.id).size) {
        return showError(voiceTargets.length > 1
          ? `声音「${target.name}」在当前账号池中没有可用映射，请先汇总声音库或取消勾选该声音。`
          : '请选择已汇总的声音，或输入有效 Voice ID。');
      }
    }
    let activeDirHandle = state.linkedDirHandle || null;
    if (activeDirHandle) {
      const granted = await ensureDirectoryPermission(activeDirHandle, 'readwrite', true);
      if (!granted) {
        return showError(`未获得本地文件夹「${activeDirHandle.name}」的读写权限。\n请点击生成并在弹窗中允许权限，或点击文件夹旁的「✕」改回默认下载目录。`);
      }
    }
    const allJobTexts = batchJobs.map(j => j.text).join('\n');
    if (textHasBracketAudioTag(allJobTexts) && TAG_UNSUPPORTED_V2_MODELS.has(ui.model.value)) {
      ensureTagCompatibleModel(allJobTexts);
    }
    const rawFormat = ui.format.value;
    const baseCfg = {
      model: ui.model.value,
      apiFormat: selectedOutputFormat(),
      fileExt: rawFormat === 'mp3_as_mp4' ? 'mp4' : rawFormat.startsWith('pcm') ? 'wav' : 'mp3',
      voiceSettings: readVoiceSettings(ui.model.value),
      audioEffects: buildAudioEffectsPayload(),
      baseFolder: state.baseFolder,
      includeVoiceInName: Boolean(state.includeVoiceInName)
    };
    const model = state.modelList.find(item => item.model_id === baseCfg.model);
    const sourceItems = batchJobs.map(job => ({ card: job.card, text: job.text, initialIndex: job.card.taskData.index }));
    const onScreenBaseMax = allJobCards.reduce((maxVal, item) =>
      !['pending', 'failed'].includes(item.card.dataset.status) && item.card.taskData.index > maxVal ? item.card.taskData.index : maxVal, 0);
    const failedCardsInMulti = new Set();
    const multiProblemAccounts = new Set();
    let multiProblemCount = 0;
    const uniqueSheetByCardId = new Map();
    const useVoiceSubfolder = Boolean(state.multiVoiceEnabled && state.autoVoiceSubfolder);
    state.pauseRequested = false;
    activePool = null;
    lockBatch(true);
    try {
      for (let vIdx = 0; vIdx < voiceTargets.length; vIdx++) {
        if (state.pauseRequested) break;
        const target = voiceTargets[vIdx];
        const isLastVoice = vIdx === voiceTargets.length - 1;
        const voiceDirName = useVoiceSubfolder
          ? (ElevenApiPool.sanitizeFilenameSegment(target.name, 40) || ElevenApiPool.sanitizeFilenameSegment(target.id, 40) || `Voice_${vIdx + 1}`)
          : '';
        const targetSubfolder = useVoiceSubfolder
          ? (state.folder ? `${state.folder}/${voiceDirName}` : voiceDirName)
          : state.folder;
        let targetDirHandle = activeDirHandle;
        if (activeDirHandle && useVoiceSubfolder) {
          targetDirHandle = await activeDirHandle.getDirectoryHandle(voiceDirName, { create: true });
        }

        activeBatchVoiceId = target.id;
        allocationCache = null;
        activeMultiVoicePrefix = voiceTargets.length > 1 ? `声音 ${vIdx + 1}/${voiceTargets.length}「${target.name}」 · ` : '';

        if (vIdx > 0) {
          batchJobs = sourceItems.filter(s => s.card && s.card.isConnected).map(s => {
            s.card.taskData.index = 0;
            s.card.taskData.account = '';
            s.card.taskData.downloadId = null;
            return { card: s.card, index: 0, text: s.text };
          });
          if (!batchJobs.length) break;
        }

        const folderScan = await scanCurrentFolderSequence(targetSubfolder, targetDirHandle);
        const padWidth = state.continueFolderSeq && folderScan.padWidth ? folderScan.padWidth : 4;
        const onScreenFloor = (vIdx === 0 && !useVoiceSubfolder) ? onScreenBaseMax : 0;
        const assignedIndices = ElevenApiPool.assignSequenceIndices(
          batchJobs.map(job => ({ cardIndex: vIdx === 0 ? job.card.taskData.index : 0 })),
          { scan: folderScan, continueSeq: state.continueFolderSeq, onScreenMaxIndex: onScreenFloor }
        );
        batchJobs.forEach((job, idx) => {
          job.index = assignedIndices[idx];
          job.card.taskData.index = job.index;
          job.card._suppressAutoDelete = !isLastVoice || failedCardsInMulti.has(job.card);
          setTaskStatus(job.card, 'pending', null, '', false);
        });

        const cfg = {
          ...baseCfg,
          voice: target.id,
          voiceName: target.name,
          folder: targetSubfolder,
          nestedFolder: useVoiceSubfolder,
          padWidth,
          dirHandle: targetDirHandle
        };
        const batchSpeed = currentSpeechSpeed();
        const batchSheetRecords = batchJobs.map(job => {
          const est = ElevenApiPool.estimateDuration(job.text, { speed: batchSpeed });
          const fullPath = buildDownloadPath(job.text, cfg, job.index);
          const audioFilename = fullPath.split('/').pop();
          return {
            jobId: job.card.taskData.id,
            index: job.index,
            indexLabel: ElevenApiPool.formatSequenceNumber(job.index, cfg.padWidth || 4),
            audioFilename,
            splitNote: job.card.dataset.splitNote || '原段',
            chars: Array.from(job.text).length,
            duration: est.formatted,
            status: '待生成',
            text: job.text,
            downloaded: false
          };
        });
        for (const rec of batchSheetRecords) {
          if (!uniqueSheetByCardId.has(rec.jobId)) uniqueSheetByCardId.set(rec.jobId, rec);
        }
        state.lastBatchSheetRows = voiceTargets.length > 1 ? [...uniqueSheetByCardId.values()] : batchSheetRecords;
        try { if (typeof localStorage !== 'undefined') localStorage.setItem('elevenlabs_last_batch_rows', JSON.stringify(state.lastBatchSheetRows)); } catch (_) {}
        saveCards(); updateBatchProgress();

        setStatus(voiceTargets.length > 1 ? `🎙️ 正在生成声音 ${vIdx + 1}/${voiceTargets.length}：「${target.name}」` : '使用本地声音映射分配任务');
        const routes = getVoiceRoutes(target.id);
        const priorities = getAllocationPriorities();
        const selectedFamily = allocationSelection();
        const allowPersonalFallback = Boolean((selectedFamily && selectedFamily.category !== 'premade') || String(target.id || '').startsWith('own:')) && state.voicePriority !== 'protect';
        const buildPoolEntries = () => {
          const entries = [];
          for (const item of getPoolKeys()) {
            let mappedVoiceId = routes.get(item.key);
            let isFallbackVoice = false;
            if (!mappedVoiceId && allowPersonalFallback) {
              const lib = state.voiceLibraries.get(item.key);
              if (lib && Array.isArray(lib.voices) && lib.voices.length > 0) {
                const personal = lib.voices.find(v => v && v.voice_id && v.category !== 'premade' && v.is_owner !== false);
                if (personal) {
                  mappedVoiceId = personal.voice_id;
                  isFallbackVoice = true;
                }
              } else if (!lib) {
                mappedVoiceId = '__auto_discover__';
                isFallbackVoice = true;
              }
            }
            if (!mappedVoiceId) continue;
            if (mappedVoiceId !== '__auto_discover__' && getVoiceCache(item.key, mappedVoiceId)?.access === 'unavailable') continue;
            const info = state.quotaListCache[item.key] || {};
            const fresh = ElevenVoiceIndex.freshQuota(info);
            const knownZero = !fresh && !info.needsQuotaRefresh && Number.isFinite(info.left) && info.left <= 0 &&
              Number.isFinite(info.ts) && info.ts <= Date.now() && (!info.resetUnix || info.resetUnix * 1000 > Date.now());
            const quotaBlocked = fresh && info.quotaState === 'quota';
            const effectiveVoiceForLimits = mappedVoiceId === '__auto_discover__' ? '' : mappedVoiceId;
            const limits = state.generationSkips.limits(item.key, effectiveVoiceForLimits, cfg.model, cfg.apiFormat);
            const priority = priorities.get(item.key) || { rank: 1, coverage: 0, reserved: 0, blocked: false };
            entries.push({
              ...item,
              voiceId: mappedVoiceId,
              isFallbackVoice,
              remaining: quotaBlocked ? 0 : (fresh || knownZero) ? info.left : null,
              accountId: info.accountId,
              disabled: Boolean(fresh && info.disabled) || limits.disabled || priority.blocked,
              ceiling: quotaBlocked || knownZero ? 0 : limits.ceiling,
              readyAt: limits.readyAt,
              healthRank: info.quotaState === 'ok' ? 0 : (info.quotaState === 'network' || info.quotaState === 'unknown') ? 2 : 1,
              priorityRank: isFallbackVoice ? 3 : priority.rank,
              priorityCoverage: priority.coverage,
              priorityReserved: priority.reserved,
              skipReason: priority.blocked ? '当前策略保留自定义声音额度，系统声音只使用系统专用账号。' : limits.disabled ? generationDiagnostic(limits.record) : ''
            });
          }
          return entries;
        };
        activePool = new ElevenApiPool.Pool(buildPoolEntries());
        if (activePool.candidates(1, new Set()).length === 0) {
          const currentSkips = state.generationSkips.values();
          if (currentSkips.some(r => r && (r.scope === 'voice' || r.scope === 'quota'))) {
            const retained = currentSkips.filter(r => r && r.scope !== 'voice' && r.scope !== 'quota');
            state.generationSkips = new ElevenApiPool.GenerationSkips(retained);
            activePool = new ElevenApiPool.Pool(buildPoolEntries());
          }
        }
        const limit = model && model.maximum_text_length_per_request;
        const tasks = batchJobs.filter(job => {
          if (limit && Array.from(job.text).length > limit) { setTaskStatus(job.card, 'failed', null, `这段文案超过模型单次 ${limit} 字符上限，请拆分后重试。`); return false; }
          return true;
        }).sort((a, b) => b.text.length - a.text.length);
        await ElevenApiPool.run(tasks, activePool, {
          concurrency: state.concurrency, stopped: () => state.pauseRequested,
          estimate: text => ElevenApiPool.estimateCost(text, model),
          generate: async (job, entry) => {
            await preflightAccountEntry(entry, job.text, model, activePool);
            if (entry.voiceId === '__auto_discover__') {
              const lib = await getVoiceLibrary(entry.key).catch(() => null);
              const voices = (lib && Array.isArray(lib.voices)) ? lib.voices : [];
              const targetFamilyName = selectedFamily ? normalizeVoiceNameKey(selectedFamily.name) : '';
              const exact = targetFamilyName ? voices.find(v => v && v.voice_id && normalizeVoiceNameKey(v.name) === targetFamilyName) : null;
              const personal = voices.find(v => v && v.voice_id && v.category !== 'premade' && v.is_owner !== false);
              const fallbackAny = voices.find(v => v && v.voice_id);
              const chosen = exact || personal || fallbackAny;
              if (!chosen) {
                if (lib && lib.error && !lib.httpStatus) {
                  throw Object.assign(new Error(lib.error || '查询声音库失败，无法连接'), { kind: 'key', skipScope: 'uncertain', code: 'preflight_network_unreachable' });
                }
                throw Object.assign(new Error('此账号声音库中未找到可用音色'), { status: 404, code: 'voice_not_found' });
              }
              entry.voiceId = chosen.voice_id;
            }
            const result = await generate(job.text, { ...cfg, voice: entry.voiceId, key: entry.key });
            state.voiceAccessCache.set(voiceCacheKey(entry.key, entry.voiceId), { key: entry.key, voice: entry.voiceId, access: 'available', ts: Date.now() });
            return result;
          },
          download: async (job, result) => {
            const filename = buildDownloadPath(job.text, cfg, job.index);
            const basename = filename.split('/').pop();
            const saved = { blob: result.blob, filename, basename };
            job.card.audioResult = saved;
            await ElevenAudioStore.put(job.card.taskData.id, saved).catch(() => {});
            const writtenName = await downloadAudio(job.card, saved, cfg.dirHandle);
            if (state.exportSrt && window.ElevenTtsProviders) {
              const estSec = ElevenApiPool.estimateDuration(job.text, { speed: batchSpeed }).seconds;
              const srtText = window.ElevenTtsProviders.buildSrtFromText(job.text, estSec);
              await downloadSrtFile(cfg.dirHandle ? (writtenName || basename) : filename, srtText, cfg).catch(() => {});
            }
            const rec = batchSheetRecords.find(r => r.jobId === job.card.taskData.id);
            if (rec) {
              rec.downloaded = true;
              rec.status = '已完成';
              rec.audioFilename = writtenName || basename;
            }
            job.card.audioResult = null;
            await ElevenAudioStore.remove(job.card.taskData.id).catch(() => {});
          },
          onStatus: (job, status, entry, message) => {
            const rec = batchSheetRecords.find(r => r.jobId === job.card.taskData.id);
            if (rec && ['failed', 'uncertain', 'download_failed'].includes(status)) {
              rec.status = status === 'failed' ? '失败' : status === 'uncertain' ? '待确认' : '下载失败';
            }
            setTaskStatus(job.card, status, entry, message);
          },
          onSkip: (entry, error, kind, cost) => {
            const affected = ['rate', 'uncertain'].includes(kind) && entry.accountId ?
              getPoolKeys().filter(item => item.key === entry.key || state.quotaListCache[item.key]?.accountId === entry.accountId) : [entry];
            for (const item of affected) state.generationSkips.mark(error, { key: item.key, voice: routes.get(item.key) || entry.voiceId, model: cfg.model, format: cfg.apiFormat, cost });
            scheduleQuotaSave();
            renderGenerationSkips();
          },
          onQuota: (pool, changedEntry) => {
            for (const entry of pool.entries) {
              if (entry.account !== changedEntry.account) continue;
              const info = state.quotaListCache[entry.key];
              if (info && Number.isFinite(entry.account.remaining)) { info.left = entry.account.remaining; info.ts = Date.now(); }
              if (entry.key === state.currentKey && Number.isFinite(entry.account.remaining)) { state.currentQuota = entry.account.remaining; updateStatsUI(state.currentQuota); }
            }
            scheduleQuotaSave();
            renderPoolControls();
          },
          onFatal: () => { state.pauseRequested = true; }
        });

        for (const job of batchJobs) {
          if (['failed', 'uncertain', 'download_failed'].includes(job.card.dataset.status)) {
            failedCardsInMulti.add(job.card);
            multiProblemCount++;
            if (job.card.taskData.account) multiProblemAccounts.add(job.card.taskData.account);
          }
        }
        if (batchSheetRecords.some(r => r.downloaded)) {
          await saveBatchSheetCsv(batchSheetRecords, cfg);
        }
      }
    } catch (error) {
      showError(error.message || '批量任务异常');
    } finally {
      activeBatchVoiceId = '';
      activeMultiVoicePrefix = '';
      allocationCache = null;
      for (const s of sourceItems) { if (s.card) delete s.card._suppressAutoDelete; }
      let snapshotSaved = true;
      await saveQuotaSnapshot().catch(() => { snapshotSaved = false; });
      lockBatch(false);
      ui.pauseBtn.disabled = true;
      updateBatchProgress();
      renderPoolControls();
      saveCards();
      refreshFolderSeqHint();
      const problemAccounts = [...multiProblemAccounts];
      const problemHint = problemAccounts.length ? `（出错账号：${problemAccounts.join('、')}，已自动跳过，可点⚙️搜索名称检查或删除）` : '';
      if (!snapshotSaved) setStatus('跳过标记/额度缓存保存失败，当前窗口已保留；请暂勿刷新', 'error');
      else if (state.pauseRequested) setStatus(`已暂停，可继续未完成文案${problemHint}`);
      else if (voiceTargets.length > 1) setStatus(`多声音完成（共 ${voiceTargets.length} 个声音${multiProblemCount ? ` · 失败 ${multiProblemCount} 次` : ''}）${problemHint}`, multiProblemCount ? 'error' : undefined);
      else setStatus(ui.batchProgress.textContent + problemHint, multiProblemCount ? 'error' : undefined);
    }
  });

  async function generate(text, cfg) {
    if (/[^\x21-\x7e]/.test(String(cfg.key || ''))) {
      throw Object.assign(new Error('API Key 含有无效字符或空格，无法建立连接。请打开设置搜索该账号并检查或删除。'), {
        status: 400, kind: 'key', code: 'invalid_api_key_format'
      });
    }
    const url = `https://api.elevenlabs.io/v1/text-to-speech/${cfg.voice}?output_format=${cfg.apiFormat}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 180000);
    try {
    const requestBody = {
      text: text,
      model_id: cfg.model,
      voice_settings: cfg.voiceSettings
    };
    const activeEffects = cfg.audioEffects !== undefined ? cfg.audioEffects : buildAudioEffectsPayload();
    if (activeEffects && Object.keys(activeEffects).length > 0 && !String(cfg.apiFormat || '').startsWith('pcm')) {
      requestBody.audio_effects = activeEffects;
    }
    let resp = await fetch(url, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'xi-api-key': cfg.key,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });
    if (!resp.ok && requestBody.audio_effects && [400, 404, 422].includes(resp.status)) {
      const fallbackBody = { ...requestBody };
      delete fallbackBody.audio_effects;
      resp = await fetch(url, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'xi-api-key': cfg.key,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(fallbackBody)
      });
    }

    if (!resp.ok) {
      throw await createApiError(resp, '生成失败');
    }

    const blob = await resp.blob();
    const header = resp.headers.get('character-cost');
    let outputBlob = blob;
    if (cfg.apiFormat.startsWith('pcm')) outputBlob = wrapPcmAsWav(await blob.arrayBuffer(), Number(cfg.apiFormat.split('_')[1]));
    return { blob: outputBlob, cost: header !== null && Number.isFinite(Number(header)) ? Number(header) : null };
    } catch (error) {
      if (!error.status && !error.kind) {
        const msg = String(error?.message || '');
        if (/bytestring|invalid value.*headers|headers.*invalid value|iso-8859-1/i.test(msg)) {
          error.kind = 'key';
          error.code = 'invalid_api_key_format';
          error.message = 'API Key 含有无效字符或空格，无法建立连接。请检查或删除此账号。';
        } else {
          error.kind = 'uncertain';
          error.message = '网络中断或生成超时，结果待确认。此账号已自动跳过 12 小时，请先检查 ElevenLabs 历史记录，再点「重新生成」或去设置检查删除。';
        }
      }
      throw error;
    } finally { clearTimeout(timer); }
  }

  function wrapPcmAsWav(buffer, sampleRate) {
    const header = new ArrayBuffer(44);
    const view = new DataView(header);
    const write = (offset, value) => { for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i)); };
    write(0, 'RIFF'); view.setUint32(4, buffer.byteLength + 36, true); write(8, 'WAVE'); write(12, 'fmt ');
    view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true);
    write(36, 'data'); view.setUint32(40, buffer.byteLength, true);
    return new Blob([header, buffer], { type: 'audio/wav' });
  }

  function buildDownloadPath(text, cfg, index) {
    const filename = ElevenApiPool.buildAudioFilenameParts({
      index,
      padWidth: cfg.padWidth || 4,
      text,
      fileExt: cfg.fileExt,
      voiceName: cfg.voiceName || '',
      includeVoiceInName: Boolean(cfg.includeVoiceInName)
    });
    const relDir = ElevenApiPool.normalizeRelativeFolder(cfg.baseFolder, cfg.folder, Boolean(cfg.nestedFolder));
    return `${relDir}/${filename}`;
  }

  async function downloadAudio(card, result, dirHandle = null) {
    if (dirHandle) {
      const basename = result.basename || String(result.filename || 'audio.mp3').split('/').pop();
      const writtenName = await writeBlobToDirectory(dirHandle, basename, result.blob);
      card.taskData.savedLocalFile = writtenName;
      saveCards();
      return writtenName;
    }
    const url = URL.createObjectURL(result.blob);
    try {
      const id = await new Promise((resolve, reject) => chrome.downloads.download({ url, filename: result.filename, saveAs: false, conflictAction: 'uniquify' }, downloadId => {
        if (chrome.runtime.lastError || !downloadId) reject(new Error(chrome.runtime.lastError ? chrome.runtime.lastError.message : '无法开始下载'));
        else resolve(downloadId);
      }));
      card.taskData.downloadId = id;
      saveCards();
      await new Promise((resolve, reject) => {
        let settled = false;
        const finish = error => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          chrome.downloads.onChanged.removeListener(listener);
          if (error) reject(error); else resolve();
        };
        const listener = delta => {
          if (delta.id !== id) return;
          if (delta.state && delta.state.current === 'complete') finish();
          if (delta.error || (delta.state && delta.state.current === 'interrupted')) finish(new Error(delta.error ? delta.error.current : '下载中断'));
        };
        const timer = setTimeout(() => finish(new Error('下载等待超时，请检查下载列表并重试下载。')), 120000);
        chrome.downloads.onChanged.addListener(listener);
        chrome.downloads.search({ id }, items => {
          if (chrome.runtime.lastError) return finish(new Error(chrome.runtime.lastError.message));
          const item = items && items[0];
          if (item && item.state === 'complete') finish();
          else if (item && item.state === 'interrupted') finish(new Error(item.error || '下载中断'));
        });
      });
    } finally { URL.revokeObjectURL(url); }
  }

  // ==========================================
  // 7. API 数据获取 (Voices, Models, Quota)
  // ==========================================
  const GEMINI_VOICE_CATALOG = window.ElevenTtsProviders ? window.ElevenTtsProviders.buildGeminiVoiceCatalog() : [];

  function selectedVoiceId() {
    if (state.ttsEngine !== 'elevenlabs') return ui.voice ? ui.voice.value : '';
    return ui.customVoiceId.value.trim() || ui.voice.value;
  }
  function resolveVoiceDisplayName(voiceSelectionId) {
    if (!voiceSelectionId) return '';
    const rawId = String(voiceSelectionId);
    if (rawId.startsWith('gtrans:') || rawId.startsWith('gemini:') || rawId.startsWith('cloud:')) {
      const found = GEMINI_VOICE_CATALOG.find(item => item.id === rawId);
      if (found) return found.name;
      return rawId.replace(/^(gtrans|gemini|cloud):/, '');
    }
    if (rawId.startsWith('speechify:') || rawId.startsWith('inworld:') || rawId.startsWith('deepgram:')) {
      const prov = detectFreeProviderFromVoiceId(rawId);
      const list = getFreeProviderVoicesList(prov);
      const found = list.find(item => item.id === rawId);
      if (found) return found.name;
      return rawId.replace(/^(speechify|inworld|deepgram):/, '').replace(/^aura-2-/, '').replace(/-[a-z]{2}$/, '');
    }
    if (rawId.startsWith('edge:')) {
      const edgeList = state.edgeVoices.length
        ? state.edgeVoices
        : (window.ElevenTtsProviders ? window.ElevenTtsProviders.EDGE_FALLBACK_VOICES.map(window.ElevenTtsProviders.normalizeEdgeVoice) : []);
      const found = edgeList.find(item => item.id === rawId);
      if (found) return found.name;
      return rawId.replace(/^edge:/, '').replace(/^[a-z]{2,3}-[A-Z]{2,4}-/, '').replace(/Neural$/i, '') || rawId;
    }
    ensureVoiceFamilies();
    const direct = state.voiceFamilies.get(voiceSelectionId);
    if (direct && direct.name) return direct.name;
    const byId = [...state.voiceFamilies.values()].find(family => family.voiceIds && family.voiceIds.has(voiceSelectionId));
    if (byId && byId.name) return byId.name;
    const cat = state.voiceCatalog.get(voiceSelectionId);
    if (cat && cat.name) return cat.name;
    if (rawId.startsWith('own:')) {
      try { return decodeURIComponent(rawId.slice(4)); } catch (_) { return rawId.slice(4); }
    }
    const opt = ui.voice && Array.from(ui.voice.options || []).find(o => o.value === voiceSelectionId);
    if (opt && opt.textContent) return opt.textContent.split(' · ')[0].trim();
    return rawId;
  }
  function getActiveMultiVoiceTargets() {
    const seen = new Set();
    const targets = [];
    for (const id of state.multiVoiceIds || []) {
      const cleanId = String(id || '').trim();
      if (!cleanId || seen.has(cleanId)) continue;
      seen.add(cleanId);
      targets.push({ id: cleanId, name: resolveVoiceDisplayName(cleanId) || cleanId });
    }
    return targets;
  }
  function resolveBatchVoiceTargets() {
    if (state.multiVoiceEnabled) return getActiveMultiVoiceTargets();
    const v = selectedVoiceId();
    return v ? [{ id: v, name: resolveVoiceDisplayName(v) || v }] : [];
  }
  function saveMultiVoicePrefs() {
    state.multiVoiceIdsByEngine[state.ttsEngine] = [...(state.multiVoiceIds || [])];
    chrome.storage.local.set({
      multi_voice_enabled: Boolean(state.multiVoiceEnabled),
      multi_voice_ids: state.multiVoiceIdsByEngine.elevenlabs || [],
      multi_voice_ids_by_engine: state.multiVoiceIdsByEngine,
      auto_voice_subfolder: Boolean(state.autoVoiceSubfolder),
      include_voice_in_name: Boolean(state.includeVoiceInName)
    });
  }

  function normalizeGeminiKeyItems(rawItems, fallbackKeys = []) {
    const seen = new Set();
    const out = [];
    const addEntry = (rawKey, rawAlias = '') => {
      const parsedEntries = window.ElevenTtsProviders && typeof window.ElevenTtsProviders.parseGeminiKeyEntries === 'function'
        ? window.ElevenTtsProviders.parseGeminiKeyEntries(rawKey)
        : (window.ElevenTtsProviders ? window.ElevenTtsProviders.parseGeminiKeys(rawKey) : [String(rawKey || '').trim()].filter(Boolean)).map(k => ({ key: k, alias: '' }));
      for (const entry of parsedEntries) {
        const k = entry && entry.key ? entry.key : '';
        if (!k || seen.has(k)) continue;
        seen.add(k);
        const resolvedAlias = String(rawAlias || entry.alias || `Gemini ${out.length + 1}`).trim();
        out.push({ alias: resolvedAlias, key: k });
      }
    };
    if (Array.isArray(rawItems)) {
      for (const item of rawItems) {
        if (typeof item === 'string') addEntry(item);
        else if (item && typeof item === 'object') addEntry(item.key || item.apiKey || item.api_key || item.token || '', item.alias || item.name || item.label || '');
      }
    }
    const extra = window.ElevenTtsProviders ? window.ElevenTtsProviders.parseGeminiKeys(fallbackKeys) : [];
    for (const k of extra) addEntry(k);
    return out;
  }

  function getFreeProviderMeta(provider = state.freeKeyProvider) {
    const p = ['speechify', 'inworld', 'deepgram'].includes(provider) ? provider : 'speechify';
    const map = window.ElevenTtsProviders?.FREEKEY_PROVIDERS;
    return (map && map[p]) || {
      id: p,
      name: p === 'inworld' ? 'Inworld TTS-2' : p === 'deepgram' ? 'Deepgram Aura-2' : 'Speechify',
      shortLabel: p,
      signupUrl: p === 'inworld' ? 'https://platform.inworld.ai' : p === 'deepgram' ? 'https://console.deepgram.com' : 'https://platform.speechify.ai/api-keys',
      signupText: `🔑 免卡领 ${p} Key`,
      hint: '',
      placeholder: '粘贴 API Key（每行一个）...',
      defaultModel: p === 'inworld' ? 'inworld-tts-2' : p === 'speechify' ? 'simba-3.5' : '',
      models: []
    };
  }

  function detectFreeProviderFromVoiceId(voiceId = '') {
    const raw = String(voiceId || '');
    if (raw.startsWith('speechify:')) return 'speechify';
    if (raw.startsWith('inworld:')) return 'inworld';
    if (raw.startsWith('deepgram:')) return 'deepgram';
    return state.freeKeyProvider || 'speechify';
  }

  function normalizeFreeKeyItems(rawItems, provider = 'speechify') {
    const seen = new Set();
    const out = [];
    const meta = getFreeProviderMeta(provider);
    const parsedEntries = window.ElevenTtsProviders && typeof window.ElevenTtsProviders.parseProviderKeyEntries === 'function'
      ? window.ElevenTtsProviders.parseProviderKeyEntries(rawItems, provider)
      : [];
    for (const entry of parsedEntries) {
      if (!entry || !entry.key || seen.has(entry.key)) continue;
      seen.add(entry.key);
      out.push({ alias: entry.alias || `${meta.shortLabel} ${out.length + 1}`, key: entry.key });
    }
    return out;
  }

  function getFreeKeyItems(provider = state.freeKeyProvider) {
    const p = ['speechify', 'inworld', 'deepgram'].includes(provider) ? provider : 'speechify';
    return Array.isArray(state.freeKeyItemsByProvider[p]) ? state.freeKeyItemsByProvider[p] : [];
  }

  function getFreeKeys(provider = state.freeKeyProvider) {
    return getFreeKeyItems(provider).map(item => item.key);
  }

  function getTotalFreeKeyCount() {
    return getFreeKeyItems('speechify').length + getFreeKeyItems('inworld').length + getFreeKeyItems('deepgram').length;
  }

  function getFreeProviderVoicesList(provider = state.freeKeyProvider) {
    const p = ['speechify', 'inworld', 'deepgram'].includes(provider) ? provider : 'speechify';
    const loaded = state.freeKeyVoicesByProvider[p];
    if (Array.isArray(loaded) && loaded.length) return loaded;
    const Tts = window.ElevenTtsProviders;
    if (!Tts) return [];
    if (p === 'inworld') return Tts.INWORLD_FALLBACK_VOICES || [];
    if (p === 'deepgram') return Tts.DEEPGRAM_FALLBACK_VOICES || [];
    return Tts.SPEECHIFY_FALLBACK_VOICES || [];
  }

  async function synthesizeWithFreeKeyProvider({ text, voiceId, provider = state.freeKeyProvider, signal }) {
    const Tts = window.ElevenTtsProviders;
    const p = detectFreeProviderFromVoiceId(voiceId || `${provider}:`);
    const keys = getFreeKeys(p);
    if (p === 'inworld') {
      return await Tts.synthesizeInworld({ text, voiceId, keys, model: state.freeKeyModels.inworld || 'inworld-tts-2', signal });
    }
    if (p === 'deepgram') {
      return await Tts.synthesizeDeepgram({ text, voiceId, keys, speed: state.deepgramSpeed || 1.0, signal });
    }
    return await Tts.synthesizeSpeechify({ text, voiceId, keys, model: state.freeKeyModels.speechify || 'simba-3.5', signal });
  }

  async function testFreeKeysForProvider(provider, keys) {
    const Tts = window.ElevenTtsProviders;
    if (provider === 'inworld') return await Tts.testInworldKeys({ keys });
    if (provider === 'deepgram') return await Tts.testDeepgramKeys({ keys });
    return await Tts.testSpeechifyKeys({ keys });
  }

  function updateApiKeyTabCounts() {
    if (ui.elKeyTabCount) ui.elKeyTabCount.textContent = String(state.keys.length);
    if (ui.geminiKeyTabCount) ui.geminiKeyTabCount.textContent = String(state.geminiKeyItems.length);
    if (ui.freeKeyTabCount) ui.freeKeyTabCount.textContent = String(getTotalFreeKeyCount());
    if (ui.speechifyKeySubCount) ui.speechifyKeySubCount.textContent = String(getFreeKeyItems('speechify').length);
    if (ui.inworldKeySubCount) ui.inworldKeySubCount.textContent = String(getFreeKeyItems('inworld').length);
    if (ui.deepgramKeySubCount) ui.deepgramKeySubCount.textContent = String(getFreeKeyItems('deepgram').length);
  }

  function updateFreeKeyBadge() {
    const p = state.freeKeyProvider || 'speechify';
    const meta = getFreeProviderMeta(p);
    const count = getFreeKeys(p).length;
    if (ui.freeKeyProviderBadge) ui.freeKeyProviderBadge.textContent = `🆓 ${meta.name}`;
    if (ui.freeKeyCountBadge) ui.freeKeyCountBadge.textContent = `${count} 个 Key`;
    updateApiKeyTabCounts();
    if (ui.freeKeyDrawer && count > 0 && !ui.freeKeyDrawer.dataset.userOpened) {
      ui.freeKeyDrawer.classList.add('hidden');
    } else if (ui.freeKeyDrawer && count === 0) {
      ui.freeKeyDrawer.classList.remove('hidden');
    }
  }

  function syncFreeKeySidebarProviderUI() {
    const p = state.freeKeyProvider || 'speechify';
    const meta = getFreeProviderMeta(p);
    if (ui.freeKeyProviderSelect) ui.freeKeyProviderSelect.value = p;
    if (ui.freeKeySignupLink) {
      ui.freeKeySignupLink.href = meta.signupUrl;
      ui.freeKeySignupLink.textContent = meta.signupText;
    }
    if (ui.freeKeyHint) ui.freeKeyHint.textContent = meta.hint;
    if (ui.freeKeysInput) {
      ui.freeKeysInput.placeholder = meta.placeholder;
      ui.freeKeysInput.value = getFreeKeys(p).join('\n');
    }
    if (ui.freeKeyModelField && ui.freeKeyModelSelect) {
      const models = Array.isArray(meta.models) ? meta.models : [];
      ui.freeKeyModelField.classList.toggle('hidden', models.length === 0);
      ui.freeKeyModelSelect.replaceChildren();
      for (const m of models) {
        const opt = document.createElement('option');
        opt.value = m.id;
        opt.textContent = m.label;
        ui.freeKeyModelSelect.appendChild(opt);
      }
      if (models.length) {
        const cur = state.freeKeyModels[p];
        ui.freeKeyModelSelect.value = models.some(m => m.id === cur) ? cur : meta.defaultModel;
      }
    }
    if (ui.freeKeySpeedField) ui.freeKeySpeedField.classList.toggle('hidden', p !== 'deepgram');
    if (ui.freeKeyTestStatus) ui.freeKeyTestStatus.textContent = '';
    updateFreeKeyBadge();
  }

  function persistFreeKeyItems(provider = state.freeKeyProvider, syncSidebarInput = true) {
    const p = ['speechify', 'inworld', 'deepgram'].includes(provider) ? provider : 'speechify';
    chrome.storage.local.set({ freekey_keys_by_provider: state.freeKeyItemsByProvider });
    if (syncSidebarInput && p === state.freeKeyProvider && ui.freeKeysInput) {
      ui.freeKeysInput.value = getFreeKeys(p).join('\n');
    }
    updateFreeKeyBadge();
    renderFreeKeyList();
    updateStats();
  }

  function syncUnsavedFreeKeysFromSidebar(silent = true) {
    if (!ui.freeKeysInput || !window.ElevenTtsProviders) return false;
    const p = state.freeKeyProvider || 'speechify';
    const meta = getFreeProviderMeta(p);
    const entries = window.ElevenTtsProviders.parseProviderKeyEntries(ui.freeKeysInput.value, p);
    const prev = getFreeKeys(p);
    const next = entries.map(e => e.key);
    const same = next.length === prev.length && next.every((k, i) => k === prev[i]);
    if (same) return false;
    const aliasMap = new Map(getFreeKeyItems(p).map(item => [item.key, item.alias]));
    state.freeKeyItemsByProvider[p] = entries.map((e, idx) => ({
      alias: aliasMap.get(e.key) || e.alias || `${meta.shortLabel} ${idx + 1}`,
      key: e.key
    }));
    if (ui.freeKeyDrawer) ui.freeKeyDrawer.dataset.userOpened = '1';
    persistFreeKeyItems(p, false);
    if (!silent && ui.freeKeyTestStatus) {
      ui.freeKeyTestStatus.textContent = next.length ? `✅ 已自动识别 ${next.length} 个 ${meta.shortLabel} Key` : '';
    }
    if (next.length && !state.freeKeyVoicesLoaded[p]) {
      loadFreeProviderVoices(p, false);
    }
    return true;
  }

  const freeVoicesLoadingPromises = {};
  async function loadFreeProviderVoices(provider = state.freeKeyProvider, force = false) {
    const p = ['speechify', 'inworld', 'deepgram'].includes(provider) ? provider : 'speechify';
    const Tts = window.ElevenTtsProviders;
    if (!Tts) return;
    if (state.freeKeyVoicesLoaded[p] && !force && state.freeKeyVoicesByProvider[p]?.length > 0) return;
    if (freeVoicesLoadingPromises[p] && !force) return freeVoicesLoadingPromises[p];
    const keys = getFreeKeys(p);
    if (p !== 'deepgram' && !keys.length) {
      if (state.ttsEngine === 'freekey' && state.freeKeyProvider === p) renderExternalEngineVoices();
      return;
    }
    const loader = p === 'deepgram'
      ? Tts.fetchDeepgramVoices()
      : p === 'inworld'
        ? Tts.fetchInworldVoices({ keys })
        : Tts.fetchSpeechifyVoices({ keys });
    freeVoicesLoadingPromises[p] = loader
      .then(res => {
        if (res && Array.isArray(res.voices) && res.voices.length) {
          state.freeKeyVoicesByProvider[p] = res.voices;
          if (res.source === 'online') state.freeKeyVoicesLoaded[p] = true;
        }
        if (state.ttsEngine === 'freekey' && state.freeKeyProvider === p) {
          renderExternalEngineVoices();
          if (force && res?.source === 'online') setStatus(`✅ 已从 ${getFreeProviderMeta(p).name} 拉取 ${res.voices.length} 个在线音色`);
        }
      })
      .catch(() => {
        if (state.ttsEngine === 'freekey' && state.freeKeyProvider === p) renderExternalEngineVoices();
      })
      .finally(() => { freeVoicesLoadingPromises[p] = null; });
    return freeVoicesLoadingPromises[p];
  }

  function switchFreeKeySubTab(provider = 'speechify') {
    const p = ['speechify', 'inworld', 'deepgram'].includes(provider) ? provider : 'speechify';
    state.activeFreeKeySubTab = p;
    if (ui.freeKeySubTabs) {
      for (const btn of ui.freeKeySubTabs.querySelectorAll('.freekey-sub-tab')) {
        const active = btn.dataset.freeProvider === p;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      }
    }
    const meta = getFreeProviderMeta(p);
    if (ui.freeKeyModalSignupLink) {
      ui.freeKeyModalSignupLink.href = meta.signupUrl;
      ui.freeKeyModalSignupLink.textContent = meta.signupText;
    }
    if (ui.newFreeKeyVal) ui.newFreeKeyVal.placeholder = `粘贴单个或多个 ${meta.shortLabel} API Key`;
    if (ui.freeKeyModalStatus) ui.freeKeyModalStatus.textContent = '';
    renderFreeKeyList();
  }

  function renderFreeKeyList() {
    if (!ui.freeKeyList) return;
    updateApiKeyTabCounts();
    const p = state.activeFreeKeySubTab || 'speechify';
    const meta = getFreeProviderMeta(p);
    const source = getFreeKeyItems(p);
    ui.freeKeyList.replaceChildren();
    const rawQuery = ui.freeKeySearch ? ui.freeKeySearch.value.trim().toLowerCase() : '';
    const compactQuery = rawQuery.replace(/\s+/g, '');
    const items = source.map((item, idx) => ({ item, idx })).filter(({ item }) => {
      if (!rawQuery) return true;
      const st = state.freeKeyStatusMap[`${p}:${item.key}`];
      const hay = `${item.alias} ${item.key.slice(-6)} ${st ? st.message : '未测试'}`.toLowerCase();
      return hay.includes(rawQuery) || (compactQuery && hay.replace(/\s+/g, '').includes(compactQuery));
    });
    if (ui.freeKeyListCount) {
      ui.freeKeyListCount.textContent = rawQuery
        ? `匹配 ${items.length} / ${source.length} 个 ${meta.shortLabel} Key`
        : `${source.length} 个 ${meta.shortLabel} Key`;
    }
    if (ui.modalTestFreeKeysBtn) ui.modalTestFreeKeysBtn.disabled = state.batchRunning || !source.length;
    if (ui.renameFreeKeysBtn) ui.renameFreeKeysBtn.disabled = state.batchRunning || !source.length;
    if (ui.clearFreeKeysBtn) ui.clearFreeKeysBtn.disabled = state.batchRunning || !source.length;
    if (!items.length) {
      const tip = document.createElement('div');
      tip.className = 'empty-tip';
      tip.style.padding = '16px';
      tip.textContent = source.length ? `未找到匹配的 ${meta.shortLabel} Key` : `暂无 ${meta.name} API Key，可在下方添加或点右上角「📥 导入」`;
      ui.freeKeyList.appendChild(tip);
      return;
    }
    for (const { item, idx } of items) {
      const row = document.createElement('div');
      row.className = 'key-item';
      const info = document.createElement('div');
      info.className = 'key-info';
      const head = document.createElement('div');
      head.className = 'key-head';
      const aliasEl = document.createElement('span');
      aliasEl.className = 'key-alias';
      aliasEl.title = '点击修改备注';
      aliasEl.textContent = item.alias || `${meta.shortLabel} ${idx + 1}`;
      aliasEl.addEventListener('click', () => {
        if (state.batchRunning) return;
        const nextAlias = prompt(`修改 ${meta.shortLabel} Key 备注：`, item.alias);
        if (nextAlias !== null && nextAlias.trim()) {
          state.freeKeyItemsByProvider[p][idx].alias = nextAlias.trim();
          persistFreeKeyItems(p, false);
        }
      });
      const tailEl = document.createElement('span');
      tailEl.className = 'key-val-mask';
      tailEl.textContent = window.ElevenTtsProviders ? window.ElevenTtsProviders.maskSecretKey(item.key) : `...${item.key.slice(-4)}`;
      head.appendChild(aliasEl);
      head.appendChild(tailEl);
      info.appendChild(head);

      const st = state.freeKeyStatusMap[`${p}:${item.key}`];
      const statusEl = document.createElement('div');
      statusEl.className = 'quota-diagnostic';
      statusEl.textContent = st ? st.message : `${meta.name} · 尚未测试`;
      if (st) statusEl.style.color = st.valid ? 'var(--success)' : 'var(--danger)';
      info.appendChild(statusEl);

      const actions = document.createElement('div');
      actions.className = 'key-actions';
      const testOneBtn = document.createElement('button');
      testOneBtn.type = 'button';
      testOneBtn.className = 'gemini-key-test-btn';
      testOneBtn.textContent = '🧪';
      testOneBtn.title = `免扣费检测此 ${meta.shortLabel} Key`;
      testOneBtn.disabled = state.batchRunning;
      testOneBtn.addEventListener('click', async () => {
        if (!window.ElevenTtsProviders || state.batchRunning) return;
        testOneBtn.disabled = true;
        statusEl.textContent = '⏳ 检测中...';
        try {
          const [res] = await testFreeKeysForProvider(p, [item.key]);
          if (res) state.freeKeyStatusMap[`${p}:${item.key}`] = { valid: res.valid, message: res.message };
          if (ui.freeKeyModalStatus && res) ui.freeKeyModalStatus.textContent = `${item.alias} (${res.masked}): ${res.message}`;
        } catch (err) {
          state.freeKeyStatusMap[`${p}:${item.key}`] = { valid: false, message: `❌ ${err.message}` };
        } finally {
          renderFreeKeyList();
        }
      });
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'key-del';
      delBtn.textContent = '删除';
      delBtn.disabled = state.batchRunning;
      delBtn.addEventListener('click', () => {
        if (state.batchRunning) return;
        state.freeKeyItemsByProvider[p].splice(idx, 1);
        delete state.freeKeyStatusMap[`${p}:${item.key}`];
        persistFreeKeyItems(p, true);
      });
      actions.appendChild(testOneBtn);
      actions.appendChild(delBtn);
      row.appendChild(info);
      row.appendChild(actions);
      ui.freeKeyList.appendChild(row);
    }
  }

  function persistGeminiKeyItems(syncSidebarInput = true) {
    state.geminiKeys = state.geminiKeyItems.map(item => item.key);
    chrome.storage.local.set({
      gemini_api_keys: state.geminiKeys,
      gemini_api_key_items: state.geminiKeyItems
    });
    if (syncSidebarInput && ui.geminiKeysInput) {
      ui.geminiKeysInput.value = state.geminiKeys.join('\n');
    }
    updateGeminiKeyBadge();
    updateApiKeyTabCounts();
    renderGeminiKeyList();
    updateStats();
  }

  function switchApiKeyTab(tab = 'elevenlabs') {
    const next = tab === 'gemini' ? 'gemini' : tab === 'freekey' ? 'freekey' : 'elevenlabs';
    state.activeKeyTab = next;
    if (ui.apiKeyCategoryTabs) {
      for (const btn of ui.apiKeyCategoryTabs.querySelectorAll('.key-cat-tab')) {
        const active = btn.dataset.keyTab === next;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      }
    }
    if (ui.elevenlabsKeyManagerPane) ui.elevenlabsKeyManagerPane.classList.toggle('hidden', next !== 'elevenlabs');
    if (ui.geminiKeyManagerPane) ui.geminiKeyManagerPane.classList.toggle('hidden', next !== 'gemini');
    if (ui.freeKeyManagerPane) ui.freeKeyManagerPane.classList.toggle('hidden', next !== 'freekey');
    updateApiKeyTabCounts();
    if (next === 'gemini') renderGeminiKeyList();
    else if (next === 'freekey') switchFreeKeySubTab(state.activeFreeKeySubTab || state.freeKeyProvider || 'speechify');
    else renderKeyList();
  }

  function renderGeminiKeyList() {
    if (!ui.geminiKeyList) return;
    updateApiKeyTabCounts();
    ui.geminiKeyList.replaceChildren();
    const rawQuery = ui.geminiKeySearch ? ui.geminiKeySearch.value.trim().toLowerCase() : '';
    const compactQuery = rawQuery.replace(/\s+/g, '');
    const items = state.geminiKeyItems.map((item, idx) => ({ item, idx })).filter(({ item }) => {
      if (!rawQuery) return true;
      const st = state.geminiKeyStatusMap[item.key];
      const hay = `${item.alias} ${item.key.slice(-6)} ${st ? st.message : '未测试'}`.toLowerCase();
      return hay.includes(rawQuery) || (compactQuery && hay.replace(/\s+/g, '').includes(compactQuery));
    });
    if (ui.geminiKeyListCount) {
      ui.geminiKeyListCount.textContent = rawQuery
        ? `匹配 ${items.length} / ${state.geminiKeyItems.length} 个 Gemini API`
        : `${state.geminiKeyItems.length} 个 Gemini API`;
    }
    if (ui.modalTestGeminiKeysBtn) ui.modalTestGeminiKeysBtn.disabled = state.batchRunning || !state.geminiKeyItems.length;
    if (ui.renameGeminiKeysBtn) ui.renameGeminiKeysBtn.disabled = state.batchRunning || !state.geminiKeyItems.length;
    if (ui.clearGeminiKeysBtn) ui.clearGeminiKeysBtn.disabled = state.batchRunning || !state.geminiKeyItems.length;

    if (!items.length) {
      const tip = document.createElement('div');
      tip.className = 'empty-tip';
      tip.textContent = state.geminiKeyItems.length ? '未找到匹配的 Gemini Key' : '暂无 Gemini API Key，可在下方添加或点右上角「📥 导入」';
      ui.geminiKeyList.appendChild(tip);
      return;
    }

    for (const { item, idx } of items) {
      const row = document.createElement('div');
      row.className = 'key-item';
      const info = document.createElement('div');
      info.className = 'key-info';

      const topRow = document.createElement('div');
      topRow.style.display = 'flex';
      topRow.style.alignItems = 'center';
      topRow.style.gap = '6px';
      topRow.style.flexWrap = 'wrap';

      const aliasSpan = document.createElement('span');
      aliasSpan.className = 'key-alias';
      aliasSpan.textContent = item.alias;
      aliasSpan.title = '点击修改备注';
      aliasSpan.style.cursor = 'pointer';
      aliasSpan.addEventListener('click', () => {
        if (state.batchRunning) return;
        const nextAlias = prompt('修改 Gemini Key 备注：', item.alias);
        if (nextAlias !== null && nextAlias.trim()) {
          state.geminiKeyItems[idx].alias = nextAlias.trim();
          persistGeminiKeyItems(false);
        }
      });

      const codeSpan = document.createElement('span');
      codeSpan.className = 'key-code';
      codeSpan.textContent = window.ElevenTtsProviders ? window.ElevenTtsProviders.maskSecretKey(item.key) : `••••${item.key.slice(-4)}`;

      const statusTag = document.createElement('span');
      const st = state.geminiKeyStatusMap[item.key];
      statusTag.className = 'quota-tag ' + (st ? (st.valid ? 'good' : 'low') : 'loading');
      statusTag.textContent = st ? (st.valid ? '✅ 可用' : '❌ 异常') : '待测试';
      if (st && st.message) statusTag.title = st.message;

      topRow.appendChild(aliasSpan);
      topRow.appendChild(codeSpan);
      topRow.appendChild(statusTag);
      info.appendChild(topRow);

      if (st && !st.valid && st.message) {
        const diag = document.createElement('div');
        diag.className = 'quota-diagnostic';
        diag.textContent = st.message;
        info.appendChild(diag);
      }

      const actions = document.createElement('div');
      actions.className = 'key-actions';

      const testOneBtn = document.createElement('button');
      testOneBtn.type = 'button';
      testOneBtn.className = 'gemini-key-test-btn';
      testOneBtn.textContent = '🧪';
      testOneBtn.title = '测试此 Gemini Key';
      testOneBtn.disabled = state.batchRunning;
      testOneBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (!window.ElevenTtsProviders || state.batchRunning) return;
        testOneBtn.disabled = true;
        statusTag.className = 'quota-tag loading';
        statusTag.textContent = '测试中...';
        try {
          const [res] = await window.ElevenTtsProviders.testGeminiKeys({ keys: [item.key], model: state.geminiModel });
          if (res) state.geminiKeyStatusMap[item.key] = { valid: res.valid, message: res.message };
          if (ui.geminiModalStatus && res) ui.geminiModalStatus.textContent = `${item.alias} (${res.masked}): ${res.message}`;
        } catch (err) {
          state.geminiKeyStatusMap[item.key] = { valid: false, message: err.message || '测试失败' };
        } finally {
          renderGeminiKeyList();
        }
      });

      const delBtn = document.createElement('span');
      delBtn.className = 'key-del';
      delBtn.textContent = '✕';
      delBtn.title = '删除此 Gemini Key';
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.batchRunning) return;
        if (confirm(`删除 Gemini Key「${item.alias}」？`)) {
          delete state.geminiKeyStatusMap[item.key];
          state.geminiKeyItems.splice(idx, 1);
          persistGeminiKeyItems(true);
        }
      });

      actions.appendChild(testOneBtn);
      actions.appendChild(delBtn);
      row.appendChild(info);
      row.appendChild(actions);
      ui.geminiKeyList.appendChild(row);
    }
  }

  function updateGeminiKeyBadge() {
    if (ui.geminiKeyCountBadge) {
      ui.geminiKeyCountBadge.textContent = state.geminiKeys.length > 0
        ? `${state.geminiKeys.length} 个 Key`
        : '免 Key 可直连 · 0 个 Key';
    }
    updateApiKeyTabCounts();
    if (ui.geminiKeyDrawer && state.geminiKeys.length > 0 && !ui.geminiKeyDrawer.dataset.userOpened) {
      ui.geminiKeyDrawer.classList.add('hidden');
    } else if (ui.geminiKeyDrawer && state.geminiKeys.length === 0) {
      ui.geminiKeyDrawer.classList.remove('hidden');
    }
  }

  function syncUnsavedGeminiKeysFromSidebar(silent = true) {
    if (!ui.geminiKeysInput || !window.ElevenTtsProviders) return false;
    const raw = ui.geminiKeysInput.value;
    const entries = typeof window.ElevenTtsProviders.parseGeminiKeyEntries === 'function'
      ? window.ElevenTtsProviders.parseGeminiKeyEntries(raw)
      : window.ElevenTtsProviders.parseGeminiKeys(raw).map(k => ({ alias: '', key: k }));
    const parsed = entries.map(e => e.key);
    const same = parsed.length === state.geminiKeys.length && parsed.every((k, i) => k === state.geminiKeys[i]);
    if (same) return false;
    const aliasMap = new Map(state.geminiKeyItems.map(item => [item.key, item.alias]));
    state.geminiKeyItems = entries.map((e, idx) => ({ alias: aliasMap.get(e.key) || e.alias || `Gemini ${idx + 1}`, key: e.key }));
    if (ui.geminiKeyDrawer) ui.geminiKeyDrawer.dataset.userOpened = '1';
    persistGeminiKeyItems(false);
    if (!silent && ui.geminiKeyTestStatus) {
      ui.geminiKeyTestStatus.textContent = parsed.length ? `✅ 已自动识别 ${parsed.length} 个 Gemini Key` : '';
    }
    return true;
  }

  if (ui.apiKeyCategoryTabs) {
    ui.apiKeyCategoryTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.key-cat-tab');
      if (!tab) return;
      switchApiKeyTab(tab.dataset.keyTab);
    });
  }
  if (ui.geminiKeySearch) {
    ui.geminiKeySearch.addEventListener('input', renderGeminiKeyList);
  }
  if (ui.saveNewGeminiKeyBtn) {
    const addGeminiKeyFromModal = () => {
      if (state.batchRunning) return;
      const raw = ui.newGeminiKeyVal ? ui.newGeminiKeyVal.value.trim() : '';
      const entries = window.ElevenTtsProviders && typeof window.ElevenTtsProviders.parseGeminiKeyEntries === 'function'
        ? window.ElevenTtsProviders.parseGeminiKeyEntries(raw)
        : (window.ElevenTtsProviders ? window.ElevenTtsProviders.parseGeminiKeys(raw) : []).map(k => ({ alias: '', key: k }));
      if (!entries.length) return showError('未识别到有效的 Gemini API Key（支持新版 AQ. 或旧版 AIza 开头）。');
      const baseAlias = ui.newGeminiKeyAlias ? ui.newGeminiKeyAlias.value.trim() : '';
      let added = 0;
      let skipped = 0;
      entries.forEach((entry, i) => {
        if (state.geminiKeyItems.some(x => x.key === entry.key)) { skipped++; return; }
        const alias = baseAlias
          ? (entries.length > 1 ? `${baseAlias} ${i + 1}` : baseAlias)
          : (entry.alias || `Gemini ${state.geminiKeyItems.length + 1}`);
        state.geminiKeyItems.push({ alias, key: entry.key });
        added++;
      });
      if (ui.newGeminiKeyAlias) ui.newGeminiKeyAlias.value = '';
      if (ui.newGeminiKeyVal) ui.newGeminiKeyVal.value = '';
      persistGeminiKeyItems(true);
      const msg = added
        ? `✅ 已添加 ${added} 个 Gemini Key${skipped ? `（跳过重复 ${skipped} 个）` : ''}`
        : '该 Gemini Key 已存在，无需重复添加';
      if (ui.geminiModalStatus) ui.geminiModalStatus.textContent = msg;
      setStatus(msg);
    };
    ui.saveNewGeminiKeyBtn.addEventListener('click', addGeminiKeyFromModal);
    if (ui.newGeminiKeyVal) {
      ui.newGeminiKeyVal.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); addGeminiKeyFromModal(); }
      });
    }
  }
  if (ui.renameGeminiKeysBtn) {
    ui.renameGeminiKeysBtn.addEventListener('click', () => {
      if (state.batchRunning || !state.geminiKeyItems.length) return;
      state.geminiKeyItems.forEach((item, idx) => { item.alias = `Gemini ${idx + 1}`; });
      persistGeminiKeyItems(false);
      if (ui.geminiModalStatus) ui.geminiModalStatus.textContent = `✅ 已按顺序重命名 ${state.geminiKeyItems.length} 个 Gemini Key`;
    });
  }
  if (ui.clearGeminiKeysBtn) {
    ui.clearGeminiKeysBtn.addEventListener('click', () => {
      if (state.batchRunning || !state.geminiKeyItems.length) return;
      if (!confirm(`确认清空全部 ${state.geminiKeyItems.length} 个 Gemini API Key？`)) return;
      state.geminiKeyItems = [];
      state.geminiKeyStatusMap = {};
      persistGeminiKeyItems(true);
      if (ui.geminiModalStatus) ui.geminiModalStatus.textContent = '已清空全部 Gemini Key';
    });
  }
  if (ui.modalTestGeminiKeysBtn) {
    ui.modalTestGeminiKeysBtn.addEventListener('click', async () => {
      if (!window.ElevenTtsProviders || state.batchRunning || !state.geminiKeyItems.length) return;
      ui.modalTestGeminiKeysBtn.disabled = true;
      if (ui.geminiModalStatus) ui.geminiModalStatus.textContent = `⏳ 正在测试 ${state.geminiKeyItems.length} 个 Gemini Key...`;
      try {
        const results = await window.ElevenTtsProviders.testGeminiKeys({ keys: state.geminiKeys, model: state.geminiModel });
        for (const r of results) {
          state.geminiKeyStatusMap[r.key] = { valid: r.valid, message: r.message };
        }
        const okCount = results.filter(r => r.valid).length;
        if (ui.geminiModalStatus) ui.geminiModalStatus.textContent = `🧪 测试完成：${okCount}/${results.length} 个可用`;
        setStatus(`Gemini Key 测试完成：${okCount}/${results.length} 可用`, okCount ? undefined : 'error');
      } catch (err) {
        if (ui.geminiModalStatus) ui.geminiModalStatus.textContent = `❌ ${err.message}`;
      } finally {
        ui.modalTestGeminiKeysBtn.disabled = false;
        renderGeminiKeyList();
      }
    });
  }
  if (ui.geminiKeyFileInput) {
    ui.geminiKeyFileInput.addEventListener('change', async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const text = await f.text();
        let imported = [];
        if (f.name.toLowerCase().endsWith('.json')) {
          const data = JSON.parse(text.replace(/^\uFEFF/, ''));
          const arr = Array.isArray(data) ? data : (data.gemini_api_key_items || data.gemini_api_keys || data.tts_keys || data.keys || [data]);
          imported = normalizeGeminiKeyItems(arr);
        } else if (window.ElevenTtsProviders && typeof window.ElevenTtsProviders.parseGeminiKeyEntries === 'function') {
          imported = window.ElevenTtsProviders.parseGeminiKeyEntries(text);
        } else {
          const lines = text.split(/\r\n|\n/).map(l => l.trim()).filter(Boolean);
          for (const line of lines) {
            const cells = parseCsvLine(line);
            const parsed = window.ElevenTtsProviders ? window.ElevenTtsProviders.parseGeminiKeys(line) : [];
            if (!parsed.length) continue;
            const aliasCell = cells.length >= 2 && !parsed.includes(cells[0]) ? cells[0] : '';
            for (const k of parsed) imported.push({ alias: aliasCell, key: k });
          }
        }
        let added = 0;
        let skipped = 0;
        for (const entry of imported) {
          if (state.geminiKeyItems.some(x => x.key === entry.key)) { skipped++; continue; }
          state.geminiKeyItems.push({ alias: entry.alias || `Gemini ${state.geminiKeyItems.length + 1}`, key: entry.key });
          added++;
        }
        persistGeminiKeyItems(true);
        const msg = `✅ Gemini Key 导入完成：新增 ${added} 个${skipped ? `，跳过重复 ${skipped} 个` : ''}`;
        if (ui.geminiModalStatus) ui.geminiModalStatus.textContent = msg;
        setStatus(msg);
      } catch (err) {
        showError('导入 Gemini Key 文件失败：' + (err.message || '格式错误'));
      }
      e.target.value = '';
    });
  }

  if (ui.freeKeySubTabs) {
    ui.freeKeySubTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.freekey-sub-tab');
      if (!btn) return;
      switchFreeKeySubTab(btn.dataset.freeProvider);
    });
  }
  if (ui.freeKeySearch) {
    ui.freeKeySearch.addEventListener('input', renderFreeKeyList);
  }
  if (ui.saveNewFreeKeyBtn) {
    const addFreeKeyFromModal = () => {
      if (state.batchRunning) return;
      const p = state.activeFreeKeySubTab || 'speechify';
      const meta = getFreeProviderMeta(p);
      const raw = ui.newFreeKeyVal ? ui.newFreeKeyVal.value.trim() : '';
      const entries = window.ElevenTtsProviders ? window.ElevenTtsProviders.parseProviderKeyEntries(raw, p) : [];
      if (!entries.length) return showError(`未识别到有效的 ${meta.name} API Key。`);
      const baseAlias = ui.newFreeKeyAlias ? ui.newFreeKeyAlias.value.trim() : '';
      const targetList = getFreeKeyItems(p);
      let added = 0;
      let skipped = 0;
      entries.forEach((entry, i) => {
        if (targetList.some(x => x.key === entry.key)) { skipped++; return; }
        const alias = baseAlias
          ? (entries.length > 1 ? `${baseAlias} ${i + 1}` : baseAlias)
          : (entry.alias || `${meta.shortLabel} ${targetList.length + 1}`);
        targetList.push({ alias, key: entry.key });
        added++;
      });
      state.freeKeyItemsByProvider[p] = targetList;
      if (ui.newFreeKeyAlias) ui.newFreeKeyAlias.value = '';
      if (ui.newFreeKeyVal) ui.newFreeKeyVal.value = '';
      persistFreeKeyItems(p, true);
      if (added && !state.freeKeyVoicesLoaded[p]) loadFreeProviderVoices(p, false);
      const msg = added
        ? `✅ 已添加 ${added} 个 ${meta.shortLabel} Key${skipped ? `（跳过重复 ${skipped} 个）` : ''}`
        : `该 ${meta.shortLabel} Key 已存在，无需重复添加`;
      if (ui.freeKeyModalStatus) ui.freeKeyModalStatus.textContent = msg;
      setStatus(msg);
    };
    ui.saveNewFreeKeyBtn.addEventListener('click', addFreeKeyFromModal);
    if (ui.newFreeKeyVal) {
      ui.newFreeKeyVal.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); addFreeKeyFromModal(); }
      });
    }
  }
  if (ui.renameFreeKeysBtn) {
    ui.renameFreeKeysBtn.addEventListener('click', () => {
      const p = state.activeFreeKeySubTab || 'speechify';
      const meta = getFreeProviderMeta(p);
      const list = getFreeKeyItems(p);
      if (state.batchRunning || !list.length) return;
      list.forEach((item, idx) => { item.alias = `${meta.shortLabel} ${idx + 1}`; });
      persistFreeKeyItems(p, false);
      if (ui.freeKeyModalStatus) ui.freeKeyModalStatus.textContent = `✅ 已按顺序重命名 ${list.length} 个 ${meta.shortLabel} Key`;
    });
  }
  if (ui.clearFreeKeysBtn) {
    ui.clearFreeKeysBtn.addEventListener('click', () => {
      const p = state.activeFreeKeySubTab || 'speechify';
      const meta = getFreeProviderMeta(p);
      const list = getFreeKeyItems(p);
      if (state.batchRunning || !list.length) return;
      if (!confirm(`确认清空全部 ${list.length} 个 ${meta.name} API Key？`)) return;
      for (const item of list) delete state.freeKeyStatusMap[`${p}:${item.key}`];
      state.freeKeyItemsByProvider[p] = [];
      persistFreeKeyItems(p, true);
      if (ui.freeKeyModalStatus) ui.freeKeyModalStatus.textContent = `已清空全部 ${meta.shortLabel} Key`;
    });
  }
  if (ui.modalTestFreeKeysBtn) {
    ui.modalTestFreeKeysBtn.addEventListener('click', async () => {
      const p = state.activeFreeKeySubTab || 'speechify';
      const meta = getFreeProviderMeta(p);
      const keys = getFreeKeys(p);
      if (!window.ElevenTtsProviders || state.batchRunning || !keys.length) return;
      ui.modalTestFreeKeysBtn.disabled = true;
      if (ui.freeKeyModalStatus) ui.freeKeyModalStatus.textContent = `⏳ 正在免扣费检测 ${keys.length} 个 ${meta.shortLabel} Key...`;
      try {
        const results = await testFreeKeysForProvider(p, keys);
        for (const r of results) state.freeKeyStatusMap[`${p}:${r.key}`] = { valid: r.valid, message: r.message };
        const okCount = results.filter(r => r.valid).length;
        if (ui.freeKeyModalStatus) ui.freeKeyModalStatus.textContent = `🧪 检测完成：${okCount}/${results.length} 个可用`;
        setStatus(`${meta.name} Key 检测完成：${okCount}/${results.length} 可用`, okCount ? undefined : 'error');
      } catch (err) {
        if (ui.freeKeyModalStatus) ui.freeKeyModalStatus.textContent = `❌ ${err.message}`;
      } finally {
        ui.modalTestFreeKeysBtn.disabled = false;
        renderFreeKeyList();
      }
    });
  }
  if (ui.freeKeyFileInput) {
    ui.freeKeyFileInput.addEventListener('change', async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const p = state.activeFreeKeySubTab || 'speechify';
      const meta = getFreeProviderMeta(p);
      try {
        const text = await f.text();
        let imported = [];
        if (f.name.toLowerCase().endsWith('.json')) {
          const data = JSON.parse(text.replace(/^\uFEFF/, ''));
          const arr = Array.isArray(data) ? data : (data.freekey_keys_by_provider?.[p] || data[p] || data.keys || [data]);
          imported = normalizeFreeKeyItems(arr, p);
        } else {
          imported = window.ElevenTtsProviders ? window.ElevenTtsProviders.parseProviderKeyEntries(text, p) : [];
        }
        const targetList = getFreeKeyItems(p);
        let added = 0;
        let skipped = 0;
        for (const entry of imported) {
          if (targetList.some(x => x.key === entry.key)) { skipped++; continue; }
          targetList.push({ alias: entry.alias || `${meta.shortLabel} ${targetList.length + 1}`, key: entry.key });
          added++;
        }
        state.freeKeyItemsByProvider[p] = targetList;
        persistFreeKeyItems(p, true);
        if (added && !state.freeKeyVoicesLoaded[p]) loadFreeProviderVoices(p, false);
        const msg = `✅ ${meta.shortLabel} Key 导入完成：新增 ${added} 个${skipped ? `，跳过重复 ${skipped} 个` : ''}`;
        if (ui.freeKeyModalStatus) ui.freeKeyModalStatus.textContent = msg;
        setStatus(msg);
      } catch (err) {
        showError(`导入 ${meta.shortLabel} Key 文件失败：` + (err.message || '格式错误'));
      }
      e.target.value = '';
    });
  }

  function getActiveExternalVoiceItems() {
    if (state.ttsEngine === 'gemini') {
      const cat = state.geminiCategory || 'all';
      return GEMINI_VOICE_CATALOG.filter(v => cat === 'all' || v.group === cat);
    }
    if (state.ttsEngine === 'edge') {
      const list = state.edgeVoices.length
        ? state.edgeVoices
        : (window.ElevenTtsProviders ? window.ElevenTtsProviders.EDGE_FALLBACK_VOICES.map(window.ElevenTtsProviders.normalizeEdgeVoice) : []);
      const loc = (state.edgeLocale || 'all').toLowerCase();
      if (loc === 'all') return list;
      return list.filter(v => String(v.locale || '').toLowerCase().startsWith(loc + '-') || String(v.locale || '').toLowerCase() === loc);
    }
    if (state.ttsEngine === 'freekey') {
      const list = getFreeProviderVoicesList(state.freeKeyProvider);
      const loc = (state.freeKeyLocale || 'all').toLowerCase();
      if (loc === 'all') return list;
      return list.filter(v => {
        const vLoc = String(v.locale || '').toLowerCase();
        const langs = Array.isArray(v.languages) ? v.languages.map(l => String(l).toLowerCase()) : [];
        if (vLoc === 'multi') return true;
        return vLoc === loc || vLoc.startsWith(loc + '-') || langs.some(l => l === loc || l.startsWith(loc + '-'));
      });
    }
    return [];
  }

  let edgeVoicesLoadingPromise = null;
  async function loadEdgeVoices(force = false) {
    if (!window.ElevenTtsProviders) return;
    if (state.edgeVoicesLoaded && !force && state.edgeVoices.length > 0) return;
    if (edgeVoicesLoadingPromise && !force) return edgeVoicesLoadingPromise;
    if (ui.edgeVoiceCountBadge) ui.edgeVoiceCountBadge.textContent = '加载音色中...';
    edgeVoicesLoadingPromise = window.ElevenTtsProviders.fetchEdgeVoices()
      .then(res => {
        state.edgeVoices = Array.isArray(res.voices) ? res.voices : [];
        state.edgeVoicesLoaded = true;
        if (ui.edgeVoiceCountBadge) {
          ui.edgeVoiceCountBadge.textContent = res.source === 'online'
            ? `免 Key · ${state.edgeVoices.length} 个在线语音`
            : `免 Key · ${state.edgeVoices.length} 个内置语音`;
        }
        if (state.ttsEngine === 'edge') renderExternalEngineVoices();
      })
      .catch(() => {
        if (ui.edgeVoiceCountBadge) ui.edgeVoiceCountBadge.textContent = '免 Key · 精选语音';
        if (state.ttsEngine === 'edge') renderExternalEngineVoices();
      })
      .finally(() => { edgeVoicesLoadingPromise = null; });
    return edgeVoicesLoadingPromise;
  }

  function renderExternalEngineVoices() {
    if (!ui.voice) return;
    const query = ui.voiceSearch ? ui.voiceSearch.value.trim().toLowerCase() : '';
    const allItems = getActiveExternalVoiceItems();
    const desired = state.ttsEngine === 'gemini'
      ? state.geminiVoice
      : state.ttsEngine === 'freekey'
        ? state.freeKeySelectedVoice[state.freeKeyProvider]
        : state.edgeVoice;
    const visible = allItems.filter(v => !query || v.id === desired ||
      String(v.name || '').toLowerCase().includes(query) ||
      String(v.displayName || '').toLowerCase().includes(query) ||
      String(v.shortName || '').toLowerCase().includes(query) ||
      String(v.locale || '').toLowerCase().includes(query));

    voiceOptionsSignature = '';
    ui.voice.replaceChildren();
    if (!visible.length) {
      const empty = document.createElement('option');
      empty.value = '';
      empty.textContent = '无匹配声音，请清空搜索词';
      ui.voice.appendChild(empty);
    } else if (state.ttsEngine === 'gemini') {
      const groupDefs = state.geminiKeys.length > 0
        ? [
          ['persona', '🎭 Gemini 精选场景人设 (24 · 需免费Key)'],
          ['native', '✨ Gemini 原生音色 (30 · 需免费Key)'],
          ['free', '🌐 Google 免费免 Key (52 语种 · 直接生成)'],
          ['cloud', '☁️ Google Cloud 音色 (52 · 需Key)']
        ]
        : [
          ['free', '🌐 Google 免费免 Key (52 语种 · 直接生成)'],
          ['persona', '🎭 Gemini 精选场景人设 (24 · 需免费Key)'],
          ['native', '✨ Gemini 原生音色 (30 · 需免费Key)'],
          ['cloud', '☁️ Google Cloud 音色 (52 · 需Key)']
        ];
      for (const [key, label] of groupDefs) {
        const subset = visible.filter(v => v.group === key);
        if (!subset.length) continue;
        const og = document.createElement('optgroup');
        og.label = label;
        for (const item of subset) {
          const opt = document.createElement('option');
          opt.value = item.id;
          opt.textContent = item.displayName;
          og.appendChild(opt);
        }
        ui.voice.appendChild(og);
      }
    } else {
      const byLocale = new Map();
      for (const item of visible) {
        const key = item.locale || 'Other';
        if (!byLocale.has(key)) byLocale.set(key, []);
        byLocale.get(key).push(item);
      }
      const priorityLocale = loc => loc.startsWith('zh-') ? 0 : loc.startsWith('en-US') ? 1 : loc.startsWith('en-') ? 2 : 3;
      const sortedLocales = [...byLocale.keys()].sort((a, b) => priorityLocale(a) - priorityLocale(b) || a.localeCompare(b));
      for (const loc of sortedLocales) {
        const og = document.createElement('optgroup');
        og.label = loc;
        for (const item of byLocale.get(loc)) {
          const opt = document.createElement('option');
          opt.value = item.id;
          opt.textContent = item.displayName;
          og.appendChild(opt);
        }
        ui.voice.appendChild(og);
      }
    }

    if (desired && visible.some(v => v.id === desired)) {
      ui.voice.value = desired;
    } else if (visible.length) {
      ui.voice.value = visible[0].id;
      if (state.ttsEngine === 'gemini') state.geminiVoice = visible[0].id;
      else if (state.ttsEngine === 'edge') state.edgeVoice = visible[0].id;
      else if (state.ttsEngine === 'freekey') state.freeKeySelectedVoice[state.freeKeyProvider] = visible[0].id;
    }
    renderMultiVoiceControls();
  }

  function applyEngineUI(persist = true) {
    const engine = state.ttsEngine || 'elevenlabs';
    document.body.dataset.ttsEngine = engine;
    if (ui.ttsEngineTabs) {
      for (const tab of ui.ttsEngineTabs.querySelectorAll('.engine-tab')) {
        const active = tab.dataset.engine === engine;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', String(active));
      }
    }
    if (ui.geminiEnginePanel) ui.geminiEnginePanel.classList.toggle('hidden', engine !== 'gemini');
    if (ui.edgeEnginePanel) ui.edgeEnginePanel.classList.toggle('hidden', engine !== 'edge');
    if (ui.freeKeyEnginePanel) ui.freeKeyEnginePanel.classList.toggle('hidden', engine !== 'freekey');
    state.multiVoiceIds = state.multiVoiceIdsByEngine[engine] || [];
    voiceOptionsSignature = '';
    if (persist) chrome.storage.local.set({ tts_engine: engine });
    if (engine === 'gemini') {
      updateGeminiKeyBadge();
      renderExternalEngineVoices();
    } else if (engine === 'edge') {
      renderExternalEngineVoices();
      if (!state.edgeVoicesLoaded) loadEdgeVoices(false);
    } else if (engine === 'freekey') {
      syncFreeKeySidebarProviderUI();
      renderExternalEngineVoices();
      if (!state.freeKeyVoicesLoaded[state.freeKeyProvider]) loadFreeProviderVoices(state.freeKeyProvider, false);
    } else {
      renderVoiceLibraries();
    }
    updateStats();
  }

  if (ui.ttsEngineTabs) {
    ui.ttsEngineTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.engine-tab');
      if (!btn || state.batchRunning || state.keyMaintenance) return;
      const next = btn.dataset.engine;
      if (!['elevenlabs', 'gemini', 'edge', 'freekey'].includes(next) || next === state.ttsEngine) return;
      stopActivePreview();
      state.ttsEngine = next;
      applyEngineUI(true);
      const label = next === 'gemini'
        ? 'Google 免费免 Key / Gemini'
        : next === 'edge'
          ? '微软 Edge 免费神经语音'
          : next === 'freekey'
            ? `免费 Key (${getFreeProviderMeta(state.freeKeyProvider).name})`
            : 'ElevenLabs 负载均衡池';
      setStatus(`✅ 已切换配音引擎：${label}`);
    });
  }
  if (ui.freeKeyProviderSelect) {
    ui.freeKeyProviderSelect.addEventListener('change', () => {
      const next = ['speechify', 'inworld', 'deepgram'].includes(ui.freeKeyProviderSelect.value) ? ui.freeKeyProviderSelect.value : 'speechify';
      if (next === state.freeKeyProvider) return;
      stopActivePreview();
      state.freeKeyProvider = next;
      state.activeFreeKeySubTab = next;
      if (ui.freeKeyDrawer) delete ui.freeKeyDrawer.dataset.userOpened;
      chrome.storage.local.set({ freekey_provider: next });
      syncFreeKeySidebarProviderUI();
      if (state.ttsEngine === 'freekey') {
        renderExternalEngineVoices();
        if (!state.freeKeyVoicesLoaded[next]) loadFreeProviderVoices(next, false);
      }
      updateStats();
      setStatus(`✅ 已切换免费 Key 平台：${getFreeProviderMeta(next).name}`);
    });
  }
  if (ui.toggleFreeKeysBtn && ui.freeKeyDrawer) {
    ui.toggleFreeKeysBtn.addEventListener('click', () => {
      const opening = ui.freeKeyDrawer.classList.contains('hidden');
      ui.freeKeyDrawer.classList.toggle('hidden', !opening);
      ui.freeKeyDrawer.dataset.userOpened = opening ? '1' : '';
    });
  }
  if (ui.freeKeysInput) {
    let freeKeyInputTimer = null;
    ui.freeKeysInput.addEventListener('input', () => {
      clearTimeout(freeKeyInputTimer);
      freeKeyInputTimer = setTimeout(() => {
        syncUnsavedFreeKeysFromSidebar(false);
      }, 220);
    });
  }
  if (ui.saveFreeKeysBtn && ui.freeKeysInput) {
    ui.saveFreeKeysBtn.addEventListener('click', () => {
      const p = state.freeKeyProvider || 'speechify';
      const meta = getFreeProviderMeta(p);
      const entries = window.ElevenTtsProviders ? window.ElevenTtsProviders.parseProviderKeyEntries(ui.freeKeysInput.value, p) : [];
      const aliasMap = new Map(getFreeKeyItems(p).map(item => [item.key, item.alias]));
      state.freeKeyItemsByProvider[p] = entries.map((e, idx) => ({
        alias: aliasMap.get(e.key) || e.alias || `${meta.shortLabel} ${idx + 1}`,
        key: e.key
      }));
      if (ui.freeKeyDrawer) delete ui.freeKeyDrawer.dataset.userOpened;
      persistFreeKeyItems(p, true);
      if (entries.length) loadFreeProviderVoices(p, false);
      if (ui.freeKeyTestStatus) ui.freeKeyTestStatus.textContent = entries.length ? `✅ 已保存 ${entries.length} 个 ${meta.shortLabel} Key` : `已清空 ${meta.shortLabel} Keys`;
      setStatus(entries.length ? `✅ 已保存 ${entries.length} 个 ${meta.name} API Key` : `已清空 ${meta.name} API Key`);
    });
  }
  if (ui.testFreeKeysBtn) {
    ui.testFreeKeysBtn.addEventListener('click', async () => {
      if (!window.ElevenTtsProviders) return;
      const p = state.freeKeyProvider || 'speechify';
      const meta = getFreeProviderMeta(p);
      const entries = window.ElevenTtsProviders.parseProviderKeyEntries(ui.freeKeysInput ? ui.freeKeysInput.value : getFreeKeys(p), p);
      const parsed = entries.map(e => e.key);
      if (!parsed.length) return showError(`请先粘贴至少 1 个 ${meta.name} API Key。`);
      const aliasMap = new Map(getFreeKeyItems(p).map(item => [item.key, item.alias]));
      state.freeKeyItemsByProvider[p] = entries.map((e, idx) => ({
        alias: aliasMap.get(e.key) || e.alias || `${meta.shortLabel} ${idx + 1}`,
        key: e.key
      }));
      persistFreeKeyItems(p, false);
      ui.testFreeKeysBtn.disabled = true;
      if (ui.freeKeyTestStatus) ui.freeKeyTestStatus.textContent = `⏳ 正在免扣费检测 ${parsed.length} 个 ${meta.shortLabel} Key...`;
      try {
        const res = await testFreeKeysForProvider(p, parsed);
        for (const r of res) state.freeKeyStatusMap[`${p}:${r.key}`] = { valid: r.valid, message: r.message };
        const okCount = res.filter(r => r.valid).length;
        if (ui.freeKeyTestStatus) ui.freeKeyTestStatus.textContent = res.map(r => `${r.masked}: ${r.message}`).join('\n');
        renderFreeKeyList();
        if (okCount) loadFreeProviderVoices(p, true);
        setStatus(`${meta.name} Key 检测完成：${okCount}/${res.length} 可用`, okCount ? undefined : 'error');
      } catch (err) {
        if (ui.freeKeyTestStatus) ui.freeKeyTestStatus.textContent = `❌ ${err.message}`;
      } finally {
        ui.testFreeKeysBtn.disabled = false;
        updateStats();
      }
    });
  }
  if (ui.freeKeyModelSelect) {
    ui.freeKeyModelSelect.addEventListener('change', () => {
      const p = state.freeKeyProvider || 'speechify';
      state.freeKeyModels[p] = ui.freeKeyModelSelect.value;
      chrome.storage.local.set({ freekey_model_by_provider: state.freeKeyModels });
    });
  }
  if (ui.freeKeyLocaleSelect) {
    ui.freeKeyLocaleSelect.addEventListener('change', () => {
      state.freeKeyLocale = ui.freeKeyLocaleSelect.value;
      chrome.storage.local.set({ freekey_locale: state.freeKeyLocale });
      if (state.ttsEngine === 'freekey') renderExternalEngineVoices();
    });
  }
  if (ui.deepgramSpeed) {
    ui.deepgramSpeed.addEventListener('input', () => {
      state.deepgramSpeed = Math.max(0.7, Math.min(1.5, Number(ui.deepgramSpeed.value) || 1));
      if (ui.valDeepgramSpeed) ui.valDeepgramSpeed.textContent = `${state.deepgramSpeed.toFixed(2)}x`;
      chrome.storage.local.set({ deepgram_speed: state.deepgramSpeed });
      updateStats();
    });
  }
  if (ui.toggleGeminiKeysBtn && ui.geminiKeyDrawer) {
    ui.toggleGeminiKeysBtn.addEventListener('click', () => {
      const opening = ui.geminiKeyDrawer.classList.contains('hidden');
      ui.geminiKeyDrawer.classList.toggle('hidden', !opening);
      ui.geminiKeyDrawer.dataset.userOpened = opening ? '1' : '';
    });
  }
  if (ui.geminiKeysInput) {
    let geminiInputTimer = null;
    ui.geminiKeysInput.addEventListener('input', () => {
      clearTimeout(geminiInputTimer);
      geminiInputTimer = setTimeout(() => {
        if (syncUnsavedGeminiKeysFromSidebar(false) && state.ttsEngine === 'gemini') {
          renderExternalEngineVoices();
        }
      }, 220);
    });
  }
  if (ui.saveGeminiKeysBtn && ui.geminiKeysInput) {
    ui.saveGeminiKeysBtn.addEventListener('click', () => {
      const entries = window.ElevenTtsProviders && typeof window.ElevenTtsProviders.parseGeminiKeyEntries === 'function'
        ? window.ElevenTtsProviders.parseGeminiKeyEntries(ui.geminiKeysInput.value)
        : (window.ElevenTtsProviders ? window.ElevenTtsProviders.parseGeminiKeys(ui.geminiKeysInput.value) : []).map(k => ({ alias: '', key: k }));
      const aliasMap = new Map(state.geminiKeyItems.map(item => [item.key, item.alias]));
      state.geminiKeyItems = entries.map((e, idx) => ({ alias: aliasMap.get(e.key) || e.alias || `Gemini ${idx + 1}`, key: e.key }));
      if (ui.geminiKeyDrawer) delete ui.geminiKeyDrawer.dataset.userOpened;
      persistGeminiKeyItems(true);
      if (state.ttsEngine === 'gemini') renderExternalEngineVoices();
      if (ui.geminiKeyTestStatus) ui.geminiKeyTestStatus.textContent = entries.length ? `✅ 已保存 ${entries.length} 个 Gemini Key` : '已清空 Gemini Keys';
      setStatus(entries.length ? `✅ 已保存 ${entries.length} 个 Gemini API Key` : '已清空 Gemini API Key');
    });
  }
  if (ui.testGeminiKeysBtn) {
    ui.testGeminiKeysBtn.addEventListener('click', async () => {
      if (!window.ElevenTtsProviders) return;
      const entries = typeof window.ElevenTtsProviders.parseGeminiKeyEntries === 'function'
        ? window.ElevenTtsProviders.parseGeminiKeyEntries(ui.geminiKeysInput ? ui.geminiKeysInput.value : state.geminiKeys)
        : window.ElevenTtsProviders.parseGeminiKeys(ui.geminiKeysInput ? ui.geminiKeysInput.value : state.geminiKeys).map(k => ({ alias: '', key: k }));
      const parsed = entries.map(e => e.key);
      if (!parsed.length) return showError('请先粘贴至少 1 个 Gemini API Key（支持 AQ. / AIza 开头）。');
      const aliasMap = new Map(state.geminiKeyItems.map(item => [item.key, item.alias]));
      state.geminiKeyItems = entries.map((e, idx) => ({ alias: aliasMap.get(e.key) || e.alias || `Gemini ${idx + 1}`, key: e.key }));
      persistGeminiKeyItems(false);
      ui.testGeminiKeysBtn.disabled = true;
      if (ui.geminiKeyTestStatus) ui.geminiKeyTestStatus.textContent = `⏳ 正在测试 ${parsed.length} 个 Gemini Key...`;
      try {
        const res = await window.ElevenTtsProviders.testGeminiKeys({ keys: parsed, model: state.geminiModel });
        for (const r of res) state.geminiKeyStatusMap[r.key] = { valid: r.valid, message: r.message };
        const okCount = res.filter(r => r.valid).length;
        if (ui.geminiKeyTestStatus) {
          ui.geminiKeyTestStatus.textContent = res.map(r => `${r.masked}: ${r.message}`).join('\n');
        }
        renderGeminiKeyList();
        setStatus(`Gemini Key 测试完成：${okCount}/${res.length} 可用`, okCount ? undefined : 'error');
      } catch (err) {
        if (ui.geminiKeyTestStatus) ui.geminiKeyTestStatus.textContent = `❌ ${err.message}`;
      } finally {
        ui.testGeminiKeysBtn.disabled = false;
        updateStats();
      }
    });
  }
  if (ui.geminiModelSelect) {
    ui.geminiModelSelect.addEventListener('change', () => {
      state.geminiModel = ui.geminiModelSelect.value;
      chrome.storage.local.set({ gemini_tts_model: state.geminiModel });
    });
  }
  if (ui.geminiCategorySelect) {
    ui.geminiCategorySelect.addEventListener('change', () => {
      state.geminiCategory = ui.geminiCategorySelect.value;
      chrome.storage.local.set({ gemini_tts_category: state.geminiCategory });
      if (state.ttsEngine === 'gemini') renderExternalEngineVoices();
    });
  }
  if (ui.geminiStyleSelect) {
    ui.geminiStyleSelect.addEventListener('change', () => {
      state.geminiStyle = ui.geminiStyleSelect.value;
      chrome.storage.local.set({ gemini_tts_style: state.geminiStyle });
    });
  }
  if (ui.geminiCustomPrompt) {
    ui.geminiCustomPrompt.addEventListener('input', () => {
      state.geminiCustomPrompt = ui.geminiCustomPrompt.value;
      chrome.storage.local.set({ gemini_tts_custom_prompt: state.geminiCustomPrompt });
    });
  }
  if (ui.edgeLocaleSelect) {
    ui.edgeLocaleSelect.addEventListener('change', () => {
      state.edgeLocale = ui.edgeLocaleSelect.value;
      chrome.storage.local.set({ edge_tts_locale: state.edgeLocale });
      if (state.ttsEngine === 'edge') renderExternalEngineVoices();
    });
  }
  if (ui.edgeRate) {
    ui.edgeRate.addEventListener('input', () => {
      state.edgeRate = Number(ui.edgeRate.value) || 0;
      if (ui.valEdgeRate) ui.valEdgeRate.textContent = window.ElevenTtsProviders ? window.ElevenTtsProviders.formatSignedPercent(state.edgeRate) : `${state.edgeRate}%`;
      chrome.storage.local.set({ edge_tts_rate: state.edgeRate });
    });
  }
  if (ui.edgePitch) {
    ui.edgePitch.addEventListener('input', () => {
      state.edgePitch = Number(ui.edgePitch.value) || 0;
      if (ui.valEdgePitch) ui.valEdgePitch.textContent = window.ElevenTtsProviders ? window.ElevenTtsProviders.formatSignedHz(state.edgePitch) : `${state.edgePitch}Hz`;
      chrome.storage.local.set({ edge_tts_pitch: state.edgePitch });
    });
  }
  function selectedOutputFormat() { return ui.format.value === 'mp3_as_mp4' ? 'mp3_44100_128' : ui.format.value; }
  function ensureVoiceFamilies() {
    if (!voiceFamiliesDirty) return;
    state.voiceFamilies = ElevenVoiceIndex.build(state.voiceCatalog.values());
    voiceFamiliesDirty = false;
    allocationCache = null;
  }
  function allocationSelection() {
    ensureVoiceFamilies();
    const voice = activeBatchVoiceId || selectedVoiceId();
    return state.voiceFamilies.get(voice) || [...state.voiceFamilies.values()].find(family => family.voiceIds.has(voice)) || null;
  }
  function getAllocationPriorities() {
    const selected = allocationSelection();
    const signature = selected?.id || (activeBatchVoiceId || selectedVoiceId());
    if (!allocationCache || allocationCache.selection !== signature || allocationCache.policy !== state.voicePriority) {
      const items = getPoolKeys().map(item => ({ ...item, accountId: state.quotaListCache[item.key]?.accountId }));
      allocationCache = { selection: signature, policy: state.voicePriority,
        priorities: ElevenVoiceIndex.allocationPriorities(items, state.voiceLibraries, state.voiceFamilies, selected, state.voicePriority) };
    }
    return allocationCache.priorities;
  }
  function allocationDiagnostic(priority, quota) {
    if (ElevenVoiceIndex.freshQuota(quota) && quota.invalid === true) return '密钥无效 · 不参与生成';
    if (!priority) return '';
    const label = priority.systemOnly ? '系统专用 · 优先' : priority.rank === 0 ? '当前声音专用 · 优先' :
      priority.rank === 1 ? '声音库未知 · 备用' : `保留其他自定义声音 · 最少 ${priority.coverage} 个账号共享 · ${priority.reserved} 组`;
    return label + (priority.blocked ? ' · 已保护' : '');
  }
  function getVoiceRoutes(selection = activeBatchVoiceId || selectedVoiceId(), ignoreCustom = false) {
    ensureVoiceFamilies();
    const custom = !ignoreCustom && !activeBatchVoiceId && ui.customVoiceId.value.trim();
    let family = !custom && state.voiceFamilies.get(selection);
    if (!custom && !family && typeof selection === 'string' && selection.startsWith('own:')) {
      const targetNameKey = normalizeVoiceNameKey(decodeURIComponent(selection.slice(4)));
      family = [...state.voiceFamilies.values()].find(f => f.category !== 'premade' && normalizeVoiceNameKey(f.name) === targetNameKey) || null;
    }
    if (!custom && !family && selection) {
      family = [...state.voiceFamilies.values()].find(f => f.voiceIds && f.voiceIds.has(selection)) || null;
    }
    if (family && family.category !== 'premade') return ElevenVoiceIndex.routes(family, state.voiceOverrides[family.id]);
    const id = custom || (family && family.id) || selection;
    return /^[A-Za-z0-9_-]+$/.test(id || '') ? new Map(getPoolKeys().map(item => [item.key, id])) : new Map();
  }
  function voiceCacheKey(key, voice) { return key + ':' + voice; }
  function getVoiceCache(key, voice) {
    const info = state.voiceAccessCache.get(voiceCacheKey(key, voice));
    return info && Date.now() - info.ts < 300000 ? info : null;
  }

  function renderVoicePoolSummary() {
    const voice = selectedVoiceId();
    if (!voice) { ui.voicePoolSummary.textContent = '未选择声音'; ui.voicePrioritySummary.textContent = ''; return; }
    const items = getPoolKeys();
    const priorities = getAllocationPriorities();
    const routes = getVoiceRoutes(voice);
    const counts = { available: 0, unavailable: 0, unknown: 0, unscanned: 0 };
    const visible = [];
    let skipped = 0;
    let formatBlocked = 0;
    const allocationCounts = { first: 0, personal: 0, unknown: 0 };
    for (const item of items) {
      if (!routes.has(item.key)) continue;
      const info = getVoiceCache(item.key, routes.get(item.key));
      const priority = priorities.get(item.key);
      allocationCounts[priority.rank === 0 ? 'first' : priority.rank === 1 ? 'unknown' : 'personal']++;
      counts[info ? info.access : 'unscanned']++;
      const limits = state.generationSkips.limits(item.key, routes.get(item.key), ui.model.value, selectedOutputFormat());
      if (limits.formatBlocked) formatBlocked++;
      if (limits.disabled || limits.ceiling <= 0 || limits.readyAt > Date.now() || priority.blocked) skipped++;
      else if (!info || info.access !== 'unavailable') visible.push(item);
    }
    const quota = ElevenApiPool.summarize(visible.map(item => {
      const info = state.quotaListCache[item.key];
      return { key: item.key, accountId: info && info.accountId, remaining: info && info.left,
        disabled: info && info.disabled, invalid: info && info.invalid, quotaState: info && info.quotaState, scanned: Boolean(info) };
    }));
    const family = state.voiceFamilies.get(voice);
    ui.voicePrioritySummary.textContent = allocationSelection()?.category === 'premade'
      ? `系统专用 ${allocationCounts.first} · 自定义备用 ${allocationCounts.personal} · 库未知 ${allocationCounts.unknown}`
      : `当前声音优先 ${allocationCounts.first} · 保留其他声音 ${allocationCounts.personal} · 库未知 ${allocationCounts.unknown}`;
    const name = family?.name || voice;
    ui.voicePoolSummary.title = name + '\n映射 Voice ID: ' + [...new Set(routes.values())].join(', ');
    const stale = visible.filter(item => state.quotaListCache[item.key] && !ElevenVoiceIndex.freshQuota(state.quotaListCache[item.key])).length;
    ui.voicePoolSummary.textContent = `已映射 ${routes.size}/${items.length} API · 声音可见 ${counts.available}/${routes.size} · 无声音 ${counts.unavailable} · 未知 ${counts.unknown} · 未核验 ${counts.unscanned}\n生成跳过 ${skipped}${formatBlocked ? `（格式受限 ${formatBlocked}）` : ''} · 可尝试 ${visible.length}\n对应已知额度 ${quota.remaining.toLocaleString()} credits${stale ? ' · 过期快照 ' + stale : ''}`;
  }

  async function getVoiceAccess(key, voice, force = false) {
    const cached = getVoiceCache(key, voice);
    if (!force && cached) return cached;
    const id = voiceCacheKey(key, voice);
    if (voiceRequests.has(id)) return voiceRequests.get(id);
    const request = (async () => {
      await acquireQuotaSlot();
      let info;
      try {
        const response = await fetchWithTimeout('https://api.elevenlabs.io/v1/voices/' + encodeURIComponent(voice), { headers: { 'xi-api-key': key } });
        if (!response.ok) throw await createApiError(response, '声音权限查询失败');
        let data;
        try { data = await response.json(); }
        catch { throw queryResponseError('声音接口返回的内容不是有效 JSON。', 'invalid_voice_response'); }
        if (!data || typeof data.voice_id !== 'string') throw queryResponseError('声音接口没有返回有效 Voice ID。', 'invalid_voice_response');
        info = { access: data.voice_id === voice ? 'available' : 'unknown', name: data.name || '', httpStatus: 200,
          endpoint: '/v1/voices/' + voice, errorCode: data.voice_id === voice ? '' : 'voice_id_mismatch',
          errorMessage: data.voice_id === voice ? '' : '返回 Voice ID 与所选 ID 不一致，暂时无法确认声音访问。', ts: Date.now() };
      } catch (error) {
        info = { access: ElevenApiKeys.voiceAccessError(error), ...queryErrorInfo(error, key, '/v1/voices/' + voice), ts: Date.now() };
      } finally { releaseQuotaSlot(); }
      state.voiceAccessCache.set(id, { ...info, key, voice });
      scheduleQuotaSave();
      schedulePoolRender();
      return info;
    })();
    voiceRequests.set(id, request);
    try { return await request; }
    finally { voiceRequests.delete(id); }
  }

  async function scanVoicePool(voice, force = false) {
    if (!voice) return;
    for (const [id, info] of state.voiceAccessCache) if (Date.now() - info.ts >= 300000) state.voiceAccessCache.delete(id);
    if (voiceScans.has(voice)) {
      await voiceScans.get(voice);
      if (!force) return;
    }
    const routes = getVoiceRoutes(voice);
    const items = getPoolKeys().filter(item => routes.has(item.key));
    let cursor = 0;
    const scan = (async () => {
      await Promise.all(Array.from({ length: Math.min(4, items.length) }, async () => {
        while (cursor < items.length && (!state.batchRunning || !state.pauseRequested)) {
          const item = items[cursor++];
          if (state.quotaListCache[item.key]?.disabled) continue;
          await getVoiceAccess(item.key, routes.get(item.key), force);
        }
      }));
    })();
    voiceScans.set(voice, scan);
    syncKeyMaintenanceControls();
    try { await scan; }
    finally {
      voiceScans.delete(voice);
      syncKeyMaintenanceControls();
      renderVoicePoolSummary();
      if (!ui.settingsModal.classList.contains('hidden')) renderKeyList();
    }
  }

  ui.scanVoicePoolBtn.addEventListener('click', () => {
    const voice = selectedVoiceId();
    if (!voice || !getVoiceRoutes(voice).size) return showError('请选择声音或填写 Voice ID。');
    scanVoicePool(voice, true).catch(error => showError(error.message));
  });

  function voiceQuota(keys) {
    return ElevenApiPool.summarize(Array.from(keys, key => {
      const info = state.quotaListCache[key];
      return { key, accountId: info && info.accountId, remaining: info && info.left,
        disabled: info && info.disabled, invalid: info && info.invalid, quotaState: info && info.quotaState, scanned: Boolean(info) };
    }));
  }

  function setVoiceLibrary(key, library, persist = true) {
    const previous = state.voiceLibraries.get(key);
    if (previous) for (const voice of previous.voices) {
      const entry = state.voiceCatalog.get(voice.voice_id);
      if (entry) { entry.sources.delete(key); if (!entry.sources.size) state.voiceCatalog.delete(voice.voice_id); }
    }
    if (library) {
      const unique = new Map();
      for (const voice of library.voices) {
        if (voice && typeof voice.voice_id === 'string' && /^[A-Za-z0-9_-]+$/.test(voice.voice_id)) {
          const record = { voice_id: voice.voice_id, name: String(voice.name || voice.voice_id), category: String(voice.category || '') };
          if (typeof voice.is_owner === 'boolean') record.is_owner = voice.is_owner;
          unique.set(voice.voice_id, record);
        }
      }
      const clean = { key, voices: [...unique.values()], ts: Number(library.ts) || 0, error: library.error || '',
        endpoint: library.endpoint || '/v2/voices', httpStatus: library.httpStatus || 0, errorCode: library.errorCode || '',
        errorMessage: library.errorMessage || '', errorType: library.errorType || '', timeoutMs: library.timeoutMs || 0 };
      state.voiceLibraries.set(key, clean);
      for (const voice of clean.voices) {
        let entry = state.voiceCatalog.get(voice.voice_id);
        if (!entry) { entry = { ...voice, sources: new Map() }; state.voiceCatalog.set(voice.voice_id, entry); }
        entry.sources.set(key, voice);
      }
    } else state.voiceLibraries.delete(key);
    voiceFamiliesDirty = true;
    schedulePoolRender();
    if (persist) {
      clearTimeout(librarySaveTimer);
      librarySaveTimer = setTimeout(() => {
        writeLocal({ voice_libraries_cache: [...state.voiceLibraries.values()] })
          .catch(() => { ui.voiceLibrarySummary.textContent += ' · 缓存保存失败（账号未改变）'; });
      }, 500);
    }
  }

  function pruneVoiceLibraries() {
    allocationCache = null;
    const allowed = new Set(getPoolKeys().map(item => item.key));
    for (const key of state.voiceLibraries.keys()) if (!allowed.has(key)) setVoiceLibrary(key, null);
  }

  function shouldHideSingleApiVoices(items = getPoolKeys()) {
    if (!state.hideSingleApiVoices) return false;
    if (!Array.isArray(items) || items.length < 2) return false;
    let scannedOk = 0;
    for (const item of items) {
      const lib = state.voiceLibraries.get(item.key);
      if (lib && !lib.error) scannedOk++;
      if (scannedOk >= 2) return true;
    }
    return false;
  }

  function renderVoiceLibraries() {
    if (state.ttsEngine !== 'elevenlabs') {
      renderExternalEngineVoices();
      return;
    }
    const items = getPoolKeys();
    ensureVoiceFamilies();
    if (typeof updateCleanVoicesBadge === 'function') updateCleanVoicesBadge();
    const cached = items.filter(item => state.voiceLibraries.has(item.key)).length;
    const failed = items.filter(item => state.voiceLibraries.get(item.key)?.error).length;
    const stale = items.filter(item => {
      const ts = state.voiceLibraries.get(item.key)?.ts;
      return ts && Date.now() - ts >= 900000;
    }).length;
    const hideSingleApi = shouldHideSingleApiVoices(items);
    state.voiceList = [...state.voiceCatalog.values()].map(entry => {
      const voice = entry.sources.get(state.currentKey) || entry.sources.values().next().value;
      return { ...voice, sources: entry.sources };
    }).filter(voice => ElevenVoiceIndex.familyId(voice));
    const query = ui.voiceSearch.value.trim().toLowerCase();
    let selected = ui.voice.value || preferredVoice;
    if (!state.voiceFamilies.has(selected)) {
      const family = [...state.voiceFamilies.values()].find(item => item.voiceIds.has(selected));
      if (family) selected = family.id;
      else if (state.voiceCatalog.has(selected)) selected = '';
    }
    let hiddenSingleApiCount = 0;
    const familyEntries = [...state.voiceFamilies.values()].sort((a, b) => a.name.localeCompare(b.name)).map(family => {
      const routes = getVoiceRoutes(family.id, true);
      const sources = new Set([...routes].filter(([key, id]) => getVoiceCache(key, id)?.access !== 'unavailable').map(([key]) => key));
      return { family, sources };
    });
    const visibleFamilies = familyEntries.filter(({ sources }) => {
      if (hideSingleApi && sources.size <= 1) {
        hiddenSingleApiCount++;
        return false;
      }
      return true;
    });
    const visibleFamilyIds = new Set(visibleFamilies.map(({ family }) => family.id));
    if (hideSingleApi && selected && state.voiceFamilies.has(selected) && !visibleFamilyIds.has(selected)) {
      selected = visibleFamilies[0] ? visibleFamilies[0].family.id : '';
    }
    ui.voiceLibrarySummary.textContent = libraryProgress
      ? `汇总 ${libraryProgress.done}/${libraryProgress.total} 个 API · ${state.voiceFamilies.size} 个声音 · 查询失败 ${libraryProgress.failed}`
      : `${visibleFamilies.length} 个声音${hiddenSingleApiCount ? `（已隐藏 ${hiddenSingleApiCount} 个单 API 声音）` : ''} · 已查询 ${cached}/${items.length} 个 API${failed ? ' · 查询失败 ' + failed : ''}${stale ? ' · 旧缓存 ' + stale : ''}`;
    const options = visibleFamilies.filter(({ family }) => !query || family.id === selected ||
      family.name.toLowerCase().includes(query) || [...family.voiceIds].some(id => id.toLowerCase().includes(query))).map(({ family, sources }) => {
      const quota = voiceQuota(sources);
      return { id: family.id, category: family.category, voiceIds: [...family.voiceIds],
        label: `${family.name} · ${sources.size} API · 已知 ${quota.remaining.toLocaleString()} credits` };
    });
    if (selected && !options.some(option => option.id === selected) && !(hideSingleApi && state.voiceFamilies.has(selected))) {
      options.unshift({ id: selected, category: 'personal', voiceIds: /^[A-Za-z0-9_-]+$/.test(selected) ? [selected] : [], label: selected.startsWith('own:') ? decodeURIComponent(selected.slice(4)) + ' · 待汇总' : selected + ' · 待核验' });
    }
    const signature = JSON.stringify(options);
    if (signature !== voiceOptionsSignature) {
      voiceOptionsSignature = signature;
      ui.voice.replaceChildren();
      const groups = new Map([['own', '我的克隆 / 生成'], ['default', '系统声音']].map(([key, label]) => {
        const group = document.createElement('optgroup'); group.label = label; return [key, group];
      }));
      for (const option of options) {
        const element = document.createElement('option'); element.value = option.id; element.textContent = option.label;
        element.title = 'Voice IDs: ' + option.voiceIds.join(', ');
        element.dataset.voiceIds = JSON.stringify(option.voiceIds);
        const group = option.category === 'premade' ? 'default' : 'own';
        groups.get(group).appendChild(element);
      }
      for (const group of groups.values()) if (group.children.length) ui.voice.appendChild(group);
      if (!options.length) {
        const empty = document.createElement('option'); empty.value = '';
        empty.textContent = hiddenSingleApiCount
          ? `已隐藏 ${hiddenSingleApiCount} 个仅 1 API 的声音（取消上方勾选可显示）`
          : (items.length ? '尚无声音，汇总声音库或填写 ID' : '请先配置 Key');
        ui.voice.appendChild(empty);
      }
      if (selected && options.some(o => o.id === selected)) ui.voice.value = selected;
      else if (options.length) ui.voice.value = options[0].id;
      preferredVoice = ui.voice.value;
    } else if (selected && ui.voice.value !== selected && options.some(o => o.id === selected)) {
      ui.voice.value = selected;
      preferredVoice = selected;
    }
    renderMultiVoiceControls();
  }

  function renderMultiVoiceControls() {
    if (!ui.multiVoiceList || !ui.multiVoiceSummary) return;
    if (ui.multiVoicePanel) ui.multiVoicePanel.classList.toggle('hidden', !state.multiVoiceEnabled);
    const checkedSet = new Set(state.multiVoiceIds || []);
    const query = ui.voiceSearch ? ui.voiceSearch.value.trim().toLowerCase() : '';
    let items = [];
    const hideSingleApi = state.ttsEngine === 'elevenlabs' && shouldHideSingleApiVoices();
    const hiddenFamilyIds = new Set();
    if (state.ttsEngine === 'elevenlabs') {
      ensureVoiceFamilies();
      items = [...state.voiceFamilies.values()]
        .sort((a, b) => (a.category === 'premade' ? 1 : 0) - (b.category === 'premade' ? 1 : 0) || a.name.localeCompare(b.name))
        .map(family => {
          const routes = getVoiceRoutes(family.id, true);
          const sources = new Set([...routes].filter(([key, id]) => getVoiceCache(key, id)?.access !== 'unavailable').map(([key]) => key));
          if (hideSingleApi && sources.size <= 1) {
            hiddenFamilyIds.add(family.id);
            return null;
          }
          return { id: family.id, name: family.name, category: family.category, meta: `${sources.size} API` };
        })
        .filter(Boolean);
    } else if (state.ttsEngine === 'gemini') {
      items = getActiveExternalVoiceItems().map(v => ({
        id: v.id,
        name: v.displayName.replace(/^[🌐🎭✨☁️]\s*/, ''),
        category: v.group === 'persona' ? 'persona' : 'premade',
        meta: v.group === 'free' ? '免Key' : v.group === 'persona' ? '人设' : v.group === 'cloud' ? 'Cloud' : '原生'
      }));
    } else if (state.ttsEngine === 'freekey') {
      items = getActiveExternalVoiceItems().map(v => ({
        id: v.id,
        name: v.name,
        category: 'premade',
        meta: v.locale || getFreeProviderMeta(state.freeKeyProvider).shortLabel
      }));
    } else {
      items = getActiveExternalVoiceItems().map(v => ({
        id: v.id,
        name: v.name,
        category: 'premade',
        meta: v.locale || 'Neural'
      }));
    }
    const knownIds = new Set(items.map(i => i.id));
    for (const id of checkedSet) {
      if (id && !knownIds.has(id) && !hiddenFamilyIds.has(id)) {
        items.unshift({ id, name: resolveVoiceDisplayName(id) || id, category: 'custom', meta: state.ttsEngine === 'elevenlabs' ? `${getVoiceRoutes(id).size} API` : '已选' });
      }
    }
    const visible = items.filter(item => !query || checkedSet.has(item.id) || item.name.toLowerCase().includes(query) || item.id.toLowerCase().includes(query) || String(item.meta || '').toLowerCase().includes(query));
    ui.multiVoiceList.replaceChildren();
    if (!visible.length) {
      const tip = document.createElement('div');
      tip.className = 'empty-tip';
      tip.textContent = items.length ? '无匹配声音' : (state.ttsEngine === 'elevenlabs' ? '暂无可用声音，请先汇总声音库' : '暂无可用声音');
      ui.multiVoiceList.appendChild(tip);
    } else {
      for (const item of visible) {
        const row = document.createElement('div');
        const isChecked = checkedSet.has(item.id);
        row.className = 'multi-voice-item' + (isChecked ? ' checked' : '');
        const label = document.createElement('label');
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.value = item.id;
        cb.checked = isChecked;
        cb.disabled = state.batchRunning;
        cb.addEventListener('change', () => {
          const next = new Set(state.multiVoiceIds || []);
          if (cb.checked) next.add(item.id);
          else next.delete(item.id);
          state.multiVoiceIds = [...next];
          saveMultiVoicePrefs();
          renderMultiVoiceControls();
        });
        const nameSpan = document.createElement('span');
        nameSpan.className = 'multi-voice-name';
        nameSpan.textContent = (item.category === 'premade' ? '' : '★ ') + item.name;
        nameSpan.title = `${item.name} (${item.id})`;
        label.appendChild(cb);
        label.appendChild(nameSpan);
        const meta = document.createElement('span');
        meta.className = 'multi-voice-meta';
        meta.textContent = item.meta || '';
        row.appendChild(label);
        row.appendChild(meta);
        ui.multiVoiceList.appendChild(row);
      }
    }
    const selectedCount = (state.multiVoiceIds || []).filter(Boolean).length;
    ui.multiVoiceSummary.textContent = state.multiVoiceEnabled ? `已选 ${selectedCount} 个声音` : '单声模式';
    if (typeof updateStats === 'function') updateStats();
  }

  if (ui.multiVoiceToggle) {
    ui.multiVoiceToggle.addEventListener('change', () => {
      state.multiVoiceEnabled = Boolean(ui.multiVoiceToggle.checked);
      if (state.multiVoiceEnabled) {
        if (!state.multiVoiceIds.length) {
          const cur = selectedVoiceId();
          if (cur) state.multiVoiceIds = [cur];
        }
        if (ui.includeVoiceInName && !ui.includeVoiceInName.checked && state.includeVoiceInName === false) {
          state.includeVoiceInName = true;
          ui.includeVoiceInName.checked = true;
        }
      }
      saveMultiVoicePrefs();
      renderMultiVoiceControls();
    });
  }
  if (ui.multiVoiceSelectAllBtn) {
    ui.multiVoiceSelectAllBtn.addEventListener('click', () => {
      if (state.batchRunning) return;
      const checkboxes = ui.multiVoiceList ? ui.multiVoiceList.querySelectorAll('input[type="checkbox"]') : [];
      const next = new Set(state.multiVoiceIds || []);
      for (const cb of checkboxes) if (cb.value) next.add(cb.value);
      state.multiVoiceIds = [...next];
      saveMultiVoicePrefs();
      renderMultiVoiceControls();
    });
  }
  if (ui.multiVoiceClearBtn) {
    ui.multiVoiceClearBtn.addEventListener('click', () => {
      if (state.batchRunning) return;
      state.multiVoiceIds = [];
      saveMultiVoicePrefs();
      renderMultiVoiceControls();
    });
  }
  if (ui.multiVoiceSyncCurBtn) {
    ui.multiVoiceSyncCurBtn.addEventListener('click', () => {
      if (state.batchRunning) return;
      const cur = selectedVoiceId();
      if (!cur) return showError('请先在上方选择一个声音或输入 Voice ID。');
      const next = new Set(state.multiVoiceIds || []);
      next.add(cur);
      state.multiVoiceIds = [...next];
      saveMultiVoicePrefs();
      renderMultiVoiceControls();
    });
  }
  if (ui.autoVoiceSubfolder) {
    ui.autoVoiceSubfolder.addEventListener('change', () => {
      state.autoVoiceSubfolder = Boolean(ui.autoVoiceSubfolder.checked);
      saveMultiVoicePrefs();
    });
  }
  if (ui.hideSingleApiVoices) {
    ui.hideSingleApiVoices.addEventListener('change', () => {
      state.hideSingleApiVoices = Boolean(ui.hideSingleApiVoices.checked);
      chrome.storage.local.set({ hide_single_api_voices: state.hideSingleApiVoices });
      voiceOptionsSignature = '';
      renderVoiceLibraries();
      renderVoicePoolSummary();
      updateStats();
    });
  }
  if (ui.includeVoiceInName) {
    ui.includeVoiceInName.addEventListener('change', () => {
      state.includeVoiceInName = Boolean(ui.includeVoiceInName.checked);
      saveMultiVoicePrefs();
    });
  }

  async function getVoiceLibrary(key, force = false) {
    const cached = state.voiceLibraries.get(key);
    if (!force && cached && !cached.error && cached.ts <= Date.now() && Date.now() - cached.ts < 900000) return cached;
    if (libraryRequests.has(key)) return libraryRequests.get(key);
    const request = (async () => {
      const voices = [], tokens = new Set();
      let token = '';
      try {
        do {
          const url = new URL('https://api.elevenlabs.io/v2/voices');
          url.searchParams.set('page_size', '100'); url.searchParams.set('include_total_count', 'false');
          if (token) url.searchParams.set('next_page_token', token);
          await acquireQuotaSlot();
          let data;
          try {
            const response = await fetchWithTimeout(url.href, { headers: { 'xi-api-key': key } });
            if (!response.ok) throw await createApiError(response, '声音库查询失败');
            try { data = await response.json(); }
            catch { throw queryResponseError('声音库接口返回的内容不是有效 JSON。', 'invalid_voice_response'); }
          } finally { releaseQuotaSlot(); }
          if (!data || !Array.isArray(data.voices)) throw queryResponseError('声音库响应格式错误：缺少 voices 列表。', 'invalid_voice_response');
          voices.push(...data.voices);
          token = data.has_more ? data.next_page_token : '';
          if (data.has_more && (typeof token !== 'string' || !token || tokens.has(token))) throw queryResponseError('声音库分页异常，查询未完成，原声音缓存仍保留。', 'invalid_voice_pagination');
          if (token) tokens.add(token);
        } while (token);
        const library = { voices, ts: Date.now(), httpStatus: 200, endpoint: '/v2/voices' };
        if (getPoolKeys().some(item => item.key === key)) setVoiceLibrary(key, library);
        return library;
      } catch (error) {
        // A failed or incomplete refresh must not discard the previous account's voices.
        if (getPoolKeys().some(item => item.key === key)) {
          const details = queryErrorInfo(error, key, '/v2/voices');
          setVoiceLibrary(key, { voices: cached?.voices || [], ts: cached?.ts || 0, error: details.message, ...details });
        }
        throw error;
      }
    })();
    libraryRequests.set(key, request);
    try { return await request; } finally { libraryRequests.delete(key); }
  }

  async function loadVoices(key, savedId = null) {
    if (!key) return;
    if (savedId && !ui.voice.value) preferredVoice = savedId;
    renderVoiceLibraries();
    try { await getVoiceLibrary(key); renderVoiceLibraries(); renderVoicePoolSummary(); }
    catch (error) { setStatus('声音库查询失败：' + error.message, 'error'); renderVoiceLibraries(); }
  }

  async function scanVoiceLibraries(force = false) {
    if (libraryScan || state.batchRunning || state.keyMaintenance) return;
    const items = getPoolKeys();
    let cursor = 0;
    libraryProgress = { done: 0, total: items.length, failed: 0 };
    const scan = (async () => {
      await Promise.all(Array.from({ length: Math.min(4, items.length) }, async () => {
        while (cursor < items.length) {
          const item = items[cursor++];
          try { await getVoiceLibrary(item.key, force); } catch { libraryProgress.failed++; }
          libraryProgress.done++; schedulePoolRender();
        }
      }));
    })();
    libraryScan = scan;
    syncKeyMaintenanceControls();
    try { await scan; }
    finally {
      libraryScan = null;
      libraryProgress = null;
      state.voiceAccessCache.clear();
      const nonVoiceSkips = state.generationSkips.values().filter(r => r && r.scope !== 'voice');
      state.generationSkips = new ElevenApiPool.GenerationSkips(nonVoiceSkips);
      scheduleQuotaSave();
      syncKeyMaintenanceControls();
      renderVoiceLibraries();
      renderVoicePoolSummary();
    }
  }

  ui.scanVoiceLibrariesBtn.addEventListener('click', () => scanVoiceLibraries());
  ui.voiceSearch.addEventListener('input', renderVoiceLibraries);

  async function fetchModels(key, savedModelId = null, force = false) {
    const requestId = ++modelRequestId;
    modelLoading = true;
    ui.refreshModels.disabled = true;
    let hasLocalModels = Array.isArray(state.modelList) && state.modelList.length > 0;
    try {
      const cached = await new Promise(r => chrome.storage.local.get(['models_cache'], res => r(res.models_cache)));
      if (key !== state.currentKey || requestId !== modelRequestId) return;
      const now = Date.now();
      if (!force && cached && Array.isArray(cached.data) && (!cached.key || cached.key === key) && (now - cached.ts < 86400000)) {
        renderModels(cached.data, savedModelId);
        hasLocalModels = true;
      }
      await fetchModelsFromApi(key, savedModelId, requestId);
    } catch (e) {
      if (key === state.currentKey && requestId === modelRequestId) {
        const isAbort = e && (e.name === 'AbortError' || /signal is aborted|aborted without reason|timeout/i.test(e.message || ''));
        if (isAbort && !force && hasLocalModels) {
          setStatus('网络响应较慢，已加载本地内置/缓存模型列表（可直接正常生成）');
        } else {
          const friendly = isAbort ? '请求超时（网络或代理较慢），已保留本地内置模型列表' : (e && e.message || '网络异常');
          setStatus('模型列表加载提示：' + friendly, force ? 'error' : 'normal');
        }
      }
    } finally {
      if (requestId === modelRequestId) {
        modelLoading = false;
        ui.refreshModels.disabled = state.batchRunning;
      }
    }
  }

  async function fetchModelsFromApi(key, savedModelId, requestId) {
    const selectedAtStart = ui.model.value;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45000);
    try {
      const res = await fetch('https://api.elevenlabs.io/v1/models', { headers: { 'xi-api-key': key }, signal: controller.signal });
      if (key !== state.currentKey || requestId !== modelRequestId) return;
      if (!res.ok) {
        const msg = await readElevenError(res, '模型列表加载失败');
        if (key === state.currentKey && requestId === modelRequestId) setStatus(msg, 'error');
        return;
      }
      const data = await res.json();
      if (key !== state.currentKey || requestId !== modelRequestId) return;
      if (!Array.isArray(data)) throw new Error('模型列表响应格式错误');
      chrome.storage.local.set({ 'models_cache': { key, data, ts: Date.now() } });
      const preferred = ui.model.value !== selectedAtStart ? ui.model.value : savedModelId || ui.model.value;
      renderModels(data, preferred);
    } finally { clearTimeout(timer); }
  }

  function renderModels(models, savedModelId) {
    if (!ui.model) return;
    const preferred = savedModelId || ui.model.value || 'eleven_multilingual_v2';
    const byId = new Map(BUILTIN_MODELS.map(model => [model.model_id, { ...model }]));
    for (const model of Array.isArray(models) ? models : []) {
      if (!model || typeof model.model_id !== 'string' || !model.model_id) continue;
      if (model.can_do_text_to_speech === false) byId.delete(model.model_id);
      else byId.set(model.model_id, { ...byId.get(model.model_id), ...model });
    }
    state.modelList = Array.from(byId.values());
    models = [...state.modelList];
    ui.model.innerHTML = '';
    
    const groupMain = document.createElement('optgroup'); groupMain.label = "🔥 核心模型";
    const groupOther = document.createElement('optgroup'); groupOther.label = "🧊 其他模型";
    
    const mainIds = BUILTIN_MODELS.map(model => model.model_id);
    
    models.sort((a, b) => {
      let idxA = mainIds.indexOf(a.model_id);
      let idxB = mainIds.indexOf(b.model_id);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return String(a.name || a.model_id).localeCompare(String(b.name || b.model_id));
    });

    models.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m.model_id;
      let name = m.name || m.model_id;
      if (m.model_id === 'eleven_v4') name = 'Eleven v4 (高质量)';
      if (m.model_id === 'eleven_v4_turbo') name = 'Eleven v4 Turbo (低延迟)';
      if (m.model_id === 'eleven_multilingual_v2') name = 'Multilingual v2 (推荐/情感)';
      if (m.model_id === 'eleven_turbo_v2_5') name = 'Turbo v2.5 (旧版)';
      if (m.model_id === 'eleven_v3') name = 'Eleven v3';
      opt.textContent = name;
      
      if (mainIds.includes(m.model_id)) groupMain.appendChild(opt);
      else groupOther.appendChild(opt);
    });

    ui.model.appendChild(groupMain);
    ui.model.appendChild(groupOther);
    ui.model.value = preferred;
    if (!ui.model.value) ui.model.value = 'eleven_multilingual_v2';
    if (!ui.model.value && ui.model.options.length) ui.model.selectedIndex = 0;
    updateModelUI();
  }

  async function fetchQuotaWithCache(key, cacheData) {
    const now = Date.now();
    // 缓存 5 分钟
    if (cacheData && cacheData.key === key && (now - cacheData.ts < 300000)) {
      state.currentQuota = cacheData.amount;
      updateStatsUI(state.currentQuota);
      fetchQuota(key, true);
    } else {
      renderPoolControls();
      fetchQuota(key);
    }
  }

  async function fetchQuota(key, isSilent = false) {
    try {
      const info = await getQuotaInfo(key);
      if (key !== state.currentKey) return;
      if (!Number.isFinite(info.left)) throw new Error(info.message || '额度未知');
      state.currentQuota = info.left;
      updateStatsUI(state.currentQuota);
      chrome.storage.local.set({ 'quota_cache': { key: key, amount: state.currentQuota, ts: Date.now() } });
    } catch (e) {
      renderPoolControls();
      if (!isSilent) setStatus(e.message || '额度查询失败', 'error');
    }
  }

  function updateStatsUI(quota) {
    renderPoolControls();
    updateStats();
  }

  // ==========================================
  // 8. Key 管理与账号切换
  // ==========================================
  function readLocal(keys) {
    return new Promise((resolve, reject) => chrome.storage.local.get(keys, data => {
      const error = chrome.runtime.lastError;
      if (error) reject(new Error(error.message)); else resolve(data);
    }));
  }

  function writeLocal(values) {
    return new Promise((resolve, reject) => chrome.storage.local.set(values, () => {
      const error = chrome.runtime.lastError;
      if (error) reject(new Error(error.message)); else resolve();
    }));
  }

  function syncKeyMaintenanceControls() {
    const busy = state.batchRunning || state.keyMaintenance;
    for (const control of [ui.importKeysBtn, ui.keyFileInput, ui.importBtn, ui.fileInput, ui.addKeyBtn,
      ui.newAlias, ui.newKey, ui.quickKeyInput, ui.quickKeyBtn]) control.disabled = busy;
    ui.cleanupKeysBtn.disabled = busy || !getPoolKeys().length;
    if (ui.renameKeysSequentialBtn) ui.renameKeysSequentialBtn.disabled = busy || !state.keys.length;
    if (ui.filterProblemKeysBtn) ui.filterProblemKeysBtn.disabled = busy || !state.keys.length;
    ui.cleanupUserRead.disabled = busy;
    ui.voicePriorityPolicy.disabled = busy;
    for (const button of ui.keyList.querySelectorAll('.query-retry-btn, .skip-toggle-btn')) button.disabled = busy;
    renderGenerationSkips();
    ui.undoKeyCleanupBtn.disabled = busy || !state.cleanupBackup || Boolean(state.cleanupBackup.restored_at);
    ui.refreshKeysBtn.disabled = busy;
    ui.scanVoicePoolBtn.disabled = busy || voiceScans.size > 0 || !getPoolKeys().length;
    ui.scanVoiceLibrariesBtn.disabled = busy || Boolean(libraryScan) || !getPoolKeys().length;
    ui.refresh.disabled = busy || (state.ttsEngine === 'elevenlabs' && (Boolean(libraryScan) || !getPoolKeys().length));
    updateApiKeyTabCounts();
    ui.keyList.setAttribute('aria-busy', String(state.keyMaintenance));
  }

  function setKeyMaintenance(value) {
    state.keyMaintenance = value;
    syncKeyMaintenanceControls();
    updateStats();
  }

  function applyAccountList(keys, current) {
    const changed = current !== state.currentKey;
    state.keys = keys;
    state.currentKey = current;
    pruneVoiceLibraries();
    state.keyPage = 0;
    if (changed) {
      state.currentQuota = 0;
      if (current) { loadVoices(current); fetchModels(current); fetchQuota(current); }
      else {
        preferredVoice = '';
        ui.voice.value = '';
        renderVoiceLibraries();
      }
    }
    updateAccountStatus();
    renderKeyList();
    updateStats();
    if (!ui.accountDropdown.classList.contains('hidden')) renderQuickDropdown();
  }

  ui.cleanupUserRead.addEventListener('change', () => { ui.keyCleanupStatus.textContent = ''; });

  function applyVoiceQueryDetails(row, key, mappedId) {
    const quota = state.quotaListCache[key];
    const invalidKey = ElevenVoiceIndex.freshQuota(quota) && quota.invalid === true;
    const current = mappedId && getVoiceCache(key, mappedId);
    const previous = mappedId && state.voiceAccessCache.get(voiceCacheKey(key, mappedId));
    const voiceText = invalidKey ? '此 API 已被官方明确判定无效，当前无法查询或生成声音；请按额度查询中的原因更换完整 API Key。' :
      mappedId ? ElevenApiKeys.queryDiagnostic(current || previous, 'voice', key) : '当前声音在此账号尚未映射，不代表 Key 无效。';
    row.querySelector('.voice-diagnostic').textContent = !invalidKey && !current && previous ? '声音查询记录已过期，需要重新核验。\n' + voiceText : voiceText;
    const tag = row.querySelector('.voice-access-tag');
    tag.textContent = invalidKey ? '密钥无效' : current ? { available: '有此声音', unavailable: '无此声音', unknown: '声音未知' }[current.access] : mappedId ? '已映射' : '未映射';
    tag.title = 'Voice ID: ' + (mappedId || '无') + '\n' + voiceText;
    let libraryText = ElevenApiKeys.queryDiagnostic(state.voiceLibraries.get(key), 'library', key);
    const priority = getAllocationPriorities().get(key);
    if (!libraryText && priority?.rank === 1) libraryText = priority.known ?
      '声音库未确认：列表中没有本工具支持的系统或自定义声音，暂时无法判断分布。' :
      '声音库未确认：同账号的其他 Key 尚未完整汇总，无法确认是否仅含系统声音。';
    row.querySelector('.library-diagnostic').textContent = libraryText;
  }
  function refreshQueryDetails() {
    const routes = getVoiceRoutes();
    for (const row of ui.keyList.querySelectorAll('.key-item[data-key]')) {
      const key = row.dataset.key;
      applyVoiceQueryDetails(row, key, routes.get(key));
      row.querySelector('.allocation-diagnostic').textContent = allocationDiagnostic(getAllocationPriorities().get(key), state.quotaListCache[key]);
      const quota = state.quotaListCache[key];
      if (ElevenVoiceIndex.freshQuota(quota)) applyQuotaToTag(key, row.querySelector('.quota-tag'), false, row.querySelector('.reset-tag'), quota);
    }
  }
  async function retryAccountQuery(key, topic) {
    if (state.batchRunning || state.keyMaintenance) return;
    setKeyMaintenance(true);
    try {
      if (topic === 'quota') await getQuotaInfo(key, true);
      else {
        try { await getVoiceLibrary(key, true); } catch { /* Keep the query failure and previous catalog visible. */ }
        ensureVoiceFamilies();
        const voice = getVoiceRoutes().get(key);
        if (voice) await getVoiceAccess(key, voice, true);
      }
      await saveQuotaSnapshot();
      renderPoolControls();
      setStatus(topic === 'quota' ? ElevenApiKeys.queryDiagnostic(state.quotaListCache[key], 'quota', key).split('\n')[0] || '该账号额度查询成功' : '该账号声音查询完成，结果已更新');
    } catch (error) { setStatus('查询或缓存保存失败，账号与原声音数据已保留', 'error'); }
    finally { setKeyMaintenance(false); refreshQueryDetails(); }
  }

  function generationDiagnostic(record) {
    if (!record) return '';
    if (record.code === 'manual_skip') return `已手动跳过 · ${record.message || '暂不参与生成'}（点右侧「恢复」可重新启用）`;
    const labels = { key: '生成权限/密钥不可用', voice: '此声音不可生成', model: '此模型不可生成', route: '此声音/模型组合不可生成', format: '此输出格式套餐不支持（' + record.format + '）', quota: '生成额度受限', rate: '生成限流，暂避', uncertain: '生成结果待确认/连接异常，暂避 12 小时' };
    return [labels[record.scope], record.httpStatus ? 'HTTP ' + record.httpStatus : '', record.code, record.message].filter(Boolean).join(' · ');
  }

  function renderGenerationSkips() {
    const keys = new Set(getPoolKeys().map(item => item.key));
    const count = new Set(state.generationSkips.values().filter(record => keys.has(record.key)).map(record => record.key)).size;
    ui.generationSkipCount.textContent = `已标记 ${count} 个 API`;
    ui.resetGenerationSkipsBtn.disabled = state.batchRunning || state.keyMaintenance || count === 0;
    const routes = getVoiceRoutes();
    for (const row of ui.keyList.querySelectorAll('.key-item[data-key]')) {
      const record = state.generationSkips.limits(row.dataset.key, routes.get(row.dataset.key), ui.model.value, selectedOutputFormat()).record;
      row.querySelector('.generation-diagnostic').textContent = generationDiagnostic(record);
      const skipped = Boolean(record);
      row.classList.toggle('key-skipped', skipped);
      const skipBtn = row.querySelector('.skip-toggle-btn');
      if (skipBtn) {
        skipBtn.textContent = skipped ? '恢复' : '跳过';
        skipBtn.classList.toggle('is-skipped', skipped);
        skipBtn.title = skipped ? '解除跳过，恢复此账号参与生成' : '手动跳过此账号，暂不参与生成';
        skipBtn.setAttribute('aria-label', `${row.dataset.alias || ''} ${skipBtn.title}`.trim());
      }
    }
  }

  ui.resetGenerationSkipsBtn.addEventListener('click', async () => {
    if (state.batchRunning || state.keyMaintenance) return;
    if (!confirm('清除生成跳过标记？账号、额度、声音和文案都会保留。请先修好权限或声音/模型访问，下一次生成再尝试。待确认文案不会自动重发。')) return;
    setKeyMaintenance(true);
    clearTimeout(quotaSaveTimer);
    try {
      await quotaSavePromise.catch(() => {});
      clearTimeout(quotaSaveTimer);
      await writeLocal({ generation_skip_cache: [] });
      state.generationSkips = new ElevenApiPool.GenerationSkips();
      ui.generationSkipStatus.textContent = '已清除生成跳过标记';
      renderVoicePoolSummary();
    } catch {
      ui.generationSkipStatus.textContent = '保存失败，原跳过标记和账号完整保留';
    } finally {
      setKeyMaintenance(false);
      scheduleQuotaSave();
    }
  });

  ui.cleanupKeysBtn.addEventListener('click', async () => {
    if (state.batchRunning || state.keyMaintenance) return;
    const options = { removeMissingUserRead: ui.cleanupUserRead.checked };
    setKeyMaintenance(true);
    ui.keyCleanupStatus.textContent = '正在核验 API...';
    try {
      const before = await readLocal(['saved_key_list', 'xi_key']);
      const original = normalizeKeyItems(before.saved_key_list || [], false);
      const current = normalizeApiKey(before.xi_key) || state.currentKey;
      const items = original.length ? original : current ? [{ key: current, alias: '当前账号' }] : [];
      const unique = normalizeKeyItems(items);
      await Promise.all(unique.map(async item => { await getQuotaInfo(item.key); schedulePoolRender(); }));
      const first = ElevenApiKeys.planCleanup(items, state.quotaListCache, Date.now(), options);
      await Promise.all([...first.invalidKeys, ...first.permissionKeys].map(key => getQuotaInfo(key, true)));
      const plan = ElevenApiKeys.planCleanup(items, state.quotaListCache, Date.now(), options);
      if (!plan.removed) {
        ui.keyCleanupStatus.textContent = options.removeMissingUserRead ?
          '没有已确认无效、重复或明确缺少 user_read 的 API；其他未知账号保留。' :
          '没有已确认无效或重复的 API；未勾选权限清理，权限、访问限制和查询失败的账号均保留。';
        return;
      }
      const permissionCount = plan.permissionKeys.length ? `、${plan.permissionKeys.length} 个缺少 user_read 的 API` : '';
      if (!confirm(`清理 ${plan.invalidKeys.length} 个无效 API、${plan.duplicateKeys.length} 条重复记录${permissionCount}，保留 ${plan.kept.length} 个。\n仅从本地账号池移除，不会注销或撤销官方 Key。将保留撤销备份；开启权限后可重新导入。确认清理？`)) {
        ui.keyCleanupStatus.textContent = '已取消清理。'; return;
      }
      const latest = await readLocal(['saved_key_list', 'xi_key']);
      // Do not overwrite edits made from another extension window during the scan.
      if (JSON.stringify(latest.saved_key_list || []) !== JSON.stringify(before.saved_key_list || [])) throw new Error('账号列表已改变，请重新清理。');
      const selected = normalizeApiKey(latest.xi_key) || current;
      const next = plan.kept.some(item => item.key === selected) ? selected :
        (plan.kept.find(item => !state.quotaListCache[item.key]?.disabled) || plan.kept[0])?.key || '';
      const backup = { keys: items, currentKey: current, created_at: new Date().toISOString(), removed: plan.removed,
        missing_user_read: plan.permissionKeys.length };
      await writeLocal({ api_cleanup_backup: backup, saved_key_list: plan.kept, xi_key: next });
      state.cleanupBackup = backup;
      const kept = new Set(plan.kept.map(item => item.key));
      for (const key of [...plan.invalidKeys, ...plan.permissionKeys]) if (!kept.has(key)) delete state.quotaListCache[key];
      scheduleQuotaSave();
      applyAccountList(plan.kept, next);
      const permissionsRemoved = plan.permissionKeys.length ? `、缺少 user_read ${plan.permissionKeys.length} 个` : '';
      ui.keyCleanupStatus.textContent = `已清理无效 ${plan.invalidKeys.length} 个、重复 ${plan.duplicateKeys.length} 条${permissionsRemoved}，剩余 ${plan.kept.length} 个 API。`;
    } catch (error) { ui.keyCleanupStatus.textContent = '清理未完成：' + error.message; }
    finally { setKeyMaintenance(false); renderPoolControls(); }
  });

  ui.undoKeyCleanupBtn.addEventListener('click', async () => {
    if (state.batchRunning || state.keyMaintenance) return;
    setKeyMaintenance(true);
    try {
      const latest = await readLocal(['api_cleanup_backup', 'saved_key_list', 'xi_key']);
      const backup = latest.api_cleanup_backup;
      if (!backup || !Array.isArray(backup.keys) || backup.restored_at) return;
      if (!confirm('撤销上次清理，恢复移除的账号并保留之后新增的账号？')) return;
      const fresh = await readLocal(['saved_key_list', 'xi_key', 'api_cleanup_backup']);
      if (JSON.stringify(fresh.api_cleanup_backup) !== JSON.stringify(backup)) throw new Error('清理备份已改变，请重新撤销。');
      const keys = normalizeKeyItems([...(fresh.saved_key_list || []), ...backup.keys]);
      const current = normalizeApiKey(fresh.xi_key) || normalizeApiKey(backup.currentKey) || keys[0]?.key || '';
      const restored = { ...backup, restored_at: new Date().toISOString() };
      await writeLocal({ saved_key_list: keys, xi_key: current, api_cleanup_backup: restored });
      state.cleanupBackup = restored;
      applyAccountList(keys, current);
      schedulePoolScan();
      ui.keyCleanupStatus.textContent = `已撤销清理，现有 ${keys.length} 个 API。`;
    } catch (error) { ui.keyCleanupStatus.textContent = '撤销未完成：' + error.message; }
    finally { setKeyMaintenance(false); }
  });

  function handleQuickKey() {
    if (state.keyMaintenance || state.batchRunning) return;
    const key = normalizeApiKey(ui.quickKeyInput.value);
    if (!key) return showError('未识别到 API Key。可以直接粘贴完整 Key，也可以粘贴 xi-api-key: xxx 或 ELEVENLABS_API_KEY=xxx。');
    if (state.keys.some(k => k.key === key)) {
      setStatus('Key 已存在');
      switchKey(key);
      ui.quickKeyInput.value = '';
      return;
    }
    const alias = '账号 ' + (state.keys.length + 1);
    state.keys.push({ alias, key });
    saveKeyList();
    switchKey(key);
    ui.quickKeyInput.value = '';
    setStatus('已添加: ' + alias);
  }

  if (ui.quickKeyBtn) ui.quickKeyBtn.addEventListener('click', handleQuickKey);
  if (ui.quickKeyInput) ui.quickKeyInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleQuickKey(); });
  ui.keySearch.addEventListener('input', () => { state.keyPage = 0; renderKeyList(); });
  ui.keyPrevPage.addEventListener('click', () => { state.keyPage--; renderKeyList(); });
  ui.keyNextPage.addEventListener('click', () => { state.keyPage++; renderKeyList(); });
  ui.refreshKeysBtn.addEventListener('click', async () => {
    ui.refreshKeysBtn.disabled = true;
    try { await scanPool(true); renderKeyList(); }
    finally { ui.refreshKeysBtn.disabled = state.batchRunning; }
  });
  if (ui.renameKeysSequentialBtn) {
    ui.renameKeysSequentialBtn.addEventListener('click', () => {
      if (state.batchRunning || state.keyMaintenance || !state.keys.length) return;
      if (!confirm(`确认按当前顺序将全部 ${state.keys.length} 个 API 账号依次重命名为「账号 1」到「账号 ${state.keys.length}」？\n仅修改本地备注名，不会改动 API Key 或额度。`)) return;
      state.keys = state.keys.map((item, idx) => ({ ...item, alias: `账号 ${idx + 1}` }));
      saveKeyList();
      updateAccountStatus();
      renderKeyList();
      renderPoolControls();
      if (ui.accountDropdown && !ui.accountDropdown.classList.contains('hidden')) renderQuickDropdown();
      if (ui.keyCleanupStatus) ui.keyCleanupStatus.textContent = `已按顺序重命名为 账号 1 ～ 账号 ${state.keys.length}。`;
      setStatus(`已按顺序重命名全部 ${state.keys.length} 个 API`);
    });
  }
  if (ui.filterProblemKeysBtn) {
    ui.filterProblemKeysBtn.addEventListener('click', () => {
      showProblemKeysOnly = !showProblemKeysOnly;
      ui.filterProblemKeysBtn.classList.toggle('active-filter', showProblemKeysOnly);
      ui.filterProblemKeysBtn.setAttribute('aria-pressed', String(showProblemKeysOnly));
      state.keyPage = 0;
      renderKeyList();
    });
  }

  function isProblemKey(item, routes = getVoiceRoutes()) {
    const key = item && item.key;
    if (!key) return false;
    const record = state.generationSkips.limits(key, routes.get(key), ui.model.value, selectedOutputFormat()).record;
    if (record) return true;
    const info = state.quotaListCache[key];
    return Boolean(info && (
      info.disabled || info.invalid ||
      ['network', 'invalid', 'restricted', 'permission', 'quota', 'rate'].includes(info.quotaState) ||
      (Number.isFinite(info.left) && info.left <= 0)
    ));
  }

  function getFilteredKeys(query = '', onlyProblems = false) {
    const rawSearch = String(query || '').trim().toLowerCase();
    const compactSearch = rawSearch.replace(/\s+/g, '');
    const routes = (onlyProblems || compactSearch) ? getVoiceRoutes() : null;
    const problemHintTerms = rawSearch ? /(异常|跳过|暂停|连接|超时|失败|待确认|用尽|无效|权限|限流)/i.test(rawSearch) : false;
    return state.keys.map((item, idx) => ({ item, idx })).filter(({ item, idx }) => {
      if (onlyProblems && !isProblemKey(item, routes)) return false;
      if (!compactSearch) return true;
      const alias = String(item.alias || '').toLowerCase();
      const compactAlias = alias.replace(/\s+/g, '');
      const tail = String(item.key || '').slice(-4).toLowerCase();
      if (alias.includes(rawSearch) || compactAlias.includes(compactSearch) || tail.includes(compactSearch) || `#${idx + 1}` === compactSearch) {
        return true;
      }
      if (!problemHintTerms && !isProblemKey(item, routes)) return false;
      const record = state.generationSkips.limits(item.key, routes.get(item.key), ui.model.value, selectedOutputFormat()).record;
      const diag = `${generationDiagnostic(record)} ${ElevenApiKeys.queryDiagnostic(state.quotaListCache[item.key], 'quota', item.key)}`.toLowerCase();
      return diag.includes(rawSearch) || diag.replace(/\s+/g, '').includes(compactSearch);
    });
  }

  function renderKeyList() {
    if (!ui.keyList) return;
    syncKeyMaintenanceControls();
    const matches = getFilteredKeys(ui.keySearch.value, showProblemKeysOnly);
    const pages = Math.max(1, Math.ceil(matches.length / KEY_PAGE_SIZE));
    state.keyPage = Math.max(0, Math.min(pages - 1, state.keyPage));
    ui.keyPageInfo.textContent = `${state.keyPage + 1} / ${pages}`;
    ui.keyListCount.textContent = showProblemKeysOnly ? `${matches.length.toLocaleString()} 个异常 API` : `${matches.length.toLocaleString()} 个 API`;
    ui.keyPrevPage.disabled = state.keyPage === 0;
    ui.keyNextPage.disabled = state.keyPage >= pages - 1;
    ui.keyList.innerHTML = '';
    if (state.keys.length === 0) {
      ui.keyList.innerHTML = '<div class="empty-tip">暂无 Key</div>';
      return;
    }

    const visibleItems = matches.slice(state.keyPage * KEY_PAGE_SIZE, (state.keyPage + 1) * KEY_PAGE_SIZE);
    const selectedRoutes = getVoiceRoutes();
    const priorities = getAllocationPriorities();
    if (visibleItems.length === 0) {
      ui.keyList.innerHTML = showProblemKeysOnly ? '<div class="empty-tip">暂无异常或已跳过的 API</div>' : '<div class="empty-tip">没有匹配的 API</div>';
      return;
    }

    visibleItems.forEach(({ item, idx }) => {
      const div = document.createElement('div');
      const isActive = item.key === state.currentKey;
      const mappedId = selectedRoutes.get(item.key);
      const skipRecord = state.generationSkips.limits(item.key, mappedId, ui.model.value, selectedOutputFormat()).record;
      div.className = 'key-item ' + (isActive ? 'active ' : '') + (skipRecord ? 'key-skipped' : '');
      div.dataset.key = item.key;
      div.dataset.alias = item.alias;
      div.innerHTML =
        '<div class="key-main-info">' +
          '<div class="key-header">' +
            '<span class="key-alias" title="修改">' + escapeHtml(item.alias) + '</span>' +
            '<span class="key-edit">✎</span>' +
            (isActive ? '<span class="current-badge">查询账号</span>' : '') +
            '<span class="quota-tag loading" id="quota-tag-' + idx + '">...</span>' +
            '<span class="reset-tag" id="reset-tag-' + idx + '"></span>' +
            '<span class="voice-access-tag"></span>' +
          '</div>' +
          '<div class="key-code">•••• ' + escapeHtml(item.key.slice(-4)) + '</div>' +
          '<div class="quota-diagnostic"></div>' +
          '<div class="generation-diagnostic"></div>' +
          '<div class="allocation-diagnostic"></div>' +
          '<div class="voice-diagnostic"></div>' +
          '<div class="library-diagnostic"></div>' +
        '</div>' +
        '<div class="key-actions">' +
          '<div class="key-del" title="删除">🗑️</div>' +
        '</div>';

      const aliasSpan = div.querySelector('.key-alias');
      const editBtn = div.querySelector('.key-edit');
      const voice = selectedVoiceId();
      div.querySelector('.generation-diagnostic').textContent = generationDiagnostic(skipRecord);
      div.querySelector('.allocation-diagnostic').textContent = allocationDiagnostic(priorities.get(item.key), state.quotaListCache[item.key]);
      const voiceInfo = mappedId && getVoiceCache(item.key, mappedId);
      const voiceTag = div.querySelector('.voice-access-tag');
      voiceTag.textContent = voiceInfo ? { available: '有此声音', unavailable: '无此声音', unknown: '声音未知' }[voiceInfo.access] : mappedId ? '已映射' : '未映射';
      voiceTag.title = 'Voice ID: ' + (mappedId || '无') + (voiceInfo?.message ? '\n' + voiceInfo.message : '');
      applyVoiceQueryDetails(div, item.key, mappedId);
      for (const topic of ['quota', 'voice']) {
        const button = document.createElement('button');
        button.type = 'button'; button.className = 'icon-btn-small query-retry-btn'; button.dataset.topic = topic;
        button.innerHTML = topic === 'quota' ? '&#8635;' : '&#9835;';
        button.title = topic === 'quota' ? '重新查询此账号额度' : '重新查询此账号声音库与当前声音';
        button.setAttribute('aria-label', item.alias + ' ' + button.title);
        button.disabled = state.batchRunning || state.keyMaintenance;
        button.addEventListener('click', async event => { event.stopPropagation(); await retryAccountQuery(item.key, topic); });
        div.querySelector('.key-actions').appendChild(button);
      }
      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'skip-toggle-btn' + (skipRecord ? ' is-skipped' : '');
      skipBtn.textContent = skipRecord ? '恢复' : '跳过';
      skipBtn.title = skipRecord ? '解除跳过，恢复此账号参与生成' : '手动跳过此账号，暂不参与生成';
      skipBtn.setAttribute('aria-label', item.alias + ' ' + skipBtn.title);
      skipBtn.disabled = state.batchRunning || state.keyMaintenance;
      skipBtn.addEventListener('click', async event => {
        event.stopPropagation();
        if (state.batchRunning || state.keyMaintenance) return;
        const currentlySkipped = Boolean(state.generationSkips.limits(item.key, mappedId, ui.model.value, selectedOutputFormat()).record);
        if (currentlySkipped) {
          state.generationSkips.clearKey(item.key);
          ui.generationSkipStatus.textContent = `已恢复「${item.alias}」参与生成`;
        } else {
          state.generationSkips.markManual(item.key, '已在设置中手动跳过');
          ui.generationSkipStatus.textContent = `已跳过「${item.alias}」，继续生成时将不再使用该账号`;
        }
        await saveQuotaSnapshot().catch(() => {});
        renderVoicePoolSummary();
        renderKeyList();
      });
      div.querySelector('.key-actions').appendChild(skipBtn);
      const family = !ui.customVoiceId.value.trim() && state.voiceFamilies.get(voice);
      const choices = family && family.byKey.get(item.key);
      if (choices && choices.length) {
        const selector = document.createElement('select');
        selector.className = 'voice-route-select'; selector.title = '当前声音在此账号的 Voice ID';
        selector.setAttribute('aria-label', item.alias + ' 声音 ID');
        for (const choice of choices) {
          const option = document.createElement('option'); option.value = choice.voice_id; option.textContent = choice.voice_id; selector.appendChild(option);
        }
        selector.value = mappedId; selector.disabled = state.batchRunning || state.keyMaintenance;
        selector.addEventListener('change', async () => {
          if (state.batchRunning || state.keyMaintenance) return;
          const next = { ...state.voiceOverrides, [family.id]: { ...state.voiceOverrides[family.id], [item.key]: selector.value } };
          try { await writeLocal({ voice_route_overrides: next }); state.voiceOverrides = next; renderPoolControls(); renderKeyList(); }
          catch { selector.value = mappedId; showError('声音映射保存失败，原映射已保留。'); }
        });
        div.querySelector('.key-main-info').appendChild(selector);
      }

      div.addEventListener('click', (e) => {
        if (!e.target.closest('.key-del') && !e.target.closest('.key-edit') && !e.target.closest('input') && !e.target.closest('select')) {
          switchKey(item.key);
        }
      });

      const startEditing = (e) => {
        e.stopPropagation();
        if (state.keyMaintenance || state.batchRunning) return;
        const input = document.createElement('input');
        input.type = 'text'; input.value = item.alias; input.className = 'alias-input';
        aliasSpan.replaceWith(input);
        input.focus();

        const save = () => {
          const val = input.value.trim();
          if (val && val !== item.alias) {
            state.keys[idx].alias = val;
            saveKeyList();
            updateAccountStatus();
          }
          renderKeyList();
        };
        input.addEventListener('blur', save);
        input.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') save(); });
        input.addEventListener('click', (ev) => ev.stopPropagation());
      };

      editBtn.addEventListener('click', startEditing);

      div.querySelector('.key-del').addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.keyMaintenance || state.batchRunning) return;
        if (confirm('删除 ' + item.alias + '?')) {
          state.keys.splice(idx, 1);
          saveKeyList();
          if (item.key === state.currentKey) {
            state.currentKey = state.keys.length ? state.keys[0].key : '';
            chrome.storage.local.set({ xi_key: state.currentKey });
            if (state.currentKey) { loadVoices(state.currentKey); fetchModels(state.currentKey); }
            updateAccountStatus();
          }
          renderPoolControls(); updateStats();
          renderKeyList();
        }
      });

      ui.keyList.appendChild(div);
      const quotaTag = document.getElementById('quota-tag-' + idx);
      queueQuotaCheck(item.key, quotaTag, false, document.getElementById('reset-tag-' + idx));
    });
  }

  function switchKey(key) {
    if (state.batchRunning || state.keyMaintenance) return;
    const normalizedKey = normalizeApiKey(key);
    if (!normalizedKey) return showError('未识别到可用的 ElevenLabs API Key。');
    state.currentKey = normalizedKey;
    renderPoolControls();
    state.currentQuota = 0;
    chrome.storage.local.set({ 'xi_key': normalizedKey });
    updateAccountStatus();
    fetchModels(normalizedKey);
    loadVoices(normalizedKey);
    fetchQuota(normalizedKey);
    if (ui.settingsModal) ui.settingsModal.classList.add('hidden');
    setStatus('✅ 已切换');
  }

  function updateAccountStatus() {
    if (!state.currentKey) {
      ui.aliasDisplay.textContent = '查询账号：未配置';
      renderPoolControls();
      return;
    }
    const item = state.keys.find(k => k.key === state.currentKey);
    ui.aliasDisplay.textContent = `查询账号：${item ? item.alias : '当前账号'}`;
    ui.aliasDisplay.title = item ? item.alias : '当前账号';
    renderPoolControls();
  }

  // ==========================================
  // 9. 导入导出与其他功能
  // ==========================================
  // 导出 CSV
  if (ui.exportCsvBtn) {
    ui.exportCsvBtn.addEventListener('click', () => {
      const isGemini = state.activeKeyTab === 'gemini';
      const isFreeKey = state.activeKeyTab === 'freekey';
      const freeProv = state.activeFreeKeySubTab || state.freeKeyProvider || 'speechify';
      const source = isGemini ? state.geminiKeyItems : isFreeKey ? getFreeKeyItems(freeProv) : state.keys;
      if (source.length === 0) return alert('无数据');
      let c = "\uFEFF备注名,API_Key\n";
      source.forEach(k => {
        const a = '"' + String(k.alias).replace(/"/g, '""') + '"';
        const key = '"' + String(k.key).replace(/"/g, '""') + '"';
        c += a + ',' + key + '\n';
      });
      const b = new Blob([c], { type: 'text/csv;charset=utf-8;' });
      const filename = isGemini
        ? 'Gemini_Keys.csv'
        : isFreeKey
          ? `${getFreeProviderMeta(freeProv).shortLabel}_Keys.csv`
          : 'ElevenLabs_Keys.csv';
      chrome.downloads.download({ url: URL.createObjectURL(b), filename, saveAs: true });
    });
  }
  
  // 快速下拉菜单
  if (ui.accountCard) {
    ui.accountCard.addEventListener('click', (e) => {
      e.stopPropagation();
      ui.accountDropdown.classList.toggle('hidden');
      if (!ui.accountDropdown.classList.contains('hidden')) renderQuickDropdown();
    });
  }
  if (ui.accountDropdown) ui.accountDropdown.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', () => ui.accountDropdown.classList.add('hidden'));

  function renderQuickDropdown() {
    ui.accountDropdown.innerHTML = '';
    if (state.keys.length === 0) {
      ui.accountDropdown.innerHTML = '<div style="padding:10px;font-size:12px;color:#888;">暂无账号</div>';
      return;
    }

    const search = document.createElement('input');
    search.type = 'search'; search.className = 'quick-api-search'; search.placeholder = '搜索查询账号';
    search.setAttribute('aria-label', '搜索查询账号');
    ui.accountDropdown.appendChild(search);
    const results = document.createElement('div');
    ui.accountDropdown.appendChild(results);
    const render = () => {
      const matches = getFilteredKeys(search.value);
      results.innerHTML = '';
      matches.slice(0, KEY_PAGE_SIZE).forEach(({ item, idx }) => {
      const div = document.createElement('div');
      div.className = 'dropdown-item ' + (item.key === state.currentKey ? 'active' : '');
      div.innerHTML = '<span class="dd-name">' + escapeHtml(item.alias) + '</span><span class="dd-quota" id="dd-quota-' + idx + '">...</span>';
      div.addEventListener('click', () => {
        switchKey(item.key);
        ui.accountDropdown.classList.add('hidden');
      });
      results.appendChild(div);
      const quotaTag = document.getElementById('dd-quota-' + idx);
      queueQuotaCheck(item.key, quotaTag, true);
      });
      const count = document.createElement('div');
      count.className = 'dropdown-result-count';
      count.textContent = `${Math.min(KEY_PAGE_SIZE, matches.length)} / ${matches.length} 个 API`;
      results.appendChild(count);
    };
    search.addEventListener('input', render);
    render();
  }

  // 打开文件夹
  if (ui.openFolder) {
    ui.openFolder.addEventListener('click', () => {
      if (state.linkedDirHandle) {
        setStatus(`📁 当前已直接绑定本地文件夹「${state.linkedDirHandle.name}」，音频将直接写入该文件夹`);
      }
      const sub = state.folder.replace(/[\\:*?"<>|]/g, "_") || "ElevenLabs_Pro";
      chrome.downloads.search({ limit: 10, orderBy: ['-startTime'] }, (items) => {
        let f = false;
        for (let i of items) if (i.exists && i.filename.includes(sub)) { chrome.downloads.show(i.id); f = true; break; }
        if (!f && !state.linkedDirHandle) chrome.downloads.showDefaultFolder();
      });
    });
  }

  // 配置文件导出导入
  if (ui.exportBtn) ui.exportBtn.addEventListener('click', () => { chrome.storage.local.get(null, (i) => { const b = new Blob([JSON.stringify(i, null, 2)], { type: 'application/json' }); chrome.downloads.download({ url: URL.createObjectURL(b), filename: `Config.json`, saveAs: true }); }); });
  if (ui.importBtn) ui.importBtn.addEventListener('click', () => { if (!state.keyMaintenance && !state.batchRunning) ui.fileInput.click(); });
  if (ui.fileInput) ui.fileInput.addEventListener('change', (e) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = (ev) => { if (state.keyMaintenance || state.batchRunning) return showError('请等待账号操作结束后再恢复。'); try { chrome.storage.local.clear(() => chrome.storage.local.set(JSON.parse(ev.target.result), () => { alert('恢复成功'); init(); renderKeyList(); })); } catch (err) { alert('错误'); } }; r.readAsText(f); e.target.value = ''; });

  // Key 添加
  if (ui.addKeyBtn) ui.addKeyBtn.addEventListener('click', () => {
    if (state.keyMaintenance || state.batchRunning) return;
    const alias = ui.newAlias.value.trim() || '账号 ' + (state.keys.length + 1);
    const key = normalizeApiKey(ui.newKey.value);
    if (!key) return showError('未识别到 API Key。可以直接粘贴完整 Key，也可以粘贴 xi-api-key: xxx 或 ELEVENLABS_API_KEY=xxx。');
    if (state.keys.some(k => k.key === key)) {
      setStatus('Key 已存在');
      switchKey(key);
      return;
    }
    const shouldSwitch = state.keys.length === 0;
    state.keys.push({ alias, key });
    saveKeyList();
    if (shouldSwitch) switchKey(key);
    ui.newAlias.value = '';
    ui.newKey.value = '';
    renderKeyList();
    setStatus(`已添加: ${alias}`);
  });
  
  // 批量导入 Key
  if (ui.importKeysBtn) ui.importKeysBtn.addEventListener('click', () => {
    if (state.activeKeyTab === 'gemini' && ui.geminiKeyFileInput) ui.geminiKeyFileInput.click();
    else if (state.activeKeyTab === 'freekey' && ui.freeKeyFileInput) ui.freeKeyFileInput.click();
    else ui.keyFileInput.click();
  });
  if (ui.keyFileInput) ui.keyFileInput.addEventListener('change', async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const t = await f.text();
      if (state.keyMaintenance || state.batchRunning) return showError('请等待账号操作结束后再导入。');
      const lines = t.split(/\r\n|\n/).filter(line => line.trim());
      let importedItems;
      if (f.name.toLowerCase().endsWith('.json')) {
        const data = JSON.parse(t.replace(/^\uFEFF/, ''));
        const items = Array.isArray(data) ? data : data.saved_key_list || data.keys || [data];
        importedItems = normalizeKeyItems(items.map(item => typeof item === 'string' ? item : {
          key: item.key || item.apiKey || item.api_key || item['xi-api-key'], alias: item.alias || item.name
        }));
      } else importedItems = lines.map((line, index) => parseImportedKeyLine(line.trim(), '账号 ' + (state.keys.length + index + 1)));
      let added = 0;
      let updated = 0;
      let skipped = 0;
      importedItems.forEach((item) => {
        if (!item) {
          skipped++;
          return;
        }
        const existing = state.keys.find(x => x.key === item.key);
        if (existing) {
          existing.alias = item.alias || existing.alias;
          updated++;
          return;
        }
        state.keys.push(item);
        added++;
      });
      if (added > 0 || updated > 0) {
        saveKeyList();
        renderKeyList();
        if (!state.currentKey) switchKey(state.keys[0].key);
        alert('导入 ' + added + ' 个，更新 ' + updated + ' 个' + (skipped ? '，跳过 ' + skipped + ' 行' : ''));
      } else {
        alert('无新 Key。支持纯 Key、xi-api-key: xxx、ELEVENLABS_API_KEY=xxx、CSV。');
      }
    } catch (err) { alert('导入失败'); } e.target.value = '';
  });

  // UI 参数变动监听
  if (ui.model) ui.model.addEventListener('change', () => { chrome.storage.local.set({ 'xi_model': ui.model.value }); updateModelUI(); renderVoicePoolSummary(); renderGenerationSkips(); updateStats(); });
  ui.refreshModels.addEventListener('click', () => {
    if (!state.currentKey) return showError('请先配置 API Key。');
    fetchModels(state.currentKey, null, true);
  });
  function updateModelUI() {
    const controls = modelControls(ui.model.value);
    ui.v3Area.style.display = controls.v3 ? 'block' : 'none';
    ui.stabilityArea.style.display = controls.v3 ? 'none' : 'block';
    ui.similarityArea.style.display = controls.similarity ? 'block' : 'none';
    ui.speedArea.style.display = controls.speed ? 'block' : 'none';
    ui.v2Area.style.display = controls.style || controls.boost ? 'block' : 'none';
    ui.styleArea.style.display = controls.style ? 'block' : 'none';
    ui.boostArea.style.display = controls.boost ? 'flex' : 'none';
    updateStats();
  }

  function modelControls(modelId) {
    const model = state.modelList.find(item => item.model_id === modelId) || {};
    if (modelId === 'eleven_v3') return { v3: true };
    if (['eleven_v4', 'eleven_v4_turbo'].includes(modelId)) return { similarity: true };
    const v2 = ['eleven_multilingual_v2', 'eleven_flash_v2', 'eleven_flash_v2_5', 'eleven_turbo_v2', 'eleven_turbo_v2_5'].includes(modelId);
    const multilingualV2 = modelId === 'eleven_multilingual_v2';
    return { similarity: v2, speed: v2,
      style: typeof model.can_use_style === 'boolean' ? model.can_use_style : multilingualV2,
      boost: typeof model.can_use_speaker_boost === 'boolean' ? model.can_use_speaker_boost : multilingualV2 };
  }

  function normalizeV3Stability(value) {
    return value != null && value !== '' && [0, 0.5, 1].includes(Number(value)) ? Number(value) : 0.5;
  }

  function readVoiceSettings(modelId) {
    const controls = modelControls(modelId);
    const settings = { stability: controls.v3 ? normalizeV3Stability(ui.v3Stab.value) : Number(ui.stab.value) };
    if (controls.similarity) settings.similarity_boost = Number(ui.sim.value);
    if (controls.speed) settings.speed = Number(ui.speed.value);
    if (controls.style) settings.style = Number(ui.style.value);
    if (controls.boost) settings.use_speaker_boost = ui.boost.checked;
    return settings;
  }

  function currentSpeechSpeed() {
    return modelControls(ui.model.value).speed ? (Number(ui.speed.value) || 1) : 1;
  }
  
  if (ui.stab) ui.stab.addEventListener('input', (e) => updateVal('stab', e.target.value));
  if (ui.sim) ui.sim.addEventListener('input', (e) => updateVal('sim', e.target.value));
  if (ui.style) ui.style.addEventListener('input', (e) => updateVal('style', e.target.value));
  ui.speed.addEventListener('input', (e) => updateVal('speed', e.target.value));
  ui.v3Stab.addEventListener('change', () => { chrome.storage.local.set({ xi_v3_stability: normalizeV3Stability(ui.v3Stab.value) }); updateStats(); });
  if (ui.boost) ui.boost.addEventListener('change', (e) => { chrome.storage.local.set({ 'xi_boost': e.target.checked }); updateStats(); });
  if (ui.voice) ui.voice.addEventListener('change', (e) => {
    if (state.ttsEngine === 'gemini') {
      state.geminiVoice = e.target.value;
      chrome.storage.local.set({ gemini_voice: state.geminiVoice });
      updateStats();
      return;
    }
    if (state.ttsEngine === 'edge') {
      state.edgeVoice = e.target.value;
      chrome.storage.local.set({ edge_voice: state.edgeVoice });
      updateStats();
      return;
    }
    if (state.ttsEngine === 'freekey') {
      const p = state.freeKeyProvider || 'speechify';
      state.freeKeySelectedVoice[p] = e.target.value;
      chrome.storage.local.set({ freekey_voice_by_provider: state.freeKeySelectedVoice });
      updateStats();
      return;
    }
    preferredVoice = e.target.value;
    const family = state.voiceFamilies.get(e.target.value);
    chrome.storage.local.set({ xi_voice_family: family ? family.id : '', xi_voice: family ? [...family.voiceIds][0] : e.target.value });
    renderVoicePoolSummary();
    if (!ui.settingsModal.classList.contains('hidden')) renderKeyList();
    updateStats();
  });

  function updateVal(type, val) {
    const d = parseFloat(val).toFixed(2);
    if (type === 'stab') { ui.stab.value = val; ui.valStab.textContent = d; chrome.storage.local.set({ 'xi_stab': val }); }
    if (type === 'sim') { ui.sim.value = val; ui.valSim.textContent = d; chrome.storage.local.set({ 'xi_sim': val }); }
    if (type === 'style') { ui.style.value = val; ui.valStyle.textContent = d; chrome.storage.local.set({ 'xi_style': val }); }
    if (type === 'speed') {
      const number = Number(val);
      const speed = Number.isFinite(number) ? Math.max(0.7, Math.min(1.2, number)) : 1;
      ui.speed.value = speed; ui.valSpeed.textContent = speed.toFixed(2) + 'x'; chrome.storage.local.set({ xi_speed: speed });
    }
    updateStats();
  }

  if (ui.refresh) ui.refresh.addEventListener('click', () => {
    if (state.ttsEngine === 'edge') return loadEdgeVoices(true);
    if (state.ttsEngine === 'gemini') { renderExternalEngineVoices(); setStatus('✅ 已刷新 Gemini 音色目录'); return; }
    if (state.ttsEngine === 'freekey') { loadFreeProviderVoices(state.freeKeyProvider, true); return; }
    scanVoiceLibraries(true);
  });

  // ==========================================
  // 10. 卡片、智能时长与首句试听逻辑
  // ==========================================
  function buildPreviewSignature(firstSentence) {
    if (!firstSentence) return '';
    const voice = selectedVoiceId();
    if (state.ttsEngine === 'gemini') {
      return JSON.stringify({ engine: 'gemini', text: firstSentence, voice, model: state.geminiModel, style: state.geminiStyle, customPrompt: state.geminiCustomPrompt });
    }
    if (state.ttsEngine === 'edge') {
      return JSON.stringify({ engine: 'edge', text: firstSentence, voice, rate: state.edgeRate, pitch: state.edgePitch });
    }
    if (state.ttsEngine === 'freekey') {
      const p = state.freeKeyProvider || 'speechify';
      return JSON.stringify({ engine: 'freekey', provider: p, text: firstSentence, voice, model: state.freeKeyModels[p] || '', speed: p === 'deepgram' ? state.deepgramSpeed : 1 });
    }
    const model = ui.model.value;
    return JSON.stringify({
      engine: 'elevenlabs',
      text: firstSentence,
      voice,
      customVoice: ui.customVoiceId.value.trim(),
      overrides: state.voiceOverrides[voice] || null,
      model,
      apiFormat: selectedOutputFormat(),
      voiceSettings: readVoiceSettings(model),
      audioEffects: buildAudioEffectsPayload()
    });
  }

  function stopActivePreview() {
    if (!activePreview) return;
    const current = activePreview;
    activePreview = null;
    if (current.timer) clearTimeout(current.timer);
    if (current.audio) {
      current.audio.onended = null;
      current.audio.onerror = null;
      try { current.audio.pause(); } catch (e) {}
    }
    if (current.url) URL.revokeObjectURL(current.url);
    if (current.card && current.card.isConnected) {
      const btn = current.card.querySelector('.task-preview');
      if (btn) {
        btn.classList.remove('playing');
        btn.textContent = '🔊 试听首句';
      }
      updateCardMeta(current.card);
    }
  }

  async function playPreviewBlob(card, blob, firstSentence, accountAlias = '', fromCache = false) {
    stopActivePreview();
    const btn = card.querySelector('.task-preview');
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    const session = { card, audio, url, timer: null };
    activePreview = session;
    if (btn) {
      btn.disabled = false;
      btn.classList.add('playing');
      btn.textContent = '⏹️ 停止';
      btn.title = `正在试听第一句：${firstSentence}\n点击停止播放`;
    }
    const tag = fromCache ? '缓存免扣费' : accountAlias || '当前账号';
    setStatus(`🔊 正在试听首句 (${tag})：${firstSentence}`);

    const finish = () => {
      if (activePreview !== session) return;
      stopActivePreview();
      if (!state.batchRunning) setStatus('试听完毕');
    };
    const scheduleFallbackFinish = () => {
      if (activePreview !== session || session.timer) return;
      const fallbackMs = Math.min(2500, Math.max(600, ElevenApiPool.estimateDuration(firstSentence, { speed: currentSpeechSpeed() }).seconds * 350));
      session.timer = setTimeout(finish, fallbackMs);
    };
    audio.onended = finish;
    audio.onerror = scheduleFallbackFinish;
    try {
      await audio.play();
    } catch (err) {
      scheduleFallbackFinish();
    }
  }

  async function previewCardFirstSentence(card) {
    if (activePreview && activePreview.card === card) {
      stopActivePreview();
      setStatus('已停止试听');
      return;
    }
    if (state.batchRunning || state.keyMaintenance || previewRunning) return;
    stopActivePreview();
    const rawText = card.querySelector('textarea').value.trim();
    const firstSentence = ElevenApiPool.extractFirstSentence(rawText);
    if (!firstSentence) return showError('请先输入文案后再试听第一句。');

    if (state.ttsEngine === 'gemini' || state.ttsEngine === 'edge' || state.ttsEngine === 'freekey') {
      const TtsProviders = window.ElevenTtsProviders;
      if (!TtsProviders) return showError('扩展音频引擎模块未加载，请刷新插件重试。');
      if (state.ttsEngine === 'gemini') syncUnsavedGeminiKeysFromSidebar();
      if (state.ttsEngine === 'freekey') syncUnsavedFreeKeysFromSidebar();
      const voice = selectedVoiceId();
      if (!voice) return showError('请先选择一个声音。');
      const isKeylessGoogle = state.ttsEngine === 'gemini' && TtsProviders.isKeylessGoogleVoice(voice);
      if (state.ttsEngine === 'gemini' && !isKeylessGoogle && !state.geminiKeys.length) {
        if (ui.geminiKeyDrawer) ui.geminiKeyDrawer.classList.remove('hidden');
        return showError('当前选中的 Gemini 拟真音色需要免费 Gemini API Key；若不想填 Key，可改选「🌐 免Key直连」音色直接试听！');
      }
      const freeProv = state.ttsEngine === 'freekey' ? detectFreeProviderFromVoiceId(voice) : '';
      if (state.ttsEngine === 'freekey' && !getFreeKeys(freeProv).length) {
        if (ui.freeKeyDrawer) ui.freeKeyDrawer.classList.remove('hidden');
        const meta = getFreeProviderMeta(freeProv);
        return showError(`请先填入至少 1 个免费的 ${meta.name} API Key 后再试听。`);
      }
      const signature = buildPreviewSignature(firstSentence);
      if (card.previewCache && card.previewCache.key === signature && card.previewCache.blob) {
        await playPreviewBlob(card, card.previewCache.blob, firstSentence, card.previewCache.account, true);
        return;
      }
      const btn = card.querySelector('.task-preview');
      previewRunning = true;
      if (btn) { btn.disabled = true; btn.textContent = '⏳ 合成中'; }
      updateStats();
      try {
        const previewTag = state.ttsEngine === 'gemini'
          ? (isKeylessGoogle ? 'Google 免费免Key' : 'Gemini')
          : state.ttsEngine === 'freekey'
            ? getFreeProviderMeta(freeProv).name
            : '微软 Edge';
        setStatus(`🎧 正在合成首句试听 (${previewTag})：${firstSentence}`);
        const res = state.ttsEngine === 'gemini'
          ? await TtsProviders.synthesizeGemini({
            text: firstSentence,
            voiceId: voice,
            keys: state.geminiKeys,
            model: state.geminiModel,
            style: state.geminiStyle,
            customPrompt: state.geminiCustomPrompt
          })
          : state.ttsEngine === 'freekey'
            ? await synthesizeWithFreeKeyProvider({ text: firstSentence, voiceId: voice, provider: freeProv })
            : await TtsProviders.synthesizeEdge({
              text: firstSentence,
              voiceId: voice,
              rate: state.edgeRate,
              pitch: state.edgePitch
            });
        const label = state.ttsEngine === 'gemini'
          ? (isKeylessGoogle ? 'Google 免费语音' : 'Gemini TTS')
          : state.ttsEngine === 'freekey'
            ? getFreeProviderMeta(freeProv).name
            : '微软 Edge';
        card.previewCache = { key: signature, blob: res.blob, account: label };
        await playPreviewBlob(card, res.blob, firstSentence, label, false);
      } catch (err) {
        setStatus(`首句试听失败：${err.message || '未知错误'}`, 'error');
        showError(`首句试听失败：${err.message || '请检查配置与网络连接。'}`);
      } finally {
        previewRunning = false;
        if (btn && (!activePreview || activePreview.card !== card)) {
          btn.disabled = false;
          btn.textContent = '🔊 试听首句';
        }
        updateStats();
      }
      return;
    }

    if (!getPoolKeys().length) return showError('请在设置中导入 API Key。');
    const voice = selectedVoiceId();
    const routes = getVoiceRoutes(voice);
    if (!routes.size) return showError('请选择已汇总的声音，或输入有效 Voice ID。');

    if (textHasBracketAudioTag(firstSentence) && TAG_UNSUPPORTED_V2_MODELS.has(ui.model.value)) {
      ensureTagCompatibleModel(firstSentence);
    }
    const modelId = ui.model.value;
    const model = state.modelList.find(item => item.model_id === modelId);
    const limit = model && model.maximum_text_length_per_request;
    if (limit && Array.from(firstSentence).length > limit) {
      return showError(`首句超过模型单次 ${limit} 字符上限，请添加标点分句后再试听。`);
    }

    const signature = buildPreviewSignature(firstSentence);
    if (card.previewCache && card.previewCache.key === signature && card.previewCache.blob) {
      await playPreviewBlob(card, card.previewCache.blob, firstSentence, card.previewCache.account, true);
      return;
    }

    const btn = card.querySelector('.task-preview');
    previewRunning = true;
    if (btn) {
      btn.disabled = true;
      btn.textContent = '⏳ 合成中';
    }
    updateStats();
    const cfg = {
      voice,
      model: modelId,
      apiFormat: selectedOutputFormat(),
      voiceSettings: readVoiceSettings(modelId),
      audioEffects: buildAudioEffectsPayload()
    };
    let previewResult = null;
    let previewEntry = null;
    let failMessage = '';

    try {
      setStatus(`🎧 正在合成首句试听：${firstSentence}`);
      const priorities = getAllocationPriorities();
      const pool = new ElevenApiPool.Pool(getPoolKeys().filter(item => routes.has(item.key) && getVoiceCache(item.key, routes.get(item.key))?.access !== 'unavailable').map(item => {
        const info = state.quotaListCache[item.key] || {};
        const fresh = ElevenVoiceIndex.freshQuota(info);
        const knownZero = !fresh && !info.needsQuotaRefresh && Number.isFinite(info.left) && info.left <= 0 &&
          Number.isFinite(info.ts) && info.ts <= Date.now() && (!info.resetUnix || info.resetUnix * 1000 > Date.now());
        const quotaBlocked = fresh && info.quotaState === 'quota';
        const limits = state.generationSkips.limits(item.key, routes.get(item.key), cfg.model, cfg.apiFormat);
        const priority = priorities.get(item.key);
        return {
          ...item,
          voiceId: routes.get(item.key),
          remaining: quotaBlocked ? 0 : (fresh || knownZero) ? info.left : null,
          accountId: info.accountId,
          disabled: Boolean(fresh && info.disabled) || limits.disabled || priority.blocked,
          ceiling: quotaBlocked || knownZero ? 0 : limits.ceiling,
          readyAt: limits.readyAt,
          healthRank: info.quotaState === 'ok' ? 0 : (info.quotaState === 'network' || info.quotaState === 'unknown') ? 2 : 1,
          priorityRank: priority.rank,
          priorityCoverage: priority.coverage,
          priorityReserved: priority.reserved,
          skipReason: priority.blocked ? '当前策略保留自定义声音额度，系统声音只使用系统专用账号。' : limits.disabled ? generationDiagnostic(limits.record) : ''
        };
      }));

      await ElevenApiPool.run([{ id: card.taskData.id + ':preview', text: firstSentence }], pool, {
        concurrency: 1,
        stopped: () => state.batchRunning,
        estimate: text => ElevenApiPool.estimateCost(text, model),
        generate: async (job, entry) => {
          await preflightAccountEntry(entry, job.text, model, pool);
          const result = await generate(job.text, { ...cfg, voice: entry.voiceId, key: entry.key });
          state.voiceAccessCache.set(voiceCacheKey(entry.key, entry.voiceId), { key: entry.key, voice: entry.voiceId, access: 'available', ts: Date.now() });
          return result;
        },
        download: async (job, result, entry) => {
          previewResult = result;
          previewEntry = entry;
        },
        onStatus: (job, status, entry, message) => {
          if (['failed', 'uncertain'].includes(status)) failMessage = message;
        },
        onSkip: (entry, error, kind, cost) => {
          const affected = ['rate', 'uncertain'].includes(kind) && entry.accountId ?
            getPoolKeys().filter(item => item.key === entry.key || state.quotaListCache[item.key]?.accountId === entry.accountId) : [entry];
          for (const item of affected) state.generationSkips.mark(error, { key: item.key, voice: routes.get(item.key), model: cfg.model, format: cfg.apiFormat, cost });
          scheduleQuotaSave();
          renderGenerationSkips();
        },
        onQuota: (poolInstance, changedEntry) => {
          for (const entry of poolInstance.entries) {
            if (entry.account !== changedEntry.account) continue;
            const info = state.quotaListCache[entry.key];
            if (info && Number.isFinite(entry.account.remaining)) { info.left = entry.account.remaining; info.ts = Date.now(); }
            if (entry.key === state.currentKey && Number.isFinite(entry.account.remaining)) { state.currentQuota = entry.account.remaining; updateStatsUI(state.currentQuota); }
          }
          scheduleQuotaSave();
          renderPoolControls();
        }
      });
    } catch (error) {
      failMessage = error.message || '试听请求失败';
    } finally {
      previewRunning = false;
      if (btn && (!activePreview || activePreview.card !== card)) {
        btn.classList.remove('playing');
        btn.textContent = '🔊 试听首句';
      }
      await saveQuotaSnapshot().catch(() => {});
      renderPoolControls();
      updateStats();
    }

    if (previewResult && previewResult.blob && card.isConnected) {
      card.previewCache = { key: signature, blob: previewResult.blob, account: previewEntry ? previewEntry.alias : '', text: firstSentence };
      updateCardMeta(card);
      await playPreviewBlob(card, previewResult.blob, firstSentence, previewEntry ? previewEntry.alias : '', false);
    } else if (failMessage) {
      setStatus(`试听失败：${failMessage.split('\n')[0]}`, 'error');
      card.querySelector('.task-message').textContent = `试听失败：${failMessage}`;
    }
  }

  const SPLIT_REASON_LABELS = {
    paragraph: '段落换行处',
    transition: '转折句末处',
    sentence: '完整句末处',
    semicolon: '分号/停顿处',
    clause: '分句逗号处',
    space: '词语空格处',
    midpoint: '时长中点处'
  };

  function splitCardIntoTwo(card, persist = true) {
    if (!card || !card.isConnected || state.batchRunning) return false;
    const ta = card.querySelector('textarea');
    const raw = ta ? ta.value : '';
    const speed = currentSpeechSpeed();
    const res = ElevenApiPool.splitOverThreeMinutes(raw, { speed });
    if (!res.split || res.parts.length < 2) return false;
    if (activePreview && activePreview.card === card) stopActivePreview();
    const prevNote = card.dataset.splitNote && /^原#\d+$/.test(card.dataset.splitNote) ? card.dataset.splitNote + '-' : '';
    ta.value = res.parts[0];
    card.dataset.splitNote = `✂️ 超3分拆分(${prevNote}1/2)`;
    card.taskData.account = '';
    card.taskData.index = 0;
    card.taskData.downloadId = null;
    card.audioResult = null;
    ElevenAudioStore.remove(card.taskData.id).catch(() => {});
    setTaskStatus(card, 'pending', null, '', false);
    updateCardMeta(card, speed);

    const secondCard = addCard(res.parts[1], false);
    if (secondCard) secondCard.dataset.splitNote = `✂️ 超3分拆分(${prevNote}2/2)`;
    ui.container.insertBefore(secondCard, card.nextSibling);
    if (persist) {
      refreshIndexes();
      saveCards();
      updateStats();
      const d1 = res.partDurations[0] ? res.partDurations[0].formatted : '';
      const d2 = res.partDurations[1] ? res.partDurations[1].formatted : '';
      const reasonLabel = SPLIT_REASON_LABELS[res.reason] || '合适语义边界';
      setStatus(`✂️ 已在「${reasonLabel}」智能分为 2 段（${d1} + ${d2}）`);
    }
    return true;
  }

  function splitAllOverThreeMinutesCards() {
    if (!ui.container || state.batchRunning) return 0;
    const cards = Array.from(ui.container.querySelectorAll('.card'));
    let splitCount = 0;
    for (const card of cards) {
      if (!['pending', 'failed'].includes(card.dataset.status)) continue;
      if (splitCardIntoTwo(card, false)) splitCount++;
    }
    if (splitCount > 0) {
      refreshIndexes();
      saveCards();
      updateStats();
    }
    return splitCount;
  }

  function updateCardMeta(card, speed = currentSpeechSpeed()) {
    const ta = card.querySelector('textarea');
    const raw = ta ? ta.value : '';
    const cc = card.querySelector('.char-c');
    if (cc) cc.textContent = `${raw.length} 字`;
    const est = ElevenApiPool.estimateDuration(raw, { speed });
    const firstSentence = ElevenApiPool.extractFirstSentence(raw);
    const splitInfo = est.seconds > 180 ? ElevenApiPool.splitOverThreeMinutes(raw, { speed }) : null;
    const canSplit = Boolean(splitInfo && splitInfo.split);
    const durEl = card.querySelector('.dur-c');
    if (durEl) {
      durEl.classList.toggle('over-limit', est.seconds > 180);
      durEl.textContent = est.seconds > 180 ? `${est.formatted} · 超3分` : est.formatted;
      const splitHint = canSplit && splitInfo.partDurations
        ? `\n⚠️ 超过 3 分钟，建议在「${SPLIT_REASON_LABELS[splitInfo.reason] || '语义边界'}」拆分为 2 份（${splitInfo.partDurations[0].formatted} + ${splitInfo.partDurations[1].formatted}）`
        : '';
      durEl.title = est.seconds > 0
        ? `预计时长：${est.formatted}（朗读 ${est.speechSeconds}秒 + 标点/短句停顿 ${est.pauseSeconds}秒 · 共 ${est.clauses} 个分句${est.shortClauses ? '，含 ' + est.shortClauses + ' 个短句' : ''} · 语速 ${speed.toFixed(2)}x）${splitHint}${firstSentence ? '\n首句：' + firstSentence : ''}`
        : '输入文案后自动根据标点与短句智能估算时长';
    }
    const splitBtn = card.querySelector('.task-split');
    if (splitBtn) {
      const showSplit = canSplit && ['pending', 'failed'].includes(card.dataset.status);
      splitBtn.classList.toggle('hidden', !showSplit);
      splitBtn.disabled = state.batchRunning || state.keyMaintenance || previewRunning;
      if (showSplit && splitInfo.partDurations) {
        const reasonLabel = SPLIT_REASON_LABELS[splitInfo.reason] || '语义边界';
        splitBtn.title = `预计时长超过 3 分钟，点击在「${reasonLabel}」智能分为 2 段（${splitInfo.partDurations[0].formatted} + ${splitInfo.partDurations[1].formatted}）`;
      }
    }
    const autoTagBtn = card.querySelector('.task-autotag');
    if (autoTagBtn) {
      autoTagBtn.disabled = state.batchRunning || state.keyMaintenance || previewRunning || !raw.trim();
    }
    const previewBtn = card.querySelector('.task-preview');
    if (previewBtn && (!activePreview || activePreview.card !== card)) {
      const signature = buildPreviewSignature(firstSentence);
      const isCached = Boolean(firstSentence && card.previewCache && card.previewCache.key === signature);
      if (!previewRunning) {
        previewBtn.textContent = '🔊 试听首句';
        previewBtn.classList.remove('playing');
      }
      const isKeylessPreview = state.ttsEngine === 'gemini' && Boolean(window.ElevenTtsProviders?.isKeylessGoogleVoice?.(selectedVoiceId()));
      const hasPreviewCreds = state.ttsEngine === 'edge' || isKeylessPreview
        ? true
        : state.ttsEngine === 'gemini'
          ? state.geminiKeys.length > 0
          : state.ttsEngine === 'freekey'
            ? getFreeKeys(state.freeKeyProvider).length > 0
            : getPoolKeys().length > 0;
      previewBtn.disabled = state.batchRunning || state.keyMaintenance || previewRunning || !firstSentence || !hasPreviewCreds;
      previewBtn.title = firstSentence
        ? `试听第一句：${firstSentence}${isCached ? '\n（已缓存，点击直接免扣费播放）' : ''}`
        : '请先输入文案后再试听第一句';
    }
    return est;
  }

  function addCard(text = '', autoSave = true, savedJob = null) {
    if (!ui.container) return;
    const div = document.createElement('div');
    div.className = 'card';
    div.taskData = { id: savedJob && savedJob.id || crypto.randomUUID(), account: savedJob && savedJob.account || '',
      message: savedJob && savedJob.message || '', index: savedJob && savedJob.index || 0,
      downloadId: savedJob && savedJob.downloadId || null };
    const savedStatus = savedJob && savedJob.status || 'pending';
    div.dataset.status = ['running', 'waiting'].includes(savedStatus) ? 'uncertain' : savedStatus === 'downloading' ? 'download_failed' : savedStatus;
    div.innerHTML = `
      <textarea placeholder="输入文案..."></textarea>
      <div class="task-message"></div>
      <div class="card-footer">
        <div><span class="idx-tag">#${ui.container.children.length + 1}</span><span class="task-status"></span></div>
        <div class="right-tools">
          <span class="char-c">0 字</span>
          <span class="dur-c">0秒</span>
          <span class="divider-vertical">|</span>
          <button class="btn-outlined task-retry hidden">重试下载</button>
          <button type="button" class="tool-btn-icon task-split hidden" title="超过 3 分钟，点击可智能拆分为 2 段">✂️ 超3分·可拆分</button>
          <button type="button" class="tool-btn-icon task-autotag" title="为本段文案自动添加 [...] 情绪与语气标签">🎭 自动加标签</button>
          <button type="button" class="tool-btn-icon task-preview" title="试听本段第一句">🔊 试听首句</button>
          <button class="tool-btn-icon" title="复制并去网页版生成" style="width:auto;padding:0 5px;font-size:11px;height:24px;">🌐 网页生成</button>
          <span class="del-btn">删除</span>
        </div>
      </div>
    `;
    
    const ta = div.querySelector('textarea');
    ta.value = text;
    updateCardMeta(div);
    
    ta.addEventListener('input', () => {
      if (state.batchRunning) return;
      if (activePreview && activePreview.card === div) stopActivePreview();
      updateCardMeta(div);
      div.taskData.account = ''; div.taskData.index = 0; div.taskData.downloadId = null; div.audioResult = null;
      ElevenAudioStore.remove(div.taskData.id).catch(() => {});
      setTaskStatus(div, 'pending');
    });
    div.querySelector('.del-btn').addEventListener('click', () => {
      if (state.batchRunning) return;
      if (activePreview && activePreview.card === div) stopActivePreview();
      ElevenAudioStore.remove(div.taskData.id).catch(() => {});
      div.remove(); refreshIndexes(); saveCards(); updateStats();
    });
    div.querySelector('.task-split').addEventListener('click', () => {
      splitCardIntoTwo(div, true);
    });
    div.querySelector('.task-autotag').addEventListener('click', () => {
      autoTagSingleCard(div);
    });
    div.querySelector('.task-preview').addEventListener('click', () => {
      previewCardFirstSentence(div);
    });
    div.querySelector('.task-retry').addEventListener('click', async () => {
      if (state.batchRunning) return;
      if (div.dataset.status === 'download_failed') {
        const result = div.audioResult || await ElevenAudioStore.get(div.taskData.id).catch(() => null);
        if (result) {
          const retryButton = div.querySelector('.task-retry');
          retryButton.disabled = true;
          try { await downloadAudio(div, result); div.audioResult = null; setTaskStatus(div, 'done'); await ElevenAudioStore.remove(div.taskData.id).catch(() => {}); }
          catch (error) { setTaskStatus(div, 'download_failed', null, error.message); }
          finally { retryButton.disabled = false; }
          return;
        }
        if (!confirm('未找到缓存音频。重新生成可能再次消耗额度，是否继续？')) return;
      } else {
        const acctHint = div.taskData.account ? `上次在「${div.taskData.account}」生成结果待确认（该账号已自动跳过 12 小时）。\n` : '';
        if (!confirm(`${acctHint}重新生成会再次消耗额度。请先确认生成历史，是否继续？`)) return;
      }
      div.taskData.account = ''; div.taskData.downloadId = null;
      setTaskStatus(div, 'pending');
    });

    const webBtn = div.querySelector('button[title="复制并去网页版生成"]');
    webBtn.addEventListener('click', () => {
      const content = ta.value.trim();
      if (!content) return alert('请先输入文案');
      navigator.clipboard.writeText(content).then(() => { chrome.tabs.create({ url: 'https://elevenlabs.io/app/speech-synthesis' }); });
    });

    // 🌟🌟🌟 粘贴逻辑 (V6.5 最终版：修复粘连+保留格式) 🌟🌟🌟
    ta.addEventListener('paste', (e) => {
      if (state.batchRunning) { e.preventDefault(); return; }
      e.preventDefault();
      
      const clipboardData = e.clipboardData || window.clipboardData;
      const html = clipboardData.getData('text/html');
      const plain = clipboardData.getData('text/plain');
      let segs = [];

      // A. 优先处理 HTML 表格 (Excel/Google Sheets)
      if (html) {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const tds = doc.querySelectorAll('td');

        if (tds.length > 0) {
          tds.forEach(td => {
             // 1. 获取 HTML
             let rawHtml = td.innerHTML;
             
             // 2. 核心修复：强制将所有可能导致粘连的标签替换为空格
             // 替换 <br>, <p>, </div>, </tr> 为空格
             rawHtml = rawHtml.replace(/<br\s*\/?>/gi, ' ');
             rawHtml = rawHtml.replace(/<\/p>/gi, ' ');
             rawHtml = rawHtml.replace(/<\/div>/gi, ' ');
             rawHtml = rawHtml.replace(/<\/tr>/gi, ' ');
             
             // 3. 提取纯文本
             const tempDiv = document.createElement('div');
             tempDiv.innerHTML = rawHtml;
             let txt = tempDiv.textContent || tempDiv.innerText || "";
             
             // 4. 清理多余空格 (合并连续空格)
             txt = txt.replace(/\s+/g, ' ').trim();
             
             if (txt) segs.push(txt);
          });
        }
      }

      // B. 兜底处理 (纯文本)
      if (segs.length === 0 && plain) {
         segs = plain.split(/\r\n|\n/).filter(t => t.trim());
      }

      // C. 填入数据（不自动拆分，超过3分钟时通过顶部红色按钮提示可拆分）
      if (segs.length > 0) {
        const autoPrependEl = document.getElementById('autoPrependTagToggle');
        const prefixInputEl = document.getElementById('prefixTagInput');
        if (autoPrependEl && autoPrependEl.checked && prefixInputEl && prefixInputEl.value.trim()) {
          const activePrefix = normalizeBracketTag(prefixInputEl.value);
          if (activePrefix) segs = segs.map(s => prependTagToText(s, activePrefix));
        }
        const expanded = ElevenApiPool.expandOverThreeMinutes(segs, { speed: currentSpeechSpeed() });
        const overLimitCount = expanded.splitCount;
        // 第一格
        ta.value = segs[0];
        ta.dispatchEvent(new Event('input')); 

        // 剩余格
        if (segs.length > 1) {
          let curr = div;
          for (let i = 1; i < segs.length; i++) {
             const n = addCard(segs[i], false);
             ui.container.insertBefore(n, curr.nextSibling);
             curr = n;
          }
        }
        
        refreshIndexes();
        saveCards();
        updateStats();
        if (overLimitCount > 0) {
          setStatus(`⚠️ 检测到 ${overLimitCount} 段超 3 分钟文案（未自动拆分，如需拆分请点击上方红色按钮）`);
        }
      }
    });

    if (!div.parentNode) ui.container.appendChild(div);
    const statusLabels = { pending: '待生成', failed: '失败', done: '已完成', uncertain: '待确认', download_failed: '下载失败' };
    div.querySelector('.task-status').textContent = `${statusLabels[div.dataset.status] || '待生成'}${div.taskData.account ? ` · ${div.taskData.account}` : ''}`;
    div.querySelector('.task-message').textContent = div.dataset.status === 'uncertain' ? '上次任务中断，请先检查生成历史后再重试。' : div.taskData.message;
    const retry = div.querySelector('.task-retry');
    retry.classList.toggle('hidden', !['done', 'uncertain', 'download_failed'].includes(div.dataset.status));
    retry.textContent = div.dataset.status === 'download_failed' ? '重试下载' : '重新生成';
    if (div.dataset.status === 'download_failed' && div.taskData.downloadId) {
      chrome.downloads.search({ id: div.taskData.downloadId }, items => {
        if (!chrome.runtime.lastError && items && items[0] && items[0].state === 'complete') {
          setTaskStatus(div, 'done'); ElevenAudioStore.remove(div.taskData.id).catch(() => {});
        }
      });
    }
    if (autoSave) saveCards();
    return div;
  }

  function refreshIndexes() { if (!ui.container) return; Array.from(ui.container.children).forEach((c, i) => c.querySelector('.idx-tag').textContent = `#${i + 1}`); }
  function saveCards() {
    if (!ui.container) return;
    const jobs = Array.from(ui.container.querySelectorAll('.card')).map(card => ({ ...card.taskData, text: card.querySelector('textarea').value, status: card.dataset.status }));
    chrome.storage.local.set({ saved_cards: jobs.map(job => job.text), saved_jobs: jobs });
  }
  function updateStats() {
    if (!ui.container) return;
    const cards = Array.from(ui.container.querySelectorAll('.card'));
    const speed = currentSpeechSpeed();
    let total = 0;
    let totalSeconds = 0;
    let totalClauses = 0;
    let totalShortClauses = 0;
    let overLimitCount = 0;
    cards.forEach(card => {
      const text = card.querySelector('textarea').value;
      total += text.length;
      const est = updateCardMeta(card, speed);
      totalSeconds += est.seconds;
      totalClauses += est.clauses;
      totalShortClauses += est.shortClauses;
      const splitBtn = card.querySelector('.task-split');
      if (splitBtn && !splitBtn.classList.contains('hidden')) overLimitCount++;
    });
    if (ui.splitLongBtn) {
      ui.splitLongBtn.classList.toggle('hidden', overLimitCount === 0);
      ui.splitLongBtn.disabled = state.batchRunning || state.keyMaintenance || previewRunning || overLimitCount === 0;
      ui.splitLongBtn.textContent = overLimitCount > 0 ? `🔴 超3分钟·可拆分 (${overLimitCount}段)` : '🔴 超3分钟·可拆分';
    }
    ui.totalChars.textContent = `总字数: ${total}`;
    if (ui.totalDuration) {
      const formatted = ElevenApiPool.formatDuration(totalSeconds);
      ui.totalDuration.textContent = `预计时长: ${formatted}`;
      ui.totalDuration.title = totalSeconds > 0
        ? `共 ${totalClauses} 个分句（含 ${totalShortClauses} 个短句）· 按当前语速 ${speed.toFixed(2)}x 与标点停顿智能估算`
        : '输入文案后自动根据标点与短句智能估算总时长';
    }
    
    const readyCards = cards.filter(card => card.querySelector('textarea').value.trim() && ['pending', 'failed'].includes(card.dataset.status));
    const ready = readyCards.length > 0;
    const summary = state.poolSummary;
    const multiTargets = state.multiVoiceEnabled ? getActiveMultiVoiceTargets() : [];
    const isKeylessGemini = state.ttsEngine === 'gemini' && (
      state.multiVoiceEnabled
        ? (multiTargets.length > 0 && multiTargets.every(t => Boolean(window.ElevenTtsProviders?.isKeylessGoogleVoice?.(t.id))))
        : Boolean(window.ElevenTtsProviders?.isKeylessGoogleVoice?.(selectedVoiceId()))
    );
    const freeProvMeta = state.ttsEngine === 'freekey' ? getFreeProviderMeta(state.freeKeyProvider) : null;
    const freeProvKeysCount = state.ttsEngine === 'freekey' ? getFreeKeys(state.freeKeyProvider).length : 0;
    if (state.ttsEngine === 'gemini') {
      ui.remainChars.textContent = isKeylessGemini
        ? (state.geminiKeys.length > 0 ? `🌐 Google 免Key直连 · ${state.geminiKeys.length} 个 Gemini Key` : '🌐 Google 免费语音 · 免 Key 直连')
        : `✨ Gemini Key 池: ${state.geminiKeys.length} 个`;
    } else if (state.ttsEngine === 'edge') {
      ui.remainChars.textContent = '🌐 微软 Edge · 免费免 Key';
    } else if (state.ttsEngine === 'freekey') {
      ui.remainChars.textContent = `🆓 ${freeProvMeta.name} Key 池: ${freeProvKeysCount} 个`;
    } else if (summary) {
      ui.remainChars.textContent = `综合额度: ${ui.quotaDisplay.textContent} credits`;
    }
    const hasEngineCredentials = state.ttsEngine === 'edge' || isKeylessGemini
      ? true
      : state.ttsEngine === 'gemini'
        ? state.geminiKeys.length > 0
        : state.ttsEngine === 'freekey'
          ? freeProvKeysCount > 0
          : getPoolKeys().length > 0;
    const singleBtnText = state.ttsEngine === 'gemini'
      ? (isKeylessGemini ? '🌐 Google 免费批量生成' : (state.geminiKeys.length > 0 ? '✨ Gemini 批量生成' : '请填免费 Gemini Key 或选🌐免Key音色'))
      : state.ttsEngine === 'edge'
        ? '🌐 微软语音批量生成'
        : state.ttsEngine === 'freekey'
          ? (freeProvKeysCount > 0 ? `🆓 ${freeProvMeta.shortLabel} 批量生成` : `请先填免费 ${freeProvMeta.shortLabel} Key`)
          : '开始自动生成';
    ui.genBtn.disabled = state.batchRunning || state.keyMaintenance || previewRunning || !ready || !hasEngineCredentials || (state.multiVoiceEnabled && !multiTargets.length);
    ui.genBtn.textContent = state.batchRunning
      ? '自动生成中...'
      : state.pauseRequested
        ? '继续未完成文案'
        : state.multiVoiceEnabled
          ? (multiTargets.length > 0 ? `开始多声音生成 (${multiTargets.length}声·共${readyCards.length * multiTargets.length}条)` : '请至少勾选 1 个声音')
          : singleBtnText;
    ui.genBtn.style.background = '';
  }

  // 辅助：列表额度检查
  function queueQuotaCheck(key, tagElement, simpleMode = false, resetElement = null, forceRefresh = false) {
    if (!tagElement) return;
    tagElement.dataset.key = key;
    if (resetElement) resetElement.dataset.key = key;
    const cached = state.quotaListCache[key];
    if (!forceRefresh && ElevenVoiceIndex.freshQuota(cached)) {
      applyQuotaToTag(key, tagElement, simpleMode, resetElement, cached);
      return;
    }
    tagElement.textContent = '排队';
    tagElement.title = '正在排队扫描额度';
    const diagnostic = tagElement.closest('.key-item')?.querySelector('.quota-diagnostic');
    if (diagnostic) diagnostic.textContent = '额度查询：正在排队扫描，尚未得到结果，不代表 Key 无效。';
    quotaScanQueue.push({ key, tagElement, simpleMode, resetElement, forceRefresh });
    runQuotaScanQueue();
  }

  function runQuotaScanQueue() {
    while (quotaScanRunning < QUOTA_SCAN_CONCURRENCY && quotaScanQueue.length > 0) {
      const task = quotaScanQueue.shift();
      if (!task.tagElement || !task.tagElement.isConnected || task.tagElement.dataset.key !== task.key) continue;
      quotaScanRunning++;
      checkQuotaForList(task.key, task.tagElement, task.simpleMode, task.resetElement, task.forceRefresh)
        .finally(() => {
          quotaScanRunning--;
          runQuotaScanQueue();
        });
    }
  }

  function applyQuotaToTag(key, tagElement, simpleMode, resetElement, data) {
    if (!tagElement || !tagElement.isConnected || tagElement.dataset.key !== key) return;
    const left = data.left;
    const labels = { invalid: '确认无效', permission: '额度权限不足', restricted: '访问受限', quota: '额度受限', rate: '查询限流', network: '查询失败', unknown: '查询未知' };
    const cause = [data.httpStatus ? 'HTTP ' + data.httpStatus : '', data.errorCode || ''].filter(Boolean).join(' · ');
    const diagnostic = tagElement.closest('.key-item')?.querySelector('.quota-diagnostic');
    const detail = ElevenApiKeys.queryDiagnostic(data, 'quota', key);
    if (diagnostic) {
      diagnostic.textContent = detail;
      diagnostic.title = data.endpoint || '';
    }
    if (!Number.isFinite(left)) {
      tagElement.textContent = labels[data.quotaState] || (data.invalid ? '确认无效' : data.disabled ? '访问受限' : '查询未知');
      tagElement.title = detail || [cause, data.message || '额度未知，将在生成时检查'].filter(Boolean).join('\n');
      if (!simpleMode) tagElement.className = 'quota-tag ' + (data.invalid ? 'error' : 'low');
      return;
    }
    tagElement.title = '';
    if (simpleMode) {
      tagElement.textContent = (left / 1000).toFixed(1) + 'k';
      tagElement.style.color = left < 1000 ? '#ef4444' : '#10b981';
    } else {
      tagElement.textContent = '剩 ' + left.toLocaleString();
      tagElement.className = 'quota-tag ' + (left < 1000 ? 'low' : 'good');
      if (resetElement && resetElement.dataset.key === key && data.resetUnix) {
        const d = Math.ceil(Math.abs(new Date(data.resetUnix * 1000) - new Date()) / 86400000);
        resetElement.textContent = d + '天后刷新';
      }
    }
  }

  async function checkQuotaForList(key, tagElement, simpleMode = false, resetElement = null, forceRefresh = false) {
    if (!tagElement) return;

    const applyQuota = (data) => {
      applyQuotaToTag(key, tagElement, simpleMode, resetElement, data);
    };

    const cached = state.quotaListCache[key];
    if (!forceRefresh && ElevenVoiceIndex.freshQuota(cached)) {
      applyQuota(cached);
      return;
    }

    try {
      const data = await getQuotaInfo(key, forceRefresh);
      applyQuota(data);
    } catch (e) {
      const msg = e.message || '';
      if (!tagElement || !tagElement.isConnected || tagElement.dataset.key !== key) return;
      tagElement.textContent = msg.includes('权限') ? '权限' : 'Err';
      tagElement.title = msg;
      if (!simpleMode) tagElement.className = 'quota-tag error';
    }
  }

  // ==========================================
  // 11. 其他工具工坊 (音效 / 音乐 / 变声 / 降噪 / 转文字)
  // ==========================================
  const toolHistory = [];
  let currentToolAudio = null;
  let toolTaskRunning = false;

  function setToolStatus(msg, type = 'normal') {
    if (!ui.otherToolsStatus) return;
    ui.otherToolsStatus.textContent = msg;
    ui.otherToolsStatus.className = 'other-tools-status';
    if (type === 'error') ui.otherToolsStatus.classList.add('error');
    else if (type === 'success') ui.otherToolsStatus.classList.add('success');
  }

  function getToolPriorities(voiceOverride = '') {
    ensureVoiceFamilies();
    const items = getPoolKeys().map(item => ({ ...item, accountId: state.quotaListCache[item.key]?.accountId }));
    let selected = { id: '__system__', category: 'premade' };
    if (voiceOverride) {
      selected = state.voiceFamilies.get(voiceOverride) ||
        [...state.voiceFamilies.values()].find(family => family.voiceIds.has(voiceOverride)) ||
        { id: voiceOverride, category: 'premade' };
    }
    return ElevenVoiceIndex.allocationPriorities(items, state.voiceLibraries, state.voiceFamilies, selected, state.voicePriority);
  }

  function formatToolPriorityTag(priority, quota) {
    if (quota?.invalid) return '密钥无效';
    if (Number.isFinite(quota?.left) && quota.left <= 0) return '额度用尽';
    if (!priority) return '';
    if (priority.systemOnly) return '系统声音专用·优先';
    if (priority.rank === 0) return '目标声音专用·优先';
    if (priority.rank === 2) return `共享${priority.coverage}号·备用`;
    return '声音库未汇总';
  }

  function sortToolCandidatesList(list, priorities) {
    return [...list].sort((a, b) => {
      const qa = state.quotaListCache[a.key];
      const qb = state.quotaListCache[b.key];
      const invA = qa?.invalid ? 1 : 0;
      const invB = qb?.invalid ? 1 : 0;
      if (invA !== invB) return invA - invB;

      const disA = qa?.disabled ? 1 : 0;
      const disB = qb?.disabled ? 1 : 0;
      if (disA !== disB) return disA - disB;

      const exhA = Number.isFinite(qa?.left) && qa.left <= 0 ? 1 : 0;
      const exhB = Number.isFinite(qb?.left) && qb.left <= 0 ? 1 : 0;
      if (exhA !== exhB) return exhA - exhB;

      const pa = priorities.get(a.key) || { rank: 1, coverage: 0, reserved: 0, blocked: false };
      const pb = priorities.get(b.key) || { rank: 1, coverage: 0, reserved: 0, blocked: false };
      const blkA = pa.blocked ? 1 : 0;
      const blkB = pb.blocked ? 1 : 0;
      if (blkA !== blkB) return blkA - blkB;

      const priorityDiff = (pa.rank - pb.rank) || (pb.coverage - pa.coverage) || (pa.reserved - pb.reserved);
      if (priorityDiff !== 0) return priorityDiff;

      const la = Number.isFinite(qa?.left) ? qa.left : -1;
      const lb = Number.isFinite(qb?.left) ? qb.left : -1;
      return lb - la;
    });
  }

  function populateToolKeySelect() {
    if (!ui.toolKeySelect) return;
    const prev = ui.toolKeySelect.value || '__auto__';
    ui.toolKeySelect.innerHTML = '';
    const priorities = getToolPriorities();
    const sorted = sortToolCandidatesList(getPoolKeys(), priorities);
    const systemOnlyCount = sorted.filter(item => priorities.get(item.key)?.systemOnly).length;

    const autoOpt = document.createElement('option');
    autoOpt.value = '__auto__';
    autoOpt.textContent = `🔄 自动优先系统声音 API（系统专用 ${systemOnlyCount} 个 / 共 ${sorted.length} 个，按系统优先→共享多→余额多轮换）`;
    ui.toolKeySelect.appendChild(autoOpt);

    sorted.forEach((item, idx) => {
      const opt = document.createElement('option');
      opt.value = item.key;
      const quota = state.quotaListCache[item.key];
      const priority = priorities.get(item.key);
      const tag = formatToolPriorityTag(priority, quota);
      const leftText = quota && Number.isFinite(quota.left) ? ` · 剩 ${quota.left.toLocaleString()}` : '';
      const alias = item.alias || `账号 ${idx + 1}`;
      opt.textContent = `${tag ? '[' + tag + '] ' : ''}${alias} (••••${item.key.slice(-4)})${leftText}`;
      ui.toolKeySelect.appendChild(opt);
    });

    if (prev && Array.from(ui.toolKeySelect.options).some(o => o.value === prev)) {
      ui.toolKeySelect.value = prev;
    } else {
      ui.toolKeySelect.value = '__auto__';
    }
  }

  function openOtherToolsModal(defaultTab = '') {
    populateToolKeySelect();
    if (defaultTab) switchOtherToolTab(defaultTab);
    if (ui.otherToolsModal) ui.otherToolsModal.classList.remove('hidden');
  }

  function closeOtherToolsModal() {
    if (ui.otherToolsAudioPlayer) {
      try { ui.otherToolsAudioPlayer.pause(); } catch (_) {}
    }
    if (ui.otherToolsModal) ui.otherToolsModal.classList.add('hidden');
  }

  function switchOtherToolTab(tabName) {
    if (!ui.otherToolsModal) return;
    ui.otherToolsModal.querySelectorAll('.tool-tab-btn').forEach(btn => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    ui.otherToolsModal.querySelectorAll('.tool-pane').forEach(pane => {
      const active = pane.dataset.pane === tabName;
      pane.classList.toggle('active', active);
      pane.classList.toggle('hidden', !active);
    });
  }

  if (ui.otherToolsBtn) ui.otherToolsBtn.addEventListener('click', () => openOtherToolsModal());
  if (ui.sidebarOtherToolsBtn) ui.sidebarOtherToolsBtn.addEventListener('click', () => openOtherToolsModal());
  if (ui.closeOtherToolsBtn) ui.closeOtherToolsBtn.addEventListener('click', closeOtherToolsModal);

  if (ui.otherToolsModal) {
    ui.otherToolsModal.querySelectorAll('.tool-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchOtherToolTab(btn.dataset.tab));
    });
    ui.otherToolsModal.querySelectorAll('.tool-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const target = getEl(chip.dataset.target);
        if (target) {
          target.value = chip.dataset.prompt || '';
          target.focus();
        }
      });
    });
  }

  if (ui.sfxDurationMode) {
    ui.sfxDurationMode.addEventListener('change', () => {
      if (ui.sfxDuration) ui.sfxDuration.classList.toggle('hidden', ui.sfxDurationMode.value !== 'custom');
    });
  }
  if (ui.sfxInfluence) {
    ui.sfxInfluence.addEventListener('input', (e) => {
      if (ui.valSfxInfluence) ui.valSfxInfluence.textContent = parseFloat(e.target.value).toFixed(2);
    });
  }
  if (ui.musicDurationMode) {
    ui.musicDurationMode.addEventListener('change', () => {
      if (ui.musicDurationSec) ui.musicDurationSec.classList.toggle('hidden', ui.musicDurationMode.value !== 'custom');
    });
  }

  function getOrderedToolCandidates(voiceOverride = '') {
    const all = getPoolKeys();
    if (!all.length) return { candidates: [], priorities: new Map() };
    const priorities = getToolPriorities(voiceOverride);
    const selected = ui.toolKeySelect ? ui.toolKeySelect.value : '__auto__';
    if (selected && selected !== '__auto__') {
      const exact = all.find(k => k.key === selected);
      return { candidates: exact ? [exact] : [{ key: selected, alias: '选定账号' }], priorities };
    }
    const sorted = sortToolCandidatesList(all, priorities);
    const usable = sorted.filter(item => {
      const q = state.quotaListCache[item.key];
      if (q?.invalid || q?.disabled) return false;
      if (Number.isFinite(q?.left) && q.left <= 0) return false;
      return true;
    });
    const unblocked = usable.filter(item => !priorities.get(item.key)?.blocked);
    return {
      candidates: unblocked.length ? unblocked : (usable.length ? usable : sorted),
      priorities
    };
  }

  async function runWithToolApiPool(actionLabel, taskFn, options = {}) {
    const { candidates, priorities } = getOrderedToolCandidates(options.voiceOverride || '');
    if (!candidates.length) {
      throw new Error('请先在主界面或设置中添加至少一个 ElevenLabs API Key');
    }
    let lastError = null;
    for (let i = 0; i < candidates.length; i++) {
      const entry = candidates[i];
      const alias = entry.alias || `账号 ${i + 1}`;
      const priority = priorities.get(entry.key);
      const tag = formatToolPriorityTag(priority, state.quotaListCache[entry.key]);
      const displayAlias = tag ? `${alias} (${tag})` : alias;
      try {
        setToolStatus(`⏳ 正在通过 [${displayAlias}] 执行${actionLabel}...`);
        const res = await taskFn(entry.key, displayAlias);
        getQuotaInfo(entry.key, true).then(() => {
          scheduleQuotaSave();
          renderPoolControls();
          populateToolKeySelect();
        }).catch(() => {});
        return { result: res, entry, alias: displayAlias };
      } catch (err) {
        lastError = err;
        const status = err.status || 0;
        const canRetryNext = candidates.length > 1 && (status === 401 || status === 402 || status === 403 || status === 429 || /quota|limit|invalid|unauthorized|forbidden|permission/i.test(err.message || ''));
        if (!canRetryNext) break;
      }
    }
    throw lastError || new Error(`${actionLabel}失败`);
  }

  function sanitizeToolFilename(raw, fallback = 'audio') {
    const cleaned = String(raw || '')
      .replace(/[\r\n]+/g, ' ')
      .replace(/[\\/:*?"<>|]/g, '_')
      .replace(/\s+/g, '_')
      .slice(0, 32)
      .replace(/^_+|_+$/g, '');
    return cleaned || fallback;
  }

  function saveToolAudioBlob(blob, subfolder, prefix, ext = 'mp3') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base = (state.baseFolder || 'ElevenLabs_Pro').replace(/[\\:*?"<>|]/g, '_') || 'ElevenLabs_Pro';
        const sub = subfolder ? subfolder.replace(/[\\:*?"<>|]/g, '_').trim() : '';
        const stamp = new Date().toISOString().slice(11, 19).replace(/:/g, '');
        const filename = `${prefix}_${stamp}.${ext}`;
        const finalPath = sub ? `${base}/${sub}/${filename}` : `${base}/${filename}`;
        chrome.downloads.download({
          url: reader.result,
          filename: finalPath,
          saveAs: false,
          conflictAction: 'uniquify'
        }, (downloadId) => {
          if (chrome.runtime.lastError) reject(new Error(chrome.runtime.lastError.message));
          else resolve({ downloadId, finalPath });
        });
      };
      reader.onerror = () => reject(new Error('音频读取失败'));
      reader.readAsDataURL(blob);
    });
  }

  function showToolAudioResult({ blob, title, subfolder, prefix, ext = 'mp3', accountAlias }) {
    if (currentToolAudio && currentToolAudio.url) {
      // Keep URL alive in history if needed
    }
    const url = URL.createObjectURL(blob);
    const item = { blob, url, title, subfolder, prefix, ext, accountAlias, time: new Date().toLocaleTimeString() };
    currentToolAudio = item;
    toolHistory.unshift(item);
    if (toolHistory.length > 10) {
      const popped = toolHistory.pop();
      if (popped && popped.url && popped !== currentToolAudio) {
        try { URL.revokeObjectURL(popped.url); } catch (_) {}
      }
    }

    if (ui.otherToolsAudioPanel) ui.otherToolsAudioPanel.classList.remove('hidden');
    if (ui.otherToolsAudioMeta) ui.otherToolsAudioMeta.textContent = `${title} · 账号: ${accountAlias}`;
    if (ui.otherToolsAudioPlayer) {
      ui.otherToolsAudioPlayer.src = url;
      ui.otherToolsAudioPlayer.play().catch(() => {});
    }
    renderToolHistory();
  }

  function renderToolHistory() {
    if (!ui.otherToolsHistoryWrap || !ui.otherToolsHistoryList) return;
    ui.otherToolsHistoryWrap.classList.toggle('hidden', toolHistory.length === 0);
    ui.otherToolsHistoryList.innerHTML = '';
    toolHistory.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'tool-history-item';
      row.innerHTML = `
        <span class="tool-history-title" title="${escapeHtml(item.title)}">[${escapeHtml(item.time)}] ${escapeHtml(item.title)} (${escapeHtml(item.accountAlias)})</span>
        <div class="tool-history-actions">
          <button type="button" class="btn-outlined hist-play-btn">▶ 播放</button>
          <button type="button" class="btn-outlined hist-dl-btn">💾 下载</button>
        </div>
      `;
      row.querySelector('.hist-play-btn').addEventListener('click', () => {
        currentToolAudio = item;
        if (ui.otherToolsAudioMeta) ui.otherToolsAudioMeta.textContent = `${item.title} · 账号: ${item.accountAlias}`;
        if (ui.otherToolsAudioPlayer) {
          ui.otherToolsAudioPlayer.src = item.url;
          ui.otherToolsAudioPlayer.play().catch(() => {});
        }
      });
      row.querySelector('.hist-dl-btn').addEventListener('click', async () => {
        try {
          const saved = await saveToolAudioBlob(item.blob, item.subfolder, item.prefix, item.ext);
          setToolStatus(`✅ 已保存至 下载/${saved.finalPath}`, 'success');
        } catch (err) {
          setToolStatus(`❌ 下载失败：${err.message}`, 'error');
        }
      });
      ui.otherToolsHistoryList.appendChild(row);
    });
  }

  if (ui.otherToolsDownloadBtn) {
    ui.otherToolsDownloadBtn.addEventListener('click', async () => {
      if (!currentToolAudio) return;
      try {
        const saved = await saveToolAudioBlob(currentToolAudio.blob, currentToolAudio.subfolder, currentToolAudio.prefix, currentToolAudio.ext);
        setToolStatus(`✅ 已保存至 下载/${saved.finalPath}`, 'success');
      } catch (err) {
        setToolStatus(`❌ 下载失败：${err.message}`, 'error');
      }
    });
  }

  function setToolButtonsBusy(busy) {
    toolTaskRunning = busy;
    [ui.sfxGenerateBtn, ui.musicGenerateBtn, ui.stsGenerateBtn, ui.isoGenerateBtn, ui.sttGenerateBtn].forEach(btn => {
      if (btn) btn.disabled = busy;
    });
  }

  // 11.1 音效生成 (POST /v1/sound-generation)
  if (ui.sfxGenerateBtn) {
    ui.sfxGenerateBtn.addEventListener('click', async () => {
      if (toolTaskRunning) return;
      const prompt = ui.sfxPrompt ? ui.sfxPrompt.value.trim() : '';
      if (!prompt) return setToolStatus('⚠️ 请先输入音效描述提示词', 'error');

      const isCustomDur = ui.sfxDurationMode && ui.sfxDurationMode.value === 'custom';
      const customDur = ui.sfxDuration ? Math.min(30, Math.max(0.5, parseFloat(ui.sfxDuration.value) || 5)) : 5;
      const influence = ui.sfxInfluence ? Math.min(1, Math.max(0, parseFloat(ui.sfxInfluence.value) || 0.3)) : 0.3;
      const loop = Boolean(ui.sfxLoop && ui.sfxLoop.checked);
      const autoDl = Boolean(ui.sfxAutoDownload && ui.sfxAutoDownload.checked);

      setToolButtonsBusy(true);
      const origText = ui.sfxGenerateBtn.textContent;
      ui.sfxGenerateBtn.textContent = '⏳ 音效生成中...';

      try {
        const { result: blob, alias } = await runWithToolApiPool('音效生成', async (key) => {
          const payload = {
            text: prompt,
            prompt_influence: influence
          };
          if (isCustomDur) payload.duration_seconds = customDur;
          if (loop) payload.loop = true;

          const resp = await fetch('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', {
            method: 'POST',
            headers: {
              'xi-api-key': key,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });
          if (!resp.ok) {
            const msg = await readElevenError(resp, '音效生成失败');
            throw Object.assign(new Error(msg), { status: resp.status });
          }
          return await resp.blob();
        });

        const prefix = `SFX_${sanitizeToolFilename(prompt, 'sound')}`;
        showToolAudioResult({
          blob,
          title: `🔊 音效: ${prompt.slice(0, 28)}`,
          subfolder: 'SFX_音效',
          prefix,
          ext: 'mp3',
          accountAlias: alias
        });

        if (autoDl) {
          const saved = await saveToolAudioBlob(blob, 'SFX_音效', prefix, 'mp3');
          setToolStatus(`✅ 音效生成成功并已保存至 下载/${saved.finalPath}`, 'success');
        } else {
          setToolStatus(`✅ 音效生成成功（账号: ${alias}），可在下方试听或保存`, 'success');
        }
      } catch (err) {
        setToolStatus(`❌ 音效生成失败：${err.message}`, 'error');
      } finally {
        setToolButtonsBusy(false);
        ui.sfxGenerateBtn.textContent = origText;
      }
    });
  }

  // 11.2 音乐生成 (默认降级生成 BGM 音乐 + 付费模型兼容优化)
  function buildBgmPromptText(rawPrompt, forceInstrumental) {
    let text = String(rawPrompt || '').trim();
    if (!/(music|beat|song|melody|track|soundtrack|bgm|score|音乐|配乐|伴奏|曲|旋律)/i.test(text)) {
      text = `Background music track: ${text}`;
    }
    if (forceInstrumental && !/(instrumental|no vocals|without vocals|纯音乐|无人声|伴奏)/i.test(text)) {
      text = `${text}, instrumental background music, no vocals`;
    }
    return text;
  }

  async function requestBgmMusicWithCompatibility(key, rawPrompt, isCustomDur, durSec, forceInstrumental) {
    const bgmText = buildBgmPromptText(rawPrompt, forceInstrumental);
    const targetDur = Math.min(30, Math.max(3, Number(durSec) || 22));
    const attempts = [];
    if (isCustomDur) {
      attempts.push({ text: bgmText, duration_seconds: targetDur, prompt_influence: 0.5, loop: true });
      if (targetDur > 22) {
        attempts.push({ text: bgmText, duration_seconds: 22, prompt_influence: 0.5, loop: true });
      }
      attempts.push({ text: bgmText, duration_seconds: Math.min(22, targetDur), prompt_influence: 0.5 });
    }
    attempts.push({ text: bgmText, prompt_influence: 0.5 });

    let lastResp = null;
    for (let i = 0; i < attempts.length; i++) {
      const resp = await fetch('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', {
        method: 'POST',
        headers: {
          'xi-api-key': key,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(attempts[i])
      });
      if (resp.ok) return await resp.blob();
      lastResp = resp;
      if (resp.status !== 400 && resp.status !== 422) break;
    }
    const msg = await readElevenError(lastResp, 'BGM 音乐生成失败');
    throw Object.assign(new Error(msg), { status: lastResp ? lastResp.status : 0 });
  }

  async function requestPaidMusicWithCompatibility(key, prompt, modelId, isCustomDur, durSec, forceInstrumental) {
    const modelChain = [];
    [modelId, 'music_v1', 'music_v2', 'music_v2_5', 'auto'].forEach((m) => {
      if (m && !modelChain.includes(m)) modelChain.push(m);
    });

    let lastResp = null;
    for (let i = 0; i < modelChain.length; i++) {
      const candidateModel = modelChain[i];
      const payload = {
        prompt,
        force_instrumental: forceInstrumental
      };
      if (isCustomDur) payload.music_length_ms = Math.round(durSec * 1000);
      if (candidateModel && candidateModel !== 'auto') payload.model_id = candidateModel;

      const resp = await fetch('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', {
        method: 'POST',
        headers: {
          'xi-api-key': key,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        return { blob: await resp.blob(), usedModel: candidateModel };
      }
      lastResp = resp;
      if (resp.status !== 400 && resp.status !== 404 && resp.status !== 422) {
        break;
      }
    }

    const msg = await readElevenError(lastResp, '付费音乐接口调用失败');
    throw Object.assign(new Error(msg), { status: lastResp ? lastResp.status : 0 });
  }

  if (ui.musicGenerateBtn) {
    ui.musicGenerateBtn.addEventListener('click', async () => {
      if (toolTaskRunning) return;
      const prompt = ui.musicPrompt ? ui.musicPrompt.value.trim() : '';
      if (!prompt) return setToolStatus('⚠️ 请先输入音乐风格或描述提示词', 'error');

      const modelId = ui.musicModel ? ui.musicModel.value : 'bgm_default';
      const selectedKeyVal = ui.toolKeySelect ? ui.toolKeySelect.value : '__auto__';
      const isManualAccount = Boolean(selectedKeyVal && selectedKeyVal !== '__auto__');
      const isPaidModelSelected = Boolean(modelId && modelId !== 'bgm_default');
      // 除非用户同时手动选择了具体（付费）账户且选择了付费音乐模型，否则默认降级使用 BGM 音乐生成引擎
      const usePaidMusicApi = isManualAccount && isPaidModelSelected;

      const isCustomDur = ui.musicDurationMode && ui.musicDurationMode.value === 'custom';
      const rawDurSec = ui.musicDurationSec ? (parseInt(ui.musicDurationSec.value, 10) || 22) : 22;
      const durSec = usePaidMusicApi
        ? Math.min(300, Math.max(3, rawDurSec))
        : Math.min(30, Math.max(3, rawDurSec));
      const forceInstrumental = Boolean(ui.musicInstrumental && ui.musicInstrumental.checked);
      const autoDl = Boolean(ui.musicAutoDownload && ui.musicAutoDownload.checked);

      setToolButtonsBusy(true);
      const origText = ui.musicGenerateBtn.textContent;
      ui.musicGenerateBtn.textContent = usePaidMusicApi
        ? '⏳ 付费模型音乐合成中 (约10~40秒)...'
        : '⏳ 正在合成 BGM 配乐...';

      try {
        let usedModeLabel = 'BGM 配乐模式';
        const { result: blob, alias } = await runWithToolApiPool('音乐生成', async (key) => {
          if (usePaidMusicApi) {
            const { blob: paidBlob, usedModel } = await requestPaidMusicWithCompatibility(
              key,
              prompt,
              modelId,
              isCustomDur,
              durSec,
              forceInstrumental
            );
            usedModeLabel = `Eleven Music (${usedModel === 'auto' ? '自动模型' : usedModel})`;
            return paidBlob;
          }
          if (isPaidModelSelected && !isManualAccount) {
            usedModeLabel = '默认降级 BGM 模式 (未指定付费账号)';
          }
          return await requestBgmMusicWithCompatibility(
            key,
            prompt,
            isCustomDur,
            durSec,
            forceInstrumental
          );
        });

        const prefix = `Music_${sanitizeToolFilename(prompt, 'track')}`;
        showToolAudioResult({
          blob,
          title: `🎵 音乐 [${usedModeLabel}]: ${prompt.slice(0, 24)}`,
          subfolder: 'Music_音乐',
          prefix,
          ext: 'mp3',
          accountAlias: alias
        });

        if (autoDl) {
          const saved = await saveToolAudioBlob(blob, 'Music_音乐', prefix, 'mp3');
          setToolStatus(`✅ 音乐生成成功 [${usedModeLabel}] 并已保存至 下载/${saved.finalPath}`, 'success');
        } else {
          setToolStatus(`✅ 音乐生成成功 [${usedModeLabel}]（账号: ${alias}），可在下方试听或保存`, 'success');
        }
      } catch (err) {
        const extraHint = usePaidMusicApi && (err.status === 402 || err.status === 403 || /free_users|permission|paid|subscription/i.test(err.message || ''))
          ? '（当前所选账号可能为免费号或未开启 Music 权限，可切换为「免费 BGM 配乐模式」）'
          : '';
        setToolStatus(`❌ 音乐生成失败：${err.message}${extraHint}`, 'error');
      } finally {
        setToolButtonsBusy(false);
        ui.musicGenerateBtn.textContent = origText;
      }
    });
  }

  // 11.3 语音变声 (POST /v1/speech-to-speech/{voice_id})
  if (ui.stsGenerateBtn) {
    ui.stsGenerateBtn.addEventListener('click', async () => {
      if (toolTaskRunning) return;
      const file = ui.stsAudioFile && ui.stsAudioFile.files && ui.stsAudioFile.files[0];
      if (!file) return setToolStatus('⚠️ 请先选择要变声的源音频文件', 'error');

      const customVoice = ui.stsCustomVoiceId ? ui.stsCustomVoiceId.value.trim() : '';
      const baseVoice = customVoice || selectedVoiceId();
      if (!baseVoice) return setToolStatus('⚠️ 请在主界面选择目标声音，或填写目标 Voice ID', 'error');

      const stsModel = ui.stsModel ? ui.stsModel.value : 'eleven_multilingual_sts_v2';
      const removeNoise = Boolean(ui.stsRemoveNoise && ui.stsRemoveNoise.checked);
      const autoDl = Boolean(ui.stsAutoDownload && ui.stsAutoDownload.checked);
      const routes = !customVoice ? getVoiceRoutes(baseVoice) : new Map();

      setToolButtonsBusy(true);
      const origText = ui.stsGenerateBtn.textContent;
      ui.stsGenerateBtn.textContent = '⏳ 正在转换音色...';

      try {
        const { result: blob, alias } = await runWithToolApiPool('语音变声', async (key) => {
          const resolvedVoiceId = routes.get(key) || (baseVoice.startsWith('name:') ? '' : baseVoice);
          if (!resolvedVoiceId) {
            throw Object.assign(new Error('该账号未映射所选声音，尝试切换其他账号'), { status: 403 });
          }
          const formData = new FormData();
          formData.append('audio', file, file.name || 'input.mp3');
          formData.append('model_id', stsModel);
          formData.append('remove_background_noise', String(removeNoise));
          formData.append('voice_settings', JSON.stringify({
            stability: parseFloat(ui.stab ? ui.stab.value : '0.5') || 0.5,
            similarity_boost: parseFloat(ui.sim ? ui.sim.value : '0.75') || 0.75
          }));

          const resp = await fetch(`https://api.elevenlabs.io/v1/speech-to-speech/${encodeURIComponent(resolvedVoiceId)}?output_format=mp3_44100_128`, {
            method: 'POST',
            headers: { 'xi-api-key': key },
            body: formData
          });
          if (!resp.ok) {
            const msg = await readElevenError(resp, '语音变声失败');
            throw Object.assign(new Error(msg), { status: resp.status });
          }
          return await resp.blob();
        }, { voiceOverride: baseVoice });

        const baseName = file.name ? file.name.replace(/\.[^.]+$/, '') : 'sts';
        const prefix = `STS_${sanitizeToolFilename(baseName, 'voicechange')}`;
        showToolAudioResult({
          blob,
          title: `🎭 变声: ${file.name}`,
          subfolder: 'STS_变声',
          prefix,
          ext: 'mp3',
          accountAlias: alias
        });

        if (autoDl) {
          const saved = await saveToolAudioBlob(blob, 'STS_变声', prefix, 'mp3');
          setToolStatus(`✅ 语音变声完成并已保存至 下载/${saved.finalPath}`, 'success');
        } else {
          setToolStatus(`✅ 语音变声完成（账号: ${alias}），可在下方试听或保存`, 'success');
        }
      } catch (err) {
        setToolStatus(`❌ 语音变声失败：${err.message}`, 'error');
      } finally {
        setToolButtonsBusy(false);
        ui.stsGenerateBtn.textContent = origText;
      }
    });
  }

  // 11.4 人声提取 / 降噪 (POST /v1/audio-isolation)
  if (ui.isoGenerateBtn) {
    ui.isoGenerateBtn.addEventListener('click', async () => {
      if (toolTaskRunning) return;
      const file = ui.isoAudioFile && ui.isoAudioFile.files && ui.isoAudioFile.files[0];
      if (!file) return setToolStatus('⚠️ 请先选择要提取人声的音频文件', 'error');

      const autoDl = Boolean(ui.isoAutoDownload && ui.isoAutoDownload.checked);

      setToolButtonsBusy(true);
      const origText = ui.isoGenerateBtn.textContent;
      ui.isoGenerateBtn.textContent = '⏳ 正在分离背景音与提纯人声...';

      try {
        const { result: blob, alias } = await runWithToolApiPool('人声提取降噪', async (key) => {
          const formData = new FormData();
          formData.append('audio', file, file.name || 'audio.mp3');

          const resp = await fetch('https://api.elevenlabs.io/v1/audio-isolation', {
            method: 'POST',
            headers: { 'xi-api-key': key },
            body: formData
          });
          if (!resp.ok) {
            const msg = await readElevenError(resp, '人声提取失败');
            throw Object.assign(new Error(msg), { status: resp.status });
          }
          return await resp.blob();
        });

        const baseName = file.name ? file.name.replace(/\.[^.]+$/, '') : 'vocal';
        const prefix = `Vocal_${sanitizeToolFilename(baseName, 'isolated')}`;
        showToolAudioResult({
          blob,
          title: `🧹 纯净人声: ${file.name}`,
          subfolder: 'Vocal_人声提取',
          prefix,
          ext: 'mp3',
          accountAlias: alias
        });

        if (autoDl) {
          const saved = await saveToolAudioBlob(blob, 'Vocal_人声提取', prefix, 'mp3');
          setToolStatus(`✅ 人声提取成功并已保存至 下载/${saved.finalPath}`, 'success');
        } else {
          setToolStatus(`✅ 人声提取成功（账号: ${alias}），可在下方试听或保存`, 'success');
        }
      } catch (err) {
        setToolStatus(`❌ 人声提取失败：${err.message}`, 'error');
      } finally {
        setToolButtonsBusy(false);
        ui.isoGenerateBtn.textContent = origText;
      }
    });
  }

  // 11.5 语音转文字 (POST /v1/speech-to-text)
  if (ui.sttGenerateBtn) {
    ui.sttGenerateBtn.addEventListener('click', async () => {
      if (toolTaskRunning) return;
      const file = ui.sttAudioFile && ui.sttAudioFile.files && ui.sttAudioFile.files[0];
      if (!file) return setToolStatus('⚠️ 请先选择要识别的音频或视频文件', 'error');

      const preferredModel = ui.sttModel ? ui.sttModel.value : 'scribe_v1';
      const tagEvents = Boolean(ui.sttTagEvents && ui.sttTagEvents.checked);
      const diarize = Boolean(ui.sttDiarize && ui.sttDiarize.checked);

      setToolButtonsBusy(true);
      const origText = ui.sttGenerateBtn.textContent;
      ui.sttGenerateBtn.textContent = '⏳ 正在识别语音文字...';

      try {
        const { result: data, alias } = await runWithToolApiPool('语音转文字', async (key) => {
          const sendRequest = async (modelToUse) => {
            const formData = new FormData();
            formData.append('file', file, file.name || 'audio.mp3');
            formData.append('model_id', modelToUse);
            formData.append('tag_audio_events', String(tagEvents));
            formData.append('diarize', String(diarize));
            return fetch('https://api.elevenlabs.io/v1/speech-to-text', {
              method: 'POST',
              headers: { 'xi-api-key': key },
              body: formData
            });
          };

          let resp = await sendRequest(preferredModel);
          if (!resp.ok && (resp.status === 400 || resp.status === 422) && preferredModel !== 'scribe_v1') {
            resp = await sendRequest('scribe_v1');
          }
          if (!resp.ok) {
            const msg = await readElevenError(resp, '语音转文字失败');
            throw Object.assign(new Error(msg), { status: resp.status });
          }
          return await resp.json();
        });

        let formattedText = String(data && data.text || '').trim();
        if (diarize && Array.isArray(data && data.words) && data.words.length > 0) {
          const lines = [];
          let currentSpeaker = null;
          let currentBuffer = '';
          for (const w of data.words) {
            const spk = w.speaker_id || w.speaker || '';
            if (spk && spk !== currentSpeaker) {
              if (currentBuffer.trim()) {
                lines.push(currentSpeaker ? `[${currentSpeaker}] ${currentBuffer.trim()}` : currentBuffer.trim());
              }
              currentSpeaker = spk;
              currentBuffer = w.text || '';
            } else {
              currentBuffer += w.text || '';
            }
          }
          if (currentBuffer.trim()) {
            lines.push(currentSpeaker ? `[${currentSpeaker}] ${currentBuffer.trim()}` : currentBuffer.trim());
          }
          if (lines.length > 1) formattedText = lines.join('\n');
        }

        if (ui.sttOutputText) ui.sttOutputText.value = formattedText;
        setToolStatus(`✅ 语音识别完成（账号: ${alias}，共 ${formattedText.length} 字）`, 'success');
      } catch (err) {
        setToolStatus(`❌ 语音转文字失败：${err.message}`, 'error');
      } finally {
        setToolButtonsBusy(false);
        ui.sttGenerateBtn.textContent = origText;
      }
    });
  }

  if (ui.sttCopyBtn) {
    ui.sttCopyBtn.addEventListener('click', async () => {
      const txt = ui.sttOutputText ? ui.sttOutputText.value.trim() : '';
      if (!txt) return setToolStatus('⚠️ 暂无可复制的识别文本', 'error');
      try {
        await navigator.clipboard.writeText(txt);
        setToolStatus('✅ 已复制识别文本到剪贴板', 'success');
      } catch (_) {
        setToolStatus('❌ 复制失败，请手动选中复制', 'error');
      }
    });
  }

  if (ui.sttDownloadTxtBtn) {
    ui.sttDownloadTxtBtn.addEventListener('click', () => {
      const txt = ui.sttOutputText ? ui.sttOutputText.value.trim() : '';
      if (!txt) return setToolStatus('⚠️ 暂无可导出的识别文本', 'error');
      const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const stamp = new Date().toISOString().slice(11, 19).replace(/:/g, '');
      chrome.downloads.download({
        url,
        filename: `${(state.baseFolder || 'ElevenLabs_Pro').replace(/[\\:*?"<>|]/g, '_')}/STT_转文字_${stamp}.txt`,
        saveAs: false
      }, () => {
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        setToolStatus('✅ 已导出识别文本 TXT', 'success');
      });
    });
  }

  if (ui.sttSendToQueueBtn) {
    ui.sttSendToQueueBtn.addEventListener('click', () => {
      const txt = ui.sttOutputText ? ui.sttOutputText.value.trim() : '';
      if (!txt) return setToolStatus('⚠️ 暂无可加入队列的识别文本', 'error');
      let segs = txt.split(/\r?\n+/).map(s => s.trim()).filter(Boolean);
      const existingCards = Array.from(ui.container.querySelectorAll('.card'));
      if (existingCards.length === 1 && !existingCards[0].querySelector('textarea').value.trim()) {
        existingCards[0].remove();
      }
      segs.forEach(s => addCard(s, false));
      refreshIndexes();
      saveCards();
      updateStats();
      setToolStatus(`✅ 已将 ${segs.length} 段识别文本加入主界面文案队列`, 'success');
      setStatus(`📥 已从语音转文字导入 ${segs.length} 段文案`);
    });
  }

  // ==========================================
  // 🧹 声音清理与重名去重管理 (跨账号/单账号云端清理 + 本地移除)
  // ==========================================
  const selectedCleanupTargets = new Set(); // format: `${key}::${voice_id}`

  function getAccountAliasByKey(key) {
    const found = (state.keys || []).find(item => item.key === key);
    return found ? found.alias : `Key(...${String(key || '').slice(-4)})`;
  }

  function analyzePoolVoicesForCleanup() {
    const duplicateGroups = [];
    const duplicateExtraTargets = [];
    const singleCustomItems = [];
    let totalCustomCount = 0;

    for (const [key, lib] of state.voiceLibraries.entries()) {
      const alias = getAccountAliasByKey(key);
      const voices = Array.isArray(lib && lib.voices) ? lib.voices : [];
      const byName = new Map();
      for (const v of voices) {
        if (!v || !v.voice_id || v.category === 'premade') continue;
        totalCustomCount++;
        const nameKey = String(v.name || '').trim().replace(/\s+/g, ' ').toLowerCase();
        if (!nameKey) continue;
        const list = byName.get(nameKey) || [];
        list.push({ key, alias, voice: v, targetId: `${key}::${v.voice_id}` });
        byName.set(nameKey, list);
      }

      for (const [, group] of byName.entries()) {
        if (group.length > 1) {
          duplicateGroups.push({ key, alias, name: group[0].voice.name, items: group });
          for (let i = 1; i < group.length; i++) {
            duplicateExtraTargets.push(group[i].targetId);
          }
        } else if (group[0]) {
          singleCustomItems.push(group[0]);
        }
      }
    }

    return {
      totalCustomCount,
      duplicateGroups,
      duplicateExtraTargets,
      singleCustomItems
    };
  }

  function updateCleanVoicesBadge() {
    if (!ui.cleanVoicesBtn) return;
    const { duplicateExtraTargets } = analyzePoolVoicesForCleanup();
    const dupCount = duplicateExtraTargets.length;
    ui.cleanVoicesBtn.textContent = dupCount > 0 ? `🧹 清理重名 (${dupCount})` : '🧹 清理声音';
    ui.cleanVoicesBtn.classList.toggle('has-dups', dupCount > 0);
  }

  function setVoiceCleanupStatus(msg, type = 'normal') {
    if (!ui.voiceCleanupStatus) return;
    ui.voiceCleanupStatus.textContent = msg;
    ui.voiceCleanupStatus.classList.remove('error', 'success');
    if (type === 'error') ui.voiceCleanupStatus.classList.add('error');
    if (type === 'success') ui.voiceCleanupStatus.classList.add('success');
  }

  function updateVoiceCleanupButtonCount() {
    if (!ui.confirmDeleteVoicesBtn) return;
    const count = selectedCleanupTargets.size;
    ui.confirmDeleteVoicesBtn.textContent = `🧹 一键清理已勾选声音 (${count})`;
    ui.confirmDeleteVoicesBtn.disabled = count === 0;
  }

  function selectDefaultDuplicateVoices() {
    const { duplicateExtraTargets } = analyzePoolVoicesForCleanup();
    selectedCleanupTargets.clear();
    duplicateExtraTargets.forEach(t => selectedCleanupTargets.add(t));
    updateVoiceCleanupButtonCount();
  }

  function createPoolVoiceCleanupRow(item, options = {}) {
    const row = document.createElement('div');
    row.className = `voice-cleanup-item${options.isDuplicateExtra ? ' is-dup' : ''}`;

    const left = document.createElement('div');
    left.className = 'voice-cleanup-left';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = selectedCleanupTargets.has(item.targetId);
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) selectedCleanupTargets.add(item.targetId);
      else selectedCleanupTargets.delete(item.targetId);
      updateVoiceCleanupButtonCount();
    });

    const badge = document.createElement('span');
    if (options.isPrimaryOfDup) {
      badge.className = 'voice-cleanup-badge keep';
      badge.textContent = '✅ 保留主项';
    } else if (options.isDuplicateExtra) {
      badge.className = 'voice-cleanup-badge dup';
      badge.textContent = `⚠️ 重名副本 #${options.dupIndex}`;
    } else {
      badge.className = 'voice-cleanup-badge cat';
      const catMap = { generated: '设计/生成', cloned: '克隆', professional: '专业库' };
      badge.textContent = catMap[item.voice.category] || item.voice.category || '自定义';
    }

    const nameSpan = document.createElement('span');
    nameSpan.className = 'voice-cleanup-name';
    const shortId = String(item.voice.voice_id || '').slice(-6);
    nameSpan.textContent = `${item.voice.name} (ID: ...${shortId}) · [${item.alias}]`;
    nameSpan.title = `${item.voice.name} · Voice ID: ${item.voice.voice_id} · 所属账号: ${item.alias}`;

    left.appendChild(checkbox);
    left.appendChild(badge);
    left.appendChild(nameSpan);

    const actions = document.createElement('div');
    actions.className = 'voice-cleanup-actions';

    const delOneBtn = document.createElement('button');
    delOneBtn.type = 'button';
    delOneBtn.className = 'btn-ghost';
    delOneBtn.textContent = '🗑️ 删除';
    delOneBtn.addEventListener('click', () => {
      executePoolVoiceCleanup([item.targetId]);
    });
    actions.appendChild(delOneBtn);

    row.appendChild(left);
    row.appendChild(actions);
    return row;
  }

  function renderVoiceCleanupModal() {
    if (!ui.voiceCleanupList) return;
    const { totalCustomCount, duplicateGroups, duplicateExtraTargets, singleCustomItems } = analyzePoolVoicesForCleanup();
    const query = (ui.voiceCleanupSearch ? ui.voiceCleanupSearch.value : '').trim().toLowerCase();

    if (ui.voiceCleanupSummary) {
      ui.voiceCleanupSummary.textContent = `已扫描账号共 ${totalCustomCount} 个自定义声音 · 发现 ${duplicateGroups.length} 组同名重复（共 ${duplicateExtraTargets.length} 个多余副本）`;
    }

    ui.voiceCleanupList.replaceChildren();
    let renderedCount = 0;

    for (const group of duplicateGroups) {
      const matchedItems = group.items.filter(it =>
        !query ||
        String(it.voice.name || '').toLowerCase().includes(query) ||
        String(it.voice.voice_id || '').toLowerCase().includes(query) ||
        String(it.alias || '').toLowerCase().includes(query)
      );
      if (matchedItems.length === 0) continue;

      const title = document.createElement('div');
      title.className = 'voice-cleanup-group-title';
      title.textContent = `🔁 同名重复组：「${group.name}」· 账号 [${group.alias}]（共 ${group.items.length} 个，默认保留第 1 个）`;
      ui.voiceCleanupList.appendChild(title);

      group.items.forEach((it, idx) => {
        if (query && !matchedItems.includes(it)) return;
        ui.voiceCleanupList.appendChild(createPoolVoiceCleanupRow(it, {
          isPrimaryOfDup: idx === 0,
          isDuplicateExtra: idx > 0,
          dupIndex: idx + 1
        }));
        renderedCount++;
      });
    }

    const matchedSingles = singleCustomItems.filter(it =>
      !query ||
      String(it.voice.name || '').toLowerCase().includes(query) ||
      String(it.voice.voice_id || '').toLowerCase().includes(query) ||
      String(it.alias || '').toLowerCase().includes(query)
    );
    if (matchedSingles.length > 0) {
      const singleTitle = document.createElement('div');
      singleTitle.className = 'voice-cleanup-group-title normal';
      singleTitle.textContent = `📋 其他自定义 / 收藏声音（共 ${matchedSingles.length} 个，可手动勾选清理复制错的声音）`;
      ui.voiceCleanupList.appendChild(singleTitle);

      for (const it of matchedSingles) {
        ui.voiceCleanupList.appendChild(createPoolVoiceCleanupRow(it, {
          isPrimaryOfDup: false,
          isDuplicateExtra: false
        }));
        renderedCount++;
      }
    }

    if (renderedCount === 0) {
      const empty = document.createElement('div');
      empty.className = 'voice-cleanup-group-title normal';
      empty.textContent = state.voiceLibraries.size === 0
        ? '⚠️ 尚未汇总声音库，请先点击左侧「汇总声音库」或 🔄 刷新按钮。'
        : '🎉 没有匹配的重复或自定义声音。';
      ui.voiceCleanupList.appendChild(empty);
    }

    updateVoiceCleanupButtonCount();
  }

  async function openVoiceCleanupModal() {
    if (!ui.voiceCleanupModal) return;
    if (state.voiceLibraries.size === 0 && state.currentKey) {
      try { await getVoiceLibrary(state.currentKey); } catch (_) {}
    }
    selectDefaultDuplicateVoices();
    renderVoiceCleanupModal();
    ui.voiceCleanupModal.classList.remove('hidden');
  }

  function closeVoiceCleanupModal() {
    if (ui.voiceCleanupModal) ui.voiceCleanupModal.classList.add('hidden');
  }

  async function executePoolVoiceCleanup(targetList) {
    const targets = Array.isArray(targetList) ? targetList.filter(Boolean) : [...selectedCleanupTargets];
    if (targets.length === 0) {
      setVoiceCleanupStatus('⚠️ 请先勾选需要清理的声音', 'error');
      return;
    }

    if (ui.confirmDeleteVoicesBtn) ui.confirmDeleteVoicesBtn.disabled = true;
    let cloudDeleted = 0;
    let localRemoved = 0;
    const removedByKey = new Map();

    for (let i = 0; i < targets.length; i++) {
      const target = targets[i];
      const sepIdx = target.indexOf('::');
      if (sepIdx === -1) continue;
      const key = target.slice(0, sepIdx);
      const voiceId = target.slice(sepIdx + 2);
      setVoiceCleanupStatus(`⏳ 正在清理声音 (${i + 1} / ${targets.length})...`);

      let deletedOnServer = false;
      try {
        const res = await fetch(`https://api.elevenlabs.io/v1/voices/${voiceId}`, {
          method: 'DELETE',
          headers: { 'xi-api-key': key }
        });
        if (res.ok || res.status === 404) {
          deletedOnServer = true;
          cloudDeleted++;
        }
      } catch (_) {}

      if (!deletedOnServer) {
        localRemoved++;
      }

      const setForKey = removedByKey.get(key) || new Set();
      setForKey.add(voiceId);
      removedByKey.set(key, setForKey);
      selectedCleanupTargets.delete(target);
    }

    for (const [key, voiceIdSet] of removedByKey.entries()) {
      const lib = state.voiceLibraries.get(key);
      if (lib && Array.isArray(lib.voices)) {
        setVoiceLibrary(key, {
          ...lib,
          voices: lib.voices.filter(v => !voiceIdSet.has(v.voice_id))
        });
      }
    }

    renderVoiceLibraries();
    renderVoiceCleanupModal();

    const summaryParts = [];
    if (cloudDeleted > 0) summaryParts.push(`云端彻底删除 ${cloudDeleted} 个`);
    if (localRemoved > 0) summaryParts.push(`本地列表移除 ${localRemoved} 个`);
    const doneMsg = `✅ 清理完成：共处理 ${targets.length} 个声音（${summaryParts.join('，')}）`;
    setVoiceCleanupStatus(doneMsg, 'success');
    setStatus(doneMsg);
  }

  if (ui.cleanVoicesBtn) ui.cleanVoicesBtn.addEventListener('click', openVoiceCleanupModal);
  if (ui.closeVoiceCleanupBtn) ui.closeVoiceCleanupBtn.addEventListener('click', closeVoiceCleanupModal);
  if (ui.cancelVoiceCleanupBtn) ui.cancelVoiceCleanupBtn.addEventListener('click', closeVoiceCleanupModal);
  if (ui.voiceCleanupModal) {
    ui.voiceCleanupModal.addEventListener('click', (e) => {
      if (e.target === ui.voiceCleanupModal) closeVoiceCleanupModal();
    });
  }
  if (ui.voiceCleanupSearch) ui.voiceCleanupSearch.addEventListener('input', renderVoiceCleanupModal);
  if (ui.selectDuplicateVoicesBtn) {
    ui.selectDuplicateVoicesBtn.addEventListener('click', () => {
      selectDefaultDuplicateVoices();
      renderVoiceCleanupModal();
      setVoiceCleanupStatus(`🎯 已自动勾选 ${selectedCleanupTargets.size} 个同名多余副本（每组保留第 1 个）`);
    });
  }
  if (ui.clearVoiceSelectionBtn) {
    ui.clearVoiceSelectionBtn.addEventListener('click', () => {
      selectedCleanupTargets.clear();
      renderVoiceCleanupModal();
      setVoiceCleanupStatus('已取消全部勾选');
    });
  }
  if (ui.confirmDeleteVoicesBtn) {
    ui.confirmDeleteVoicesBtn.addEventListener('click', () => {
      executePoolVoiceCleanup([...selectedCleanupTargets]);
    });
  }

  // ==========================================
  // 🎛️ 13. ElevenLabs 音频效果 (Audio Effects) 与 🔄 GitHub 自动检查更新
  // ==========================================
  const audioEffectEnvEl = document.getElementById('audioEffectEnv');
  const clearAudioEffectEnvBtn = document.getElementById('clearAudioEffectEnvBtn');
  const toggleMoreEffectsBtn = document.getElementById('toggleMoreEffectsBtn');
  const moreAudioEffectsPanel = document.getElementById('moreAudioEffectsPanel');
  const audioEffectFilterEl = document.getElementById('audioEffectFilter');
  const audioEffectNoiseEl = document.getElementById('audioEffectNoise');
  const audioEffectSendLevelEl = document.getElementById('audioEffectSendLevel');
  const audioEffectDistanceEl = document.getElementById('audioEffectDistance');
  const valEffectSendEl = document.getElementById('valEffectSend');
  const valEffectDistanceEl = document.getElementById('valEffectDistance');
  const refreshAudioEffectsBtn = document.getElementById('refreshAudioEffectsBtn');
  const resetAudioEffectsBtn = document.getElementById('resetAudioEffectsBtn');

  function buildAudioEffectsPayload() {
    const envId = audioEffectEnvEl ? audioEffectEnvEl.value.trim() : '';
    const filterId = audioEffectFilterEl ? audioEffectFilterEl.value.trim() : '';
    const noiseId = audioEffectNoiseEl ? audioEffectNoiseEl.value.trim() : '';
    if (!envId && !filterId && !noiseId) return null;
    const payload = {};
    if (envId) {
      payload.environment_id = envId;
      const sendLevel = audioEffectSendLevelEl ? Number(audioEffectSendLevelEl.value) : 1;
      const distance = audioEffectDistanceEl ? Number(audioEffectDistanceEl.value) : 0.3;
      payload.send_level = Number.isFinite(sendLevel) ? Number(sendLevel.toFixed(2)) : 1;
      if (Number.isFinite(distance) && distance > 0) {
        payload.distance = Number(distance.toFixed(2));
      }
    }
    if (filterId) payload.filter_preset_id = filterId;
    if (noiseId) payload.background_noise_id = noiseId;
    return payload;
  }

  function updateAudioEffectsUI() {
    const envId = audioEffectEnvEl ? audioEffectEnvEl.value : '';
    const filterId = audioEffectFilterEl ? audioEffectFilterEl.value : '';
    const noiseId = audioEffectNoiseEl ? audioEffectNoiseEl.value : '';
    const sendVal = audioEffectSendLevelEl ? Number(audioEffectSendLevelEl.value) : 1;
    const distVal = audioEffectDistanceEl ? Number(audioEffectDistanceEl.value) : 0.3;
    if (valEffectSendEl) valEffectSendEl.textContent = sendVal.toFixed(2);
    if (valEffectDistanceEl) valEffectDistanceEl.textContent = distVal.toFixed(2);
    if (clearAudioEffectEnvBtn) {
      clearAudioEffectEnvBtn.style.visibility = envId ? 'visible' : 'hidden';
    }
    if (toggleMoreEffectsBtn) {
      const extraCount = (filterId ? 1 : 0) + (noiseId ? 1 : 0);
      const isOpen = moreAudioEffectsPanel && !moreAudioEffectsPanel.classList.contains('hidden');
      toggleMoreEffectsBtn.classList.toggle('active', extraCount > 0 || isOpen);
      toggleMoreEffectsBtn.textContent = extraCount > 0
        ? `🎛️ 已启用附加效果 (${extraCount}) ${isOpen ? '▲' : '▼'}`
        : (isOpen ? '▲ 收起更多效果' : '+ 添加效果');
    }
  }

  function saveAudioEffectsSettings() {
    updateAudioEffectsUI();
    if (ui.container) {
      ui.container.querySelectorAll('.card').forEach(card => updateCardMeta(card));
    }
    chrome.storage.local.set({
      audio_effects_config: {
        environment_id: audioEffectEnvEl ? audioEffectEnvEl.value : '',
        filter_preset_id: audioEffectFilterEl ? audioEffectFilterEl.value : '',
        background_noise_id: audioEffectNoiseEl ? audioEffectNoiseEl.value : '',
        send_level: audioEffectSendLevelEl ? Number(audioEffectSendLevelEl.value) : 1,
        distance: audioEffectDistanceEl ? Number(audioEffectDistanceEl.value) : 0.3
      }
    });
  }

  function mergeCatalogOptions(selectEl, items, idField) {
    if (!selectEl || !Array.isArray(items)) return 0;
    const existing = new Set(Array.from(selectEl.options).map(o => o.value));
    let added = 0;
    for (const item of items) {
      const id = item && (item[idField] || item.id);
      if (!id || typeof id !== 'string' || existing.has(id)) continue;
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = item.name ? `${item.name} (${id})` : id;
      selectEl.appendChild(opt);
      existing.add(id);
      added++;
    }
    return added;
  }

  async function refreshAudioEffectsCatalog() {
    const key = state.currentKey || (getPoolKeys()[0] && getPoolKeys()[0].key);
    if (!key) return setStatus('请先配置 API Key 后再同步官方音频效果目录', 'error');
    if (refreshAudioEffectsBtn) refreshAudioEffectsBtn.disabled = true;
    try {
      const res = await fetchWithTimeout('https://api.elevenlabs.io/v1/audio-effects/catalog', {
        headers: { 'xi-api-key': key }
      }, 12000);
      if (!res.ok) throw await createApiError(res, '音频效果目录同步失败');
      const data = await res.json();
      const addedEnv = mergeCatalogOptions(audioEffectEnvEl, data.environments, 'environment_id');
      const addedFilter = mergeCatalogOptions(audioEffectFilterEl, data.filter_presets, 'filter_preset_id');
      const addedNoise = mergeCatalogOptions(audioEffectNoiseEl, data.background_noises, 'background_noise_id');
      chrome.storage.local.set({ audio_effects_catalog_cache: { data, ts: Date.now() } });
      setStatus(`✅ 已同步官方音频效果库（新增 ${addedEnv + addedFilter + addedNoise} 项预设）`);
    } catch (e) {
      setStatus(`⚠️ 官方效果库同步提示：${e.message || '当前使用内置预设'}`, 'error');
    } finally {
      if (refreshAudioEffectsBtn) refreshAudioEffectsBtn.disabled = state.batchRunning;
    }
  }

  if (audioEffectEnvEl) audioEffectEnvEl.addEventListener('change', saveAudioEffectsSettings);
  if (audioEffectFilterEl) audioEffectFilterEl.addEventListener('change', saveAudioEffectsSettings);
  if (audioEffectNoiseEl) audioEffectNoiseEl.addEventListener('change', saveAudioEffectsSettings);
  if (audioEffectSendLevelEl) audioEffectSendLevelEl.addEventListener('input', saveAudioEffectsSettings);
  if (audioEffectDistanceEl) audioEffectDistanceEl.addEventListener('input', saveAudioEffectsSettings);
  if (clearAudioEffectEnvBtn) {
    clearAudioEffectEnvBtn.addEventListener('click', () => {
      if (audioEffectEnvEl) audioEffectEnvEl.value = '';
      saveAudioEffectsSettings();
      setStatus('已移除空间混响效果');
    });
  }
  if (toggleMoreEffectsBtn && moreAudioEffectsPanel) {
    toggleMoreEffectsBtn.addEventListener('click', () => {
      moreAudioEffectsPanel.classList.toggle('hidden');
      updateAudioEffectsUI();
    });
  }
  if (resetAudioEffectsBtn) {
    resetAudioEffectsBtn.addEventListener('click', () => {
      if (audioEffectEnvEl) audioEffectEnvEl.value = '';
      if (audioEffectFilterEl) audioEffectFilterEl.value = '';
      if (audioEffectNoiseEl) audioEffectNoiseEl.value = '';
      if (audioEffectSendLevelEl) audioEffectSendLevelEl.value = '1';
      if (audioEffectDistanceEl) audioEffectDistanceEl.value = '0.3';
      saveAudioEffectsSettings();
      setStatus('已重置全部音频效果');
    });
  }
  if (refreshAudioEffectsBtn) {
    refreshAudioEffectsBtn.addEventListener('click', refreshAudioEffectsCatalog);
  }

  // ==========================================
  // 13. 🏷️ 批量开头标签 & 🎭 自动添加标签 (Eleven v3 / v4 Audio Tags)
  // ==========================================
  const prefixTagPresetSelect = document.getElementById('prefixTagPresetSelect');
  const prefixTagInput = document.getElementById('prefixTagInput');
  const prependTagAllBtn = document.getElementById('prependTagAllBtn');
  const removePrefixTagAllBtn = document.getElementById('removePrefixTagAllBtn');
  const autoPrependTagToggle = document.getElementById('autoPrependTagToggle');
  const autoTagStyleSelect = document.getElementById('autoTagStyleSelect');
  const autoAddTagsAllBtn = document.getElementById('autoAddTagsAllBtn');
  const clearAllTagsBtn = document.getElementById('clearAllTagsBtn');
  const undoTagBtn = document.getElementById('undoTagBtn');
  let tagUndoSnapshot = null;

  function normalizeBracketTag(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) return trimmed;
    const inner = trimmed.replace(/^\[+|\]+$/g, '').trim();
    return inner ? `[${inner}]` : '';
  }

  function prependTagToText(text, rawTag) {
    const tag = normalizeBracketTag(rawTag);
    const body = String(text || '').trim();
    if (!tag) return body;
    if (!body) return tag;
    if (body.startsWith(tag)) return body;
    // 如果第一行已经是另一个独立的全局开头标签行，则替换为新的开头标签
    const firstLineTagMatch = body.match(/^\[[^\]\n]{1,300}\]\s*\n+([\s\S]*)$/);
    if (firstLineTagMatch && firstLineTagMatch[1].trim()) {
      return `${tag}\n${firstLineTagMatch[1].trim()}`;
    }
    return `${tag}\n${body}`;
  }

  function removeLeadingTagsFromText(text) {
    return String(text || '').replace(/^\s*(?:\[[^\]\n]{1,300}\]\s*)+/, '').trim();
  }

  function stripAllTagsFromText(text) {
    return String(text || '')
      .replace(/\[[^\]\n]{1,300}\]\s*/g, '')
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function buildSmartSentenceTag(sentence, sIdx, totalSentences, effectiveMode) {
    const s = String(sentence || '').trim();
    if (!s) return '';
    if (effectiveMode === 'singing') {
      if (sIdx === totalSentences - 1 && /\b(amen|hallelujah|praise|lord|god)\b|阿们|哈利路亚/i.test(s)) {
        return '[sustained soulful finale]';
      }
      if (/\b(forgive|trespass|temptation|deliver|evil|pain|tears|mercy)\b|宽恕|原谅|试探|怜悯/i.test(s)) {
        return '[soft, emotional vocal vibrato]';
      }
      if (/\b(bless|love|trust|family|heaven|kingdom|glory)\b|保佑|祝福|爱|天国|荣耀/i.test(s)) {
        return '[powerful, heartfelt gospel belt]';
      }
      if (sIdx === 0) return '[melodic, soulful singing voice]';
      return sIdx % 2 === 1 ? '[soulful vibrato, sustained notes]' : '[emotional melodic phrasing]';
    }

    if (effectiveMode === 'prayer') {
      if (/^(?:put\s+)?amen\.?$|^阿们[。！!]?$/i.test(s) || (sIdx === totalSentences - 1 && /\bamen\b|阿们/i.test(s))) {
        return '[reverently, slows down]';
      }
      if (/\b(forgive|trespass|temptation|deliver|evil|sin|mercy)\b|宽恕|原谅|试探|救我们|怜悯/i.test(s)) {
        return '[softly, pleading with heartfelt emotion]';
      }
      if (/\b(lord|bless|family|loved ones|heal|protect)\b|主啊|保佑|祝福|家人|平安/i.test(s)) {
        return '[warmly, with deep tenderness]';
      }
      if (/\b(trust|share|see how god|miracle|faith)\b|相信|分享|见证|信心/i.test(s)) {
        return '[uplifting, filled with faith]';
      }
      if (sIdx === 0) return '[warm, reverent prayerful tone]';
      return sIdx % 2 === 1 ? '[gentle, devout tone]' : '';
    }

    if (effectiveMode === 'energetic') {
      if (sIdx === 0) return '[excited, upbeat]';
      if (/[!！]/.test(s)) return '[emphatically, high energy]';
      if (/[?？]/.test(s)) return '[curious, engaging]';
      if (sIdx === totalSentences - 1) return '[confident, inspiring]';
      return sIdx % 2 === 1 ? '[enthusiastic]' : '';
    }

    if (effectiveMode === 'gentle') {
      if (sIdx === 0) return '[softly, gentle and soothing]';
      if (/[?？]/.test(s)) return '[softly, curious]';
      if (sIdx === totalSentences - 1) return '[whispers softly, slows down]';
      return sIdx % 2 === 1 ? '[sighs softly, warm tone]' : '';
    }

    if (effectiveMode === 'story') {
      if (sIdx === 0) return '[expressive storytelling tone]';
      if (/\b(suddenly|however|but|yet|until|secret)\b|突然|然而|但是|没想到|秘密|就在这时/i.test(s)) {
        return '[short pause] [suspenseful]';
      }
      if (/[!！]/.test(s)) return '[dramatic, emotional]';
      if (/[?？]/.test(s)) return '[curious, thoughtful]';
      if (sIdx === totalSentences - 1) return '[slows down, reflective]';
      return sIdx % 2 === 1 ? '[warm narrative tone]' : '';
    }

    // auto 智能语义识别模式
    if (/\b(haha|laugh|funny|hilarious|giggle)\b|哈哈|笑死|太逗了|忍不住笑/i.test(s)) return '[laughs softly]';
    if (/\b(whisper|secret|quietly|shh|don't tell)\b|悄悄|小声|秘密|嘘|别声张/i.test(s)) return '[whispers]';
    if (/\b(sad|cry|tears|heartbroken|sorry|grief|pain)\b|难过|哭|眼泪|心痛|遗憾|悲伤|叹气/i.test(s)) return '[sighs softly]';
    if (/\b(angry|furious|hate|unacceptable|outrage)\b|生气|愤怒|太可恶|岂有此理/i.test(s)) return '[frustrated, firm tone]';
    if (/[!！]/.test(s) || /\b(amazing|incredible|never|must|important|listen)\b|千万|一定|别划走|太棒了|一定要|核心/i.test(s)) return '[excited]';
    if (/[?？]/.test(s) || /\b(why|how|what if|wonder)\b|为什么|怎么|难道|吗|呢/i.test(s)) return '[curious]';
    if (sIdx === 0) return '[expressive, natural tone]';
    if (sIdx === totalSentences - 1 && totalSentences > 2) return '[warmly, slows down]';
    return sIdx % 2 === 1 ? '[warmly]' : '';
  }

  function autoTagText(rawText, mode = 'auto', customPrefixTag = '') {
    const normalized = String(rawText || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim();
    if (!normalized) return '';

    const leadMatch = normalized.match(/^(\[[^\]\n]{1,300}\])\s*\n+([\s\S]+)$/);
    let topGlobalTag = leadMatch ? leadMatch[1].trim() : '';
    let body = leadMatch ? leadMatch[2].trim() : normalized;

    const normalizedCustomPrefix = normalizeBracketTag(customPrefixTag);
    if (!topGlobalTag && normalizedCustomPrefix) {
      topGlobalTag = normalizedCustomPrefix;
    } else if (!topGlobalTag && mode === 'singing') {
      topGlobalTag = '[Sing everything in a powerful, raspy, soulful female Gospel style with emotional vibrato and sustained notes. No speaking, singing only.]';
    }

    let effectiveMode = mode || 'auto';
    if (effectiveMode === 'auto') {
      if (/\b(our father|hallowed|thy kingdom|trespasses|temptation|deliver us|lord|amen|god works|prayer)\b|主啊|阿们|祈祷|天父|宽恕/i.test(body)) {
        effectiveMode = 'prayer';
      } else if (/\b(sing everything|gospel style|vibrato|singing only)\b|深情歌唱|独唱/i.test(topGlobalTag + ' ' + body)) {
        effectiveMode = 'singing';
      }
    }

    const lines = body.split('\n');
    const taggedLines = lines.map((line) => {
      const trimmedLine = line.trim();
      if (!trimmedLine) return '';
      const rawSentences = trimmedLine.match(/[^。！？!?；;\n.]+(?:[。！？!?；;]+|\.{3,}|…+|\.(?!\d))?["'”’）)\]}》」』]*\s*/g) || [trimmedLine];
      const sentences = rawSentences.map(item => item.trim()).filter(Boolean);
      const taggedSentences = sentences.map((sentence, idx) => {
        if (/^\[[^\]\n]{1,300}\]/.test(sentence)) return sentence;
        if (idx === 0 && topGlobalTag && effectiveMode === 'singing') return sentence;
        const tag = buildSmartSentenceTag(sentence, idx, sentences.length, effectiveMode);
        return tag ? `${tag} ${sentence}` : sentence;
      });
      return taggedSentences.join(' ');
    });

    const joinedBody = taggedLines.join('\n').trim();
    return topGlobalTag ? `${topGlobalTag}\n${joinedBody}` : joinedBody;
  }

  function saveTagUndoSnapshot() {
    if (!ui.container) return;
    const cards = Array.from(ui.container.querySelectorAll('.card'));
    tagUndoSnapshot = cards.map(card => ({
      id: card.taskData && card.taskData.id,
      text: card.querySelector('textarea') ? card.querySelector('textarea').value : ''
    }));
    if (undoTagBtn) undoTagBtn.classList.remove('hidden');
  }

  function restoreTagUndoSnapshot() {
    if (!tagUndoSnapshot || !ui.container || state.batchRunning) return;
    const cards = Array.from(ui.container.querySelectorAll('.card'));
    let restored = 0;
    cards.forEach((card, idx) => {
      const snap = tagUndoSnapshot.find(item => item.id && card.taskData && item.id === card.taskData.id) || tagUndoSnapshot[idx];
      const ta = card.querySelector('textarea');
      if (snap && ta && ta.value !== snap.text) {
        ta.value = snap.text;
        updateCardMeta(card);
        restored++;
      }
    });
    tagUndoSnapshot = null;
    if (undoTagBtn) undoTagBtn.classList.add('hidden');
    saveCards();
    updateStats();
    setStatus(`↩️ 已撤销标签操作，恢复 ${restored} 段文案`);
  }

  function persistTagToolbarConfig() {
    chrome.storage.local.set({
      batch_prefix_tag_config: {
        prefixTag: prefixTagInput ? prefixTagInput.value : '',
        autoPrepend: Boolean(autoPrependTagToggle && autoPrependTagToggle.checked),
        autoTagStyle: autoTagStyleSelect ? autoTagStyleSelect.value : 'auto'
      }
    });
  }

  const TAG_UNSUPPORTED_V2_MODELS = new Set([
    'eleven_multilingual_v2',
    'eleven_flash_v2_5',
    'eleven_flash_v2',
    'eleven_turbo_v2_5',
    'eleven_turbo_v2',
    'eleven_monolingual_v1',
    'eleven_multilingual_v1'
  ]);

  function textHasBracketAudioTag(text) {
    return /\[\s*[A-Za-z\u4e00-\u9fa5][^\]]{1,300}\]/.test(String(text || ''));
  }

  function ensureTagCompatibleModel(sampleText = '') {
    if (!ui.model) return false;
    const isSinging = /\[[^\]]*\b(sing|singing|gospel|melodic|vibrato|sustained notes)\b/i.test(String(sampleText || ''));
    let switchedModel = false;
    if (TAG_UNSUPPORTED_V2_MODELS.has(ui.model.value)) {
      const targetModel = 'eleven_v3';
      if (Array.from(ui.model.options || []).some(o => o.value === targetModel)) {
        ui.model.value = targetModel;
        chrome.storage.local.set({ xi_model: targetModel });
        switchedModel = true;
      }
    }
    if (ui.model.value === 'eleven_v3' && isSinging && ui.v3Stab && ui.v3Stab.value !== '0') {
      ui.v3Stab.value = '0';
      chrome.storage.local.set({ xi_v3_stability: 0 });
    }
    if (switchedModel) {
      updateModelUI();
      renderVoicePoolSummary();
      renderGenerationSkips();
    }
    return switchedModel;
  }

  function applyPrefixTagToAllCards() {
    if (state.batchRunning) return;
    let rawTag = prefixTagInput ? prefixTagInput.value.trim() : '';
    if (!rawTag && prefixTagPresetSelect && prefixTagPresetSelect.value) {
      rawTag = prefixTagPresetSelect.value;
      if (prefixTagInput) prefixTagInput.value = rawTag;
    }
    const tag = normalizeBracketTag(rawTag);
    if (!tag) {
      return setStatus('⚠️ 请先在「开头标签」输入框中输入或选择预设标签（如 [Sing everything...]）', 'error');
    }
    if (prefixTagInput) prefixTagInput.value = tag;
    persistTagToolbarConfig();
    const autoSwitched = ensureTagCompatibleModel(tag);

    const cards = ui.container ? Array.from(ui.container.querySelectorAll('.card')) : [];
    const editableCards = cards.filter(card => ['pending', 'failed'].includes(card.dataset.status));
    if (!editableCards.length) {
      const newCard = addCard(tag + '\n', true);
      updateStats();
      return setStatus(`🏷️ 已新建段落并添加开头标签${autoSwitched ? '（已自动切换为 Eleven v3 模型以支持标签）' : ''}`);
    }

    saveTagUndoSnapshot();
    let updatedCount = 0;
    editableCards.forEach((card) => {
      const ta = card.querySelector('textarea');
      if (!ta) return;
      const current = ta.value.trim();
      if (!current && editableCards.length > 1) return;
      const next = prependTagToText(current, tag);
      if (next !== ta.value) {
        ta.value = next;
        updateCardMeta(card);
        updatedCount++;
      }
    });
    saveCards();
    updateStats();
    const modelTip = autoSwitched
      ? '（已自动切换至 Eleven v3 模型以生效 [...] 标签）'
      : `（当前模型：${ui.model ? ui.model.value : 'eleven_v3'}）`;
    setStatus(`🏷️ 已批量在 ${updatedCount} 段文案开头添加标签${modelTip}`);
  }

  function removePrefixTagFromAllCards() {
    if (state.batchRunning || !ui.container) return;
    const cards = Array.from(ui.container.querySelectorAll('.card')).filter(card => ['pending', 'failed'].includes(card.dataset.status));
    if (!cards.length) return;
    saveTagUndoSnapshot();
    let removedCount = 0;
    cards.forEach((card) => {
      const ta = card.querySelector('textarea');
      if (!ta || !ta.value.trim()) return;
      const cleaned = removeLeadingTagsFromText(ta.value);
      if (cleaned !== ta.value.trim()) {
        ta.value = cleaned;
        updateCardMeta(card);
        removedCount++;
      }
    });
    saveCards();
    updateStats();
    setStatus(removedCount > 0 ? `🧹 已清除 ${removedCount} 段文案的开头标签` : '当前文案开头没有 [...] 标签');
  }

  function autoTagSingleCard(card) {
    if (!card || state.batchRunning) return;
    const ta = card.querySelector('textarea');
    if (!ta || !ta.value.trim()) return setStatus('⚠️ 请先在该段落中输入文案后再点击自动加标签', 'error');
    saveTagUndoSnapshot();
    const mode = autoTagStyleSelect ? autoTagStyleSelect.value : 'auto';
    const customPrefix = (autoPrependTagToggle && autoPrependTagToggle.checked && prefixTagInput) ? prefixTagInput.value : '';
    ta.value = autoTagText(ta.value, mode, customPrefix);
    const autoSwitched = ensureTagCompatibleModel(ta.value);
    updateCardMeta(card);
    saveCards();
    updateStats();
    setStatus(`🎭 已为当前段落自动添加 [...] 情绪与语气标签${autoSwitched ? '（已自动切换至 Eleven v3 模型）' : ''}`);
  }

  function autoAddTagsToAllCards() {
    if (state.batchRunning || !ui.container) return;
    const cards = Array.from(ui.container.querySelectorAll('.card')).filter(card => {
      const ta = card.querySelector('textarea');
      return ['pending', 'failed'].includes(card.dataset.status) && ta && ta.value.trim();
    });
    if (!cards.length) return setStatus('⚠️ 请先输入或导入文案后再使用自动添加标签', 'error');

    saveTagUndoSnapshot();
    const mode = autoTagStyleSelect ? autoTagStyleSelect.value : 'auto';
    const customPrefix = (autoPrependTagToggle && autoPrependTagToggle.checked && prefixTagInput) ? prefixTagInput.value : '';
    let taggedCount = 0;
    let combinedSample = '';
    cards.forEach((card) => {
      const ta = card.querySelector('textarea');
      const next = autoTagText(ta.value, mode, customPrefix);
      combinedSample += '\n' + next;
      if (next !== ta.value) {
        ta.value = next;
        updateCardMeta(card);
        taggedCount++;
      }
    });
    const autoSwitched = ensureTagCompatibleModel(combinedSample);
    saveCards();
    updateStats();
    const modelTip = autoSwitched
      ? '（已自动切换至 Eleven v3 模型以生效 [...] 标签）'
      : '';
    setStatus(`🎭 已为 ${taggedCount || cards.length} 段文案自动添加标签${modelTip}`);
  }

  function clearAllTagsFromAllCards() {
    if (state.batchRunning || !ui.container) return;
    const cards = Array.from(ui.container.querySelectorAll('.card')).filter(card => ['pending', 'failed'].includes(card.dataset.status));
    if (!cards.length) return;
    saveTagUndoSnapshot();
    let clearedCount = 0;
    cards.forEach((card) => {
      const ta = card.querySelector('textarea');
      if (!ta || !ta.value.trim()) return;
      const cleaned = stripAllTagsFromText(ta.value);
      if (cleaned !== ta.value.trim()) {
        ta.value = cleaned;
        updateCardMeta(card);
        clearedCount++;
      }
    });
    saveCards();
    updateStats();
    setStatus(clearedCount > 0 ? `🧹 已清除 ${clearedCount} 段文案中的全部 [...] 标签` : '当前文案中没有 [...] 标签');
  }

  if (prefixTagPresetSelect) {
    prefixTagPresetSelect.addEventListener('change', () => {
      if (prefixTagPresetSelect.value && prefixTagInput) {
        prefixTagInput.value = prefixTagPresetSelect.value;
        persistTagToolbarConfig();
      }
    });
  }
  if (prefixTagInput) {
    prefixTagInput.addEventListener('input', persistTagToolbarConfig);
    prefixTagInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyPrefixTagToAllCards();
      }
    });
  }
  if (autoPrependTagToggle) autoPrependTagToggle.addEventListener('change', persistTagToolbarConfig);
  if (autoTagStyleSelect) autoTagStyleSelect.addEventListener('change', persistTagToolbarConfig);
  if (prependTagAllBtn) prependTagAllBtn.addEventListener('click', applyPrefixTagToAllCards);
  if (removePrefixTagAllBtn) removePrefixTagAllBtn.addEventListener('click', removePrefixTagFromAllCards);
  if (autoAddTagsAllBtn) autoAddTagsAllBtn.addEventListener('click', autoAddTagsToAllCards);
  if (clearAllTagsBtn) clearAllTagsBtn.addEventListener('click', clearAllTagsFromAllCards);
  if (undoTagBtn) undoTagBtn.addEventListener('click', restoreTagUndoSnapshot);

  chrome.storage.local.get(['batch_prefix_tag_config'], (res) => {
    const cfg = res && res.batch_prefix_tag_config;
    if (!cfg) return;
    if (prefixTagInput && typeof cfg.prefixTag === 'string') prefixTagInput.value = cfg.prefixTag;
    if (autoPrependTagToggle && cfg.autoPrepend !== undefined) autoPrependTagToggle.checked = Boolean(cfg.autoPrepend);
    if (autoTagStyleSelect && cfg.autoTagStyle) autoTagStyleSelect.value = cfg.autoTagStyle;
  });

  // 🔄 GitHub 自动检查更新与提示下载
  const GITHUB_REPO = 'golsaysea/ElevenLabs-Batch-TTS-Pro';
  const CURRENT_EXT_VERSION = '8.3.0';
  const REMOTE_MANIFEST_PATH = 'packages/elevenlabs-batch-pro/manifest.json';
  const DEFAULT_ZIP_NAME = 'elevenlabs-batch-pro-v8.3.0.zip';
  const checkUpdateBtn = document.getElementById('checkUpdateBtn');
  const githubUpdateBanner = document.getElementById('githubUpdateBanner');
  const githubUpdateText = document.getElementById('githubUpdateText');
  const dismissUpdateBtn = document.getElementById('dismissUpdateBtn');
  const downloadUpdateBtn = document.getElementById('downloadUpdateBtn');
  const openGithubReleaseBtn = document.getElementById('openGithubReleaseBtn');
  const autoCheckUpdateEl = document.getElementById('autoCheckUpdate');
  let latestUpdateInfo = null;

  function getLocalVersion() {
    try {
      if (typeof chrome !== 'undefined' && chrome.runtime && typeof chrome.runtime.getManifest === 'function') {
        const m = chrome.runtime.getManifest();
        if (m && m.version) return String(m.version).trim();
      }
    } catch (_) {}
    return CURRENT_EXT_VERSION;
  }

  function compareVersions(v1, v2) {
    const p1 = String(v1 || '').replace(/^v/i, '').split('.').map(n => parseInt(n, 10) || 0);
    const p2 = String(v2 || '').replace(/^v/i, '').split('.').map(n => parseInt(n, 10) || 0);
    const len = Math.max(p1.length, p2.length, 3);
    for (let i = 0; i < len; i++) {
      const a = p1[i] || 0;
      const b = p2[i] || 0;
      if (a > b) return 1;
      if (a < b) return -1;
    }
    return 0;
  }

  function renderGithubUpdateBanner(info) {
    latestUpdateInfo = info;
    if (!info || !info.hasUpdate) {
      if (githubUpdateBanner) githubUpdateBanner.classList.add('hidden');
      if (checkUpdateBtn) checkUpdateBtn.classList.remove('has-update');
      return;
    }
    if (checkUpdateBtn) {
      checkUpdateBtn.classList.add('has-update');
      checkUpdateBtn.title = `发现新版本 v${info.remoteVersion} (当前 v${info.localVersion})，点击查看或下载`;
    }
    if (githubUpdateText) {
      githubUpdateText.textContent = `🎉 发现新版本 v${info.remoteVersion} (当前 v${info.localVersion})`;
      githubUpdateText.title = info.notes || `GitHub 最新版本 v${info.remoteVersion}`;
    }
    if (githubUpdateBanner) githubUpdateBanner.classList.remove('hidden');
  }

  async function checkForGithubUpdate(manual = false) {
    const localVersion = getLocalVersion();
    if (manual) setStatus(`🔄 正在连接 GitHub 检查更新 (当前 v${localVersion})...`);
    try {
      let remoteVersion = '';
      let releaseUrl = `https://github.com/${GITHUB_REPO}/releases/latest`;
      let downloadUrl = '';
      let notes = '';

      try {
        const manifestRes = await fetchWithTimeout(`https://raw.githubusercontent.com/${GITHUB_REPO}/main/${REMOTE_MANIFEST_PATH}?t=${Date.now()}`, {}, 10000);
        if (manifestRes.ok) {
          const manifestData = await manifestRes.json();
          if (manifestData && manifestData.version) {
            remoteVersion = String(manifestData.version).replace(/^v/i, '').trim();
          }
        }
      } catch (_) {}

      try {
        const relRes = await fetchWithTimeout(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
          headers: { 'Accept': 'application/vnd.github+json' }
        }, 10000);
        if (relRes.ok) {
          const relData = await relRes.json();
          const tagVer = String(relData.tag_name || relData.name || '').replace(/^v/i, '').trim();
          if (tagVer && (!remoteVersion || compareVersions(tagVer, remoteVersion) >= 0)) {
            remoteVersion = tagVer;
          }
          if (relData.html_url) releaseUrl = relData.html_url;
          if (relData.body) notes = String(relData.body).slice(0, 400);
          if (Array.isArray(relData.assets)) {
            const matchedAsset = relData.assets.find(a => a && typeof a.name === 'string' && a.name.includes('batch-pro') && a.name.endsWith('.zip'))
              || relData.assets.find(a => a && typeof a.name === 'string' && a.name.endsWith('.zip'));
            if (matchedAsset && matchedAsset.browser_download_url) {
              downloadUrl = matchedAsset.browser_download_url;
            }
          }
        }
      } catch (_) {}

      if (!remoteVersion) {
        if (manual) setStatus('⚠️ 无法连接 GitHub 获取版本信息，请检查网络或稍后重试', 'error');
        return null;
      }

      if (!downloadUrl) {
        downloadUrl = `https://github.com/${GITHUB_REPO}/releases/latest/download/elevenlabs-batch-pro-v${remoteVersion}.zip`;
      }

      const hasUpdate = compareVersions(remoteVersion, localVersion) > 0;
      const info = { hasUpdate, localVersion, remoteVersion, releaseUrl, downloadUrl, notes, checkedAt: Date.now() };
      chrome.storage.local.set({ github_update_cache: info });
      renderGithubUpdateBanner(info);

      if (manual) {
        if (hasUpdate) {
          setStatus(`🎉 发现新版本 v${remoteVersion}！请点击上方绿色「⬇️ 一键下载更新包」升级`);
        } else {
          setStatus(`✅ 当前已是最新版本 (v${localVersion})`);
        }
      }
      return info;
    } catch (err) {
      if (manual) setStatus(`⚠️ 检查更新失败：${err.message || '网络异常'}`, 'error');
      return null;
    }
  }

  if (checkUpdateBtn) {
    checkUpdateBtn.addEventListener('click', () => checkForGithubUpdate(true));
  }
  if (dismissUpdateBtn && githubUpdateBanner) {
    dismissUpdateBtn.addEventListener('click', () => {
      githubUpdateBanner.classList.add('hidden');
      if (latestUpdateInfo && latestUpdateInfo.remoteVersion) {
        chrome.storage.local.set({ dismissed_update_version: latestUpdateInfo.remoteVersion });
      }
    });
  }
  if (openGithubReleaseBtn) {
    openGithubReleaseBtn.addEventListener('click', () => {
      const targetUrl = (latestUpdateInfo && latestUpdateInfo.releaseUrl) || `https://github.com/${GITHUB_REPO}/releases/latest`;
      if (chrome.tabs && typeof chrome.tabs.create === 'function') {
        chrome.tabs.create({ url: targetUrl });
      } else {
        window.open(targetUrl, '_blank');
      }
    });
  }
  if (downloadUpdateBtn) {
    downloadUpdateBtn.addEventListener('click', () => {
      const ver = (latestUpdateInfo && latestUpdateInfo.remoteVersion) || CURRENT_EXT_VERSION;
      const targetUrl = (latestUpdateInfo && latestUpdateInfo.downloadUrl) || `https://github.com/${GITHUB_REPO}/releases/latest/download/${DEFAULT_ZIP_NAME}`;
      const filename = `ElevenLabs_Pro/插件更新包/elevenlabs-batch-pro-v${ver}.zip`;
      if (chrome.downloads && typeof chrome.downloads.download === 'function') {
        chrome.downloads.download({ url: targetUrl, filename, saveAs: false, conflictAction: 'uniquify' }, (downloadId) => {
          if (chrome.runtime && chrome.runtime.lastError || !downloadId) {
            if (chrome.tabs && typeof chrome.tabs.create === 'function') chrome.tabs.create({ url: targetUrl });
            else window.open(targetUrl, '_blank');
            return;
          }
          setStatus(`⬇️ 正在下载更新包 v${ver}！下载完成后解压覆盖原插件文件夹，在扩展页面点刷新即可`);
        });
      } else {
        window.open(targetUrl, '_blank');
      }
    });
  }
  if (autoCheckUpdateEl) {
    autoCheckUpdateEl.addEventListener('change', () => {
      chrome.storage.local.set({ auto_check_github_update: autoCheckUpdateEl.checked });
      if (autoCheckUpdateEl.checked) checkForGithubUpdate(true);
    });
  }

  chrome.storage.local.get(['audio_effects_config', 'audio_effects_catalog_cache', 'auto_check_github_update', 'github_update_cache', 'dismissed_update_version'], (res) => {
    if (res && res.audio_effects_catalog_cache && res.audio_effects_catalog_cache.data) {
      const d = res.audio_effects_catalog_cache.data;
      mergeCatalogOptions(audioEffectEnvEl, d.environments, 'environment_id');
      mergeCatalogOptions(audioEffectFilterEl, d.filter_presets, 'filter_preset_id');
      mergeCatalogOptions(audioEffectNoiseEl, d.background_noises, 'background_noise_id');
    }
    if (res && res.audio_effects_config) {
      const cfg = res.audio_effects_config;
      if (audioEffectEnvEl && cfg.environment_id !== undefined) audioEffectEnvEl.value = cfg.environment_id;
      if (audioEffectFilterEl && cfg.filter_preset_id !== undefined) audioEffectFilterEl.value = cfg.filter_preset_id;
      if (audioEffectNoiseEl && cfg.background_noise_id !== undefined) audioEffectNoiseEl.value = cfg.background_noise_id;
      if (audioEffectSendLevelEl && cfg.send_level !== undefined) audioEffectSendLevelEl.value = String(cfg.send_level);
      if (audioEffectDistanceEl && cfg.distance !== undefined) audioEffectDistanceEl.value = String(cfg.distance);
      if ((cfg.filter_preset_id || cfg.background_noise_id) && moreAudioEffectsPanel) {
        moreAudioEffectsPanel.classList.remove('hidden');
      }
    }
    updateAudioEffectsUI();

    const autoCheck = res && res.auto_check_github_update !== undefined ? Boolean(res.auto_check_github_update) : true;
    if (autoCheckUpdateEl) autoCheckUpdateEl.checked = autoCheck;

    const hasRealExtensionRuntime = Boolean(typeof chrome !== 'undefined' && chrome.runtime && typeof chrome.runtime.getManifest === 'function');
    if (autoCheck && hasRealExtensionRuntime) {
      const cached = res && res.github_update_cache;
      const localVer = getLocalVersion();
      if (cached && cached.remoteVersion && (Date.now() - (cached.checkedAt || 0) < 1800000)) {
        const hasUpdate = compareVersions(cached.remoteVersion, localVer) > 0;
        if (hasUpdate && res.dismissed_update_version !== cached.remoteVersion) {
          renderGithubUpdateBanner({ ...cached, localVersion: localVer, hasUpdate: true });
        }
      } else {
        setTimeout(() => checkForGithubUpdate(false), 1200);
      }
    }
  });
  window.__checkForGithubUpdate = checkForGithubUpdate;

  // ==========================================
  // 🔁 14. 跨 API 账号一键复制/同步音色（支持免费号 Voice Design 与付费号原声克隆 v8.0）
  // ==========================================
  const syncVoicesBtn = document.getElementById('syncVoicesBtn');
  const voiceSyncModal = document.getElementById('voiceSyncModal');
  const closeVoiceSyncBtn = document.getElementById('closeVoiceSyncBtn');
  const cancelVoiceSyncBtn = document.getElementById('cancelVoiceSyncBtn');
  const voiceSyncSummary = document.getElementById('voiceSyncSummary');
  const voiceSyncTargetName = document.getElementById('voiceSyncTargetName');
  const voiceSyncModeSelect = document.getElementById('voiceSyncModeSelect');
  const voiceSyncPromptInput = document.getElementById('voiceSyncPromptInput');
  const voiceSyncAutoReplaceSlot = document.getElementById('voiceSyncAutoReplaceSlot');
  const voiceSyncAccountList = document.getElementById('voiceSyncAccountList');
  const voiceSyncStatus = document.getElementById('voiceSyncStatus');
  const startVoiceSyncBtn = document.getElementById('startVoiceSyncBtn');
  let voiceSyncRunning = false;

  function normalizeVoiceNameKey(name) {
    return String(name || '').trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function setVoiceSyncStatus(msg, type = 'normal') {
    if (!voiceSyncStatus) return;
    voiceSyncStatus.textContent = msg;
    voiceSyncStatus.classList.remove('error', 'success');
    if (type === 'error') voiceSyncStatus.classList.add('error');
    if (type === 'success') voiceSyncStatus.classList.add('success');
  }

  function inferVoiceDesignPrompt(voiceName, sourceMeta = null) {
    const rawDesc = sourceMeta && typeof sourceMeta.description === 'string' ? sourceMeta.description.trim() : '';
    if (rawDesc.length >= 24) return rawDesc.slice(0, 900);

    const n = String(voiceName || '').toLowerCase();
    const labels = (sourceMeta && sourceMeta.labels) || {};
    const traits = [];

    if (/女孩|少女|girl|young female/.test(n) || (labels.gender === 'female' && labels.age === 'young')) {
      traits.push('a soulful, expressive young female voice');
    } else if (/女|female|woman|lady|sister|mother/.test(n) || labels.gender === 'female') {
      if (/40|中年|middle/.test(n) || labels.age === 'middle_aged') traits.push('a warm, gentle, soothing middle-aged female voice');
      else if (/老|奶奶|old/.test(n) || labels.age === 'old') traits.push('a wise, warm, comforting older female voice');
      else traits.push('a warm, clear, expressive female voice');
    } else if (/青年|小伙|少年|boy|young male/.test(n) || (labels.gender === 'male' && labels.age === 'young')) {
      traits.push('a warm, emotional, resonant young male voice');
    } else if (/老|爷爷|长者|old|elder|father/.test(n) || labels.age === 'old') {
      traits.push('a deep, wise, reverent older male voice');
    } else {
      traits.push('a deep, warm, resonant and expressive male voice');
    }

    if (/南部|south|southern|gospel|福音/.test(n)) {
      traits.push('from the American South with heartfelt Gospel warmth');
    } else if (/英国|英音|british/.test(n) || /british/i.test(labels.accent || '')) {
      traits.push('with a clear, natural British accent');
    } else {
      traits.push('with a clear, natural American accent');
    }

    if (/唱|歌|sing|vocal|melodic/.test(n)) {
      traits.push('featuring a powerful, emotional singing style, rich vibrato, sustained melodic notes, and soulful resonance');
    } else if (/祈祷|祷告|牧师|神父|prayer|sermon|reverent/.test(n)) {
      traits.push('with a reverent, comforting, spiritual prayer and storytelling delivery and gentle pacing');
    } else if (/温柔|治愈|gentle|soft|calm|哄睡|电台/.test(n)) {
      traits.push('with a soft, tender, soothing, and empathetic conversational tone');
    } else if (/深沉|磁性|deep|baritone|marcus|电影|解说/.test(n)) {
      traits.push('with rich baritone depth, crisp articulation, and authoritative narrative presence');
    } else {
      traits.push('with natural emotional depth, clear pronunciation, and engaging delivery');
    }

    return `A studio-quality recording of ${traits.join(', ')}.`;
  }

  function getSelectedVoiceDisplayInfo() {
    ensureVoiceFamilies();
    const sel = selectedVoiceId();
    const family = state.voiceFamilies.get(sel) || [...state.voiceFamilies.values()].find(f => f.voiceIds.has(sel));
    if (family) {
      const firstSourceEntry = family.byKey.entries().next().value;
      const sourceKey = firstSourceEntry ? firstSourceEntry[0] : '';
      const sourceVoice = firstSourceEntry && firstSourceEntry[1] ? firstSourceEntry[1][0] : null;
      return {
        name: family.name,
        category: family.category,
        sourceKey,
        sourceVoiceId: sourceVoice ? sourceVoice.voice_id : (family.voiceIds.values().next().value || ''),
        byKey: family.byKey
      };
    }
    const catEntry = state.voiceCatalog.get(sel);
    if (catEntry) {
      const firstSrc = catEntry.sources.entries().next().value;
      return {
        name: catEntry.name || sel,
        category: catEntry.category || 'personal',
        sourceKey: firstSrc ? firstSrc[0] : state.currentKey,
        sourceVoiceId: catEntry.voice_id,
        byKey: new Map(Array.from(catEntry.sources.entries(), ([k, v]) => [k, [v]]))
      };
    }
    return {
      name: '',
      category: 'personal',
      sourceKey: state.currentKey || (getPoolKeys()[0] && getPoolKeys()[0].key) || '',
      sourceVoiceId: sel || '',
      byKey: new Map()
    };
  }

  function analyzeVoiceSyncTargets(targetName) {
    const cleanTargetKey = normalizeVoiceNameKey(targetName);
    const items = getPoolKeys();
    const rows = items.map((item, idx) => {
      const lib = state.voiceLibraries.get(item.key);
      const voices = (lib && Array.isArray(lib.voices)) ? lib.voices : [];
      const matched = cleanTargetKey
        ? voices.find(v => v && v.category !== 'premade' && normalizeVoiceNameKey(v.name) === cleanTargetKey)
          || voices.find(v => v && normalizeVoiceNameKey(v.name) === cleanTargetKey)
        : null;
      const customVoices = voices.filter(v => v && v.category && v.category !== 'premade');
      return {
        item,
        index: idx + 1,
        alias: item.alias || `账号 ${idx + 1}`,
        hasVoice: Boolean(matched),
        matchedVoice: matched || null,
        customVoices,
        libraryLoaded: Boolean(lib && Array.isArray(lib.voices))
      };
    });
    const hasCount = rows.filter(r => r.hasVoice).length;
    const missingCount = rows.length - hasCount;
    return { rows, total: rows.length, hasCount, missingCount };
  }

  function renderVoiceSyncAccountList(statusOverrides = new Map()) {
    if (!voiceSyncAccountList) return;
    const targetName = voiceSyncTargetName ? voiceSyncTargetName.value.trim() : '';
    const { rows, total, hasCount, missingCount } = analyzeVoiceSyncTargets(targetName);

    if (voiceSyncSummary) {
      voiceSyncSummary.textContent = targetName
        ? `目标音色「${targetName}」：共 ${total} 个 API 账号 · ✅ 已有同名音色 ${hasCount} 个 · ⏳ 待同步创建 ${missingCount} 个`
        : `当前共 ${total} 个 API 账号 · 请先输入或选择要统一同步的音色名称`;
    }
    if (startVoiceSyncBtn && !voiceSyncRunning) {
      startVoiceSyncBtn.textContent = missingCount > 0
        ? `🚀 一键同步到缺失此音色的 API 账号 (${missingCount})`
        : `✅ 全部账号均已拥有此音色 (可点击重新核验)`;
      startVoiceSyncBtn.disabled = total === 0 || !targetName;
    }

    voiceSyncAccountList.innerHTML = '';
    if (rows.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'voice-cleanup-group-title normal';
      empty.textContent = '⚠️ 尚未添加 API Key，请先在主界面或设置中导入 API Key。';
      voiceSyncAccountList.appendChild(empty);
      return;
    }

    rows.forEach((r) => {
      const row = document.createElement('div');
      row.className = 'voice-cleanup-item';
      const overrideText = statusOverrides.get(r.item.key);

      const left = document.createElement('div');
      left.className = 'voice-cleanup-left';

      const badge = document.createElement('span');
      if (overrideText) {
        badge.className = `voice-cleanup-badge ${overrideText.startsWith('✅') ? 'keep' : overrideText.startsWith('❌') ? 'dup' : 'cat'}`;
        badge.textContent = overrideText;
      } else if (r.hasVoice) {
        badge.className = 'voice-cleanup-badge keep';
        badge.textContent = `✅ 已有同名 (ID: ...${String(r.matchedVoice.voice_id || '').slice(-5)})`;
      } else {
        badge.className = 'voice-cleanup-badge dup';
        badge.textContent = `⏳ 待同步 (已用槽位: ${r.customVoices.length})`;
      }

      const nameSpan = document.createElement('span');
      nameSpan.className = 'voice-cleanup-name';
      nameSpan.textContent = `${r.alias} (••••${String(r.item.key || '').slice(-4)})`;

      left.appendChild(badge);
      left.appendChild(nameSpan);
      row.appendChild(left);
      voiceSyncAccountList.appendChild(row);
    });
  }

  async function openVoiceSyncModal() {
    if (!voiceSyncModal) return;
    const info = getSelectedVoiceDisplayInfo();
    if (voiceSyncTargetName) {
      const cleanName = String(info.name || '').replace(/^★\s*/, '').trim();
      if (cleanName && !cleanName.includes('请先配置') && !cleanName.includes('加载')) {
        voiceSyncTargetName.value = cleanName;
      } else if (!voiceSyncTargetName.value.trim()) {
        voiceSyncTargetName.value = '美国南部小女孩深情唱歌';
      }
    }

    const currentName = voiceSyncTargetName ? voiceSyncTargetName.value.trim() : '';
    if (voiceSyncPromptInput) {
      voiceSyncPromptInput.value = inferVoiceDesignPrompt(currentName);
    }

    renderVoiceSyncAccountList();
    voiceSyncModal.classList.remove('hidden');

    // 如果选中了某个具体的源声音，尝试异步拉取其详细 description / labels 进一步丰富提示词
    if (info.sourceKey && info.sourceVoiceId && /^[A-Za-z0-9_-]{10,}$/.test(info.sourceVoiceId)) {
      try {
        const res = await fetchWithTimeout(`https://api.elevenlabs.io/v1/voices/${encodeURIComponent(info.sourceVoiceId)}`, {
          headers: { 'xi-api-key': info.sourceKey }
        }, 8000);
        if (res.ok) {
          const meta = await res.json();
          state.lastSyncedSourceVoiceMeta = { ...meta, sourceKey: info.sourceKey };
          if (voiceSyncPromptInput && (!voiceSyncPromptInput.dataset.userEdited)) {
            voiceSyncPromptInput.value = inferVoiceDesignPrompt(currentName || meta.name, meta);
          }
        }
      } catch (_) {}
    }
  }

  function closeVoiceSyncModal() {
    if (voiceSyncRunning) return;
    if (voiceSyncModal) voiceSyncModal.classList.add('hidden');
  }

  async function createVoiceViaDesignApi(apiKey, voiceName, voicePrompt) {
    const cleanPrompt = String(voicePrompt || '').trim().length >= 20
      ? String(voicePrompt).trim().slice(0, 950)
      : inferVoiceDesignPrompt(voiceName);
    const previewSampleText = 'Hello, thank you for listening to my voice! I am speaking clearly and expressively so you can hear the natural warmth, emotional depth, and smooth rhythm of this voice across different sentences.';

    let generatedVoiceId = '';
    const designEndpoints = [
      'https://api.elevenlabs.io/v1/text-to-voice/design',
      'https://api.elevenlabs.io/v1/text-to-voice/create-previews'
    ];
    let lastPreviewErr = null;
    for (const ep of designEndpoints) {
      try {
        const res = await fetchWithTimeout(ep, {
          method: 'POST',
          headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            voice_description: cleanPrompt,
            text: previewSampleText
          })
        }, 45000);
        if (res.ok) {
          const data = await res.json();
          const firstPreview = Array.isArray(data && data.previews) ? data.previews[0] : null;
          generatedVoiceId = (firstPreview && firstPreview.generated_voice_id) || (data && data.generated_voice_id) || '';
          if (generatedVoiceId) break;
        } else {
          lastPreviewErr = await createApiError(res, '声音设计预览生成失败');
          if (res.status === 401 || res.status === 403) break;
        }
      } catch (e) {
        lastPreviewErr = e;
      }
    }

    if (!generatedVoiceId) {
      throw lastPreviewErr || new Error('未能从 Voice Design 接口获取到 generated_voice_id');
    }

    const createEndpoints = [
      'https://api.elevenlabs.io/v1/text-to-voice',
      'https://api.elevenlabs.io/v1/text-to-voice/create-voice-from-preview'
    ];
    let lastSaveErr = null;
    for (const ep of createEndpoints) {
      try {
        const res = await fetchWithTimeout(ep, {
          method: 'POST',
          headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            voice_name: voiceName,
            voice_description: cleanPrompt,
            generated_voice_id: generatedVoiceId
          })
        }, 30000);
        if (res.ok) {
          const data = await res.json();
          if (data && data.voice_id) {
            return { voice_id: data.voice_id, name: voiceName, category: 'generated', is_owner: true, method: 'Voice Design (免费版兼容)' };
          }
        } else {
          lastSaveErr = await createApiError(res, '保存设计的音色失败');
          if (res.status !== 404 && res.status !== 405) break;
        }
      } catch (e) {
        lastSaveErr = e;
      }
    }
    throw lastSaveErr || new Error('保存音色失败');
  }

  async function fetchSourceVoiceSampleBlob(sourceMeta) {
    if (!sourceMeta) return null;
    if (sourceMeta.cachedBlob) return sourceMeta.cachedBlob;
    const key = sourceMeta.sourceKey || state.currentKey;
    if (sourceMeta.samples && Array.isArray(sourceMeta.samples) && sourceMeta.samples[0] && sourceMeta.samples[0].sample_id && key) {
      try {
        const sRes = await fetchWithTimeout(`https://api.elevenlabs.io/v1/voices/${encodeURIComponent(sourceMeta.voice_id)}/samples/${encodeURIComponent(sourceMeta.samples[0].sample_id)}/audio`, {
          headers: { 'xi-api-key': key }
        }, 15000);
        if (sRes.ok) {
          sourceMeta.cachedBlob = await sRes.blob();
          return sourceMeta.cachedBlob;
        }
      } catch (_) {}
    }
    if (sourceMeta.preview_url) {
      try {
        const pRes = await fetchWithTimeout(sourceMeta.preview_url, {}, 15000);
        if (pRes.ok) {
          sourceMeta.cachedBlob = await pRes.blob();
          return sourceMeta.cachedBlob;
        }
      } catch (_) {}
    }
    return null;
  }

  async function renameExistingVoiceToTarget(apiKey, existingVoice, targetName) {
    const voiceId = existingVoice && existingVoice.voice_id;
    if (!voiceId) throw new Error('未找到可改名的现有自定义音色');
    try {
      const fd = new FormData();
      fd.append('name', targetName);
      const res = await fetchWithTimeout(`https://api.elevenlabs.io/v1/voices/${encodeURIComponent(voiceId)}/edit`, {
        method: 'POST',
        headers: { 'xi-api-key': apiKey },
        body: fd
      }, 15000);
      if (res.ok) {
        return { voice_id: voiceId, name: targetName, category: existingVoice.category || 'generated', is_owner: true, method: '免费版云端改名合并' };
      }
    } catch (_) {}
    return { voice_id: voiceId, name: targetName, category: existingVoice.category || 'generated', is_owner: true, method: '免费版现有音色同名合并' };
  }

  async function syncVoiceToSingleAccount(targetKey, targetName, voicePrompt, mode, autoReplaceSlot, sourceMeta, existingCustomVoices = []) {
    const firstExistingCustom = Array.isArray(existingCustomVoices)
      ? existingCustomVoices.find(v => v && v.voice_id && v.category !== 'premade')
      : null;

    if (mode === 'rename' && firstExistingCustom) {
      return await renameExistingVoiceToTarget(targetKey, firstExistingCustom, targetName);
    }

    const quotaInfo = state.quotaListCache[targetKey];
    const isKnownLowQuota = Boolean(quotaInfo && (quotaInfo.quotaState === 'quota' || (Number.isFinite(quotaInfo.left) && quotaInfo.left < 100)));
    if (isKnownLowQuota && firstExistingCustom && mode !== 'clone') {
      return await renameExistingVoiceToTarget(targetKey, firstExistingCustom, targetName);
    }

    const attemptSyncOnce = async () => {
      // 阶段 1：如果是公开共享库声音且非强制 design，优先尝试公开库添加
      if (mode !== 'design' && sourceMeta && sourceMeta.sharing && sourceMeta.sharing.public_owner_id && (sourceMeta.sharing.original_voice_id || sourceMeta.voice_id)) {
        const pubOwner = sourceMeta.sharing.public_owner_id;
        const origId = sourceMeta.sharing.original_voice_id || sourceMeta.voice_id;
        const addRes = await fetchWithTimeout(`https://api.elevenlabs.io/v1/voices/add/${encodeURIComponent(pubOwner)}/${encodeURIComponent(origId)}`, {
          method: 'POST',
          headers: { 'xi-api-key': targetKey, 'Content-Type': 'application/json' },
          body: JSON.stringify({ new_name: targetName })
        }, 20000);
        if (addRes.ok) {
          const addData = await addRes.json();
          if (addData && addData.voice_id) {
            return { voice_id: addData.voice_id, name: targetName, category: 'professional', is_owner: true, method: '共享库添加' };
          }
        }
      }

      // 阶段 2：如果是 clone 或 auto 模式且存在源音频样本，尝试通过 Instant Voice Cloning (/v1/voices/add) 克隆
      if (mode === 'clone' || mode === 'auto') {
        const sampleBlob = await fetchSourceVoiceSampleBlob(sourceMeta);
        if (sampleBlob) {
          const fd = new FormData();
          fd.append('name', targetName);
          fd.append('description', String(voicePrompt || '').slice(0, 500));
          fd.append('files', sampleBlob, 'voice_sample.mp3');
          const ivcRes = await fetchWithTimeout('https://api.elevenlabs.io/v1/voices/add', {
            method: 'POST',
            headers: { 'xi-api-key': targetKey },
            body: fd
          }, 30000);
          if (ivcRes.ok) {
            const ivcData = await ivcRes.json();
            if (ivcData && ivcData.voice_id) {
              return { voice_id: ivcData.voice_id, name: targetName, category: 'cloned', is_owner: true, method: '原声样本克隆' };
            }
          } else if (mode === 'clone') {
            throw await createApiError(ivcRes, '原声克隆失败（免费账号不支持 IVC，请切换为「智能自动兼容」或「免费版极速改名合并」）');
          }
        } else if (mode === 'clone') {
          throw new Error('未获取到源音色音频样本，请切换为「智能自动兼容」或「免费版极速改名合并」');
        }
      }

      // 如果该账号已知 0 积分且没有任何现有自定义音色，直接快速跳过，避免在无积分账号上反复请求 Voice Design 预览
      if (quotaInfo && (quotaInfo.quotaState === 'quota' || (Number.isFinite(quotaInfo.left) && quotaInfo.left <= 0))) {
        throw new Error('该账号剩余积分为 0，已自动跳过新建预览');
      }

      // 阶段 3：免费版账号完美兼容 —— 使用官方 Voice Design API (/v1/text-to-voice) 创建同名自定义音色
      return await createVoiceViaDesignApi(targetKey, targetName, voicePrompt);
    };

    try {
      return await attemptSyncOnce();
    } catch (firstErr) {
      const errMsg = String(firstErr && firstErr.message || '');
      const isStrictSlotLimitErr = /voice_limit_reached|maximum number of custom voices|too many voices|custom voice limit|槽位已满/i.test(errMsg);
      if (autoReplaceSlot && isStrictSlotLimitErr) {
        const lib = state.voiceLibraries.get(targetKey);
        const currentVoices = (lib && Array.isArray(lib.voices)) ? lib.voices : existingCustomVoices;
        const removable = currentVoices.find(v => v && v.voice_id && v.category !== 'premade' && normalizeVoiceNameKey(v.name) !== normalizeVoiceNameKey(targetName));
        if (removable) {
          const delRes = await fetchWithTimeout(`https://api.elevenlabs.io/v1/voices/${encodeURIComponent(removable.voice_id)}`, {
            method: 'DELETE',
            headers: { 'xi-api-key': targetKey }
          }, 12000);
          if (delRes.ok || delRes.status === 404) {
            return await attemptSyncOnce();
          }
        }
      }
      // 免费版兜底绝招：如果新建失败（例如槽位已满 3/3、积分不足以生成预览、或权限限制），且该账号已有现成的自定义音色，则直接将该现有自定义音色改名合并为目标名称（0 积分、不删音色、100% 免费可用）
      if (firstExistingCustom && mode !== 'clone') {
        return await renameExistingVoiceToTarget(targetKey, firstExistingCustom, targetName);
      }
      throw firstErr;
    }
  }

  async function executeVoiceSync() {
    if (voiceSyncRunning || state.batchRunning) return;
    const targetName = voiceSyncTargetName ? voiceSyncTargetName.value.trim() : '';
    if (!targetName) {
      return setVoiceSyncStatus('⚠️ 请先填写要统一同步的目标音色名称', 'error');
    }
    const voicePrompt = voiceSyncPromptInput ? voiceSyncPromptInput.value.trim() : '';
    if (voicePrompt.length < 20) {
      return setVoiceSyncStatus('⚠️ 音色特征描述提示词至少需要 20 个字符（可点击上方快捷模板自动填入）', 'error');
    }
    const mode = voiceSyncModeSelect ? voiceSyncModeSelect.value : 'auto';
    const autoReplaceSlot = Boolean(voiceSyncAutoReplaceSlot && voiceSyncAutoReplaceSlot.checked);

    const { rows } = analyzeVoiceSyncTargets(targetName);
    if (rows.length === 0) {
      return setVoiceSyncStatus('⚠️ 请先添加至少一个 API Key', 'error');
    }

    voiceSyncRunning = true;
    if (startVoiceSyncBtn) startVoiceSyncBtn.disabled = true;
    const statusMap = new Map();
    let syncedCount = 0;
    let skippedCount = 0;
    let failedCount = 0;

    try {
      for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        const key = r.item.key;
        // 如果该账号尚未加载过声音库，先实时拉取一次确认是否已有同名声音
        if (!r.libraryLoaded) {
          statusMap.set(key, '🔍 检查声音库...');
          renderVoiceSyncAccountList(statusMap);
          try { await getVoiceLibrary(key, true); } catch (_) {}
        }
        const latestLib = state.voiceLibraries.get(key);
        const latestVoices = (latestLib && Array.isArray(latestLib.voices)) ? latestLib.voices : [];
        const existingSame = latestVoices.find(v => v && normalizeVoiceNameKey(v.name) === normalizeVoiceNameKey(targetName));
        if (existingSame) {
          skippedCount++;
          statusMap.set(key, `✅ 已有同名 (ID: ...${String(existingSame.voice_id).slice(-5)})`);
          renderVoiceSyncAccountList(statusMap);
          continue;
        }

        statusMap.set(key, '⏳ 正在创建并同步音色...');
        renderVoiceSyncAccountList(statusMap);
        setVoiceSyncStatus(`⏳ 正在为 [${r.alias}] (${i + 1}/${rows.length}) 同步音色「${targetName}」...`);

        try {
          const existingCustomList = latestVoices.filter(v => v && v.voice_id && v.category !== 'premade');
          const created = await syncVoiceToSingleAccount(
            key,
            targetName,
            voicePrompt,
            mode,
            autoReplaceSlot,
            state.lastSyncedSourceVoiceMeta || null,
            existingCustomList
          );
          const nextVoices = [
            ...latestVoices.filter(v => v && v.voice_id !== created.voice_id && normalizeVoiceNameKey(v.name) !== normalizeVoiceNameKey(targetName)),
            { voice_id: created.voice_id, name: targetName, category: created.category || 'generated', is_owner: true }
          ];
          setVoiceLibrary(key, {
            ...(latestLib || {}),
            key,
            voices: nextVoices,
            ts: Date.now(),
            error: '',
            errorCode: '',
            errorMessage: ''
          });
          syncedCount++;
          statusMap.set(key, `✅ 同步成功 (${created.method} · ...${String(created.voice_id).slice(-5)})`);
        } catch (err) {
          failedCount++;
          const shortErr = String(err && err.message || '同步失败').slice(0, 38);
          statusMap.set(key, `❌ 失败: ${shortErr}`);
        }
        renderVoiceSyncAccountList(statusMap);
      }

      ensureVoiceFamilies();
      state.voiceAccessCache.clear();
      const nonVoiceSkips = state.generationSkips.values().filter(r => r && r.scope !== 'voice');
      state.generationSkips = new ElevenApiPool.GenerationSkips(nonVoiceSkips);
      scheduleQuotaSave();
      const targetFamilyId = 'own:' + encodeURIComponent(targetName);
      if (state.voiceFamilies.has(targetFamilyId)) {
        preferredVoice = targetFamilyId;
        if (ui.voice) ui.voice.value = targetFamilyId;
        const fam = state.voiceFamilies.get(targetFamilyId);
        chrome.storage.local.set({ xi_voice_family: targetFamilyId, xi_voice: fam ? [...fam.voiceIds][0] : '' });
      }
      renderVoiceLibraries();
      renderVoicePoolSummary();

      const summaryMsg = `🎉 音色「${targetName}」同步完成：新增同步 ${syncedCount} 个账号，已有跳过 ${skippedCount} 个${failedCount > 0 ? `，失败 ${failedCount} 个` : ''}！所有同名音色已自动合并到负载均衡池。`;
      setVoiceSyncStatus(summaryMsg, failedCount > 0 && syncedCount === 0 ? 'error' : 'success');
      setStatus(summaryMsg);
    } finally {
      voiceSyncRunning = false;
      renderVoiceSyncAccountList(statusMap);
    }
  }

  if (syncVoicesBtn) syncVoicesBtn.addEventListener('click', openVoiceSyncModal);
  if (closeVoiceSyncBtn) closeVoiceSyncBtn.addEventListener('click', closeVoiceSyncModal);
  if (cancelVoiceSyncBtn) cancelVoiceSyncBtn.addEventListener('click', closeVoiceSyncModal);
  if (voiceSyncModal) {
    voiceSyncModal.addEventListener('click', (e) => {
      if (e.target === voiceSyncModal) closeVoiceSyncModal();
    });
    voiceSyncModal.querySelectorAll('.voice-sync-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        if (voiceSyncTargetName && chip.dataset.name) {
          voiceSyncTargetName.value = chip.dataset.name;
        }
        if (voiceSyncPromptInput && chip.dataset.prompt) {
          voiceSyncPromptInput.value = chip.dataset.prompt;
          voiceSyncPromptInput.dataset.userEdited = 'true';
        }
        renderVoiceSyncAccountList();
      });
    });
  }
  if (voiceSyncTargetName) {
    voiceSyncTargetName.addEventListener('input', () => {
      if (voiceSyncPromptInput && !voiceSyncPromptInput.dataset.userEdited) {
        voiceSyncPromptInput.value = inferVoiceDesignPrompt(voiceSyncTargetName.value);
      }
      renderVoiceSyncAccountList();
    });
  }
  if (voiceSyncPromptInput) {
    voiceSyncPromptInput.addEventListener('input', () => {
      voiceSyncPromptInput.dataset.userEdited = 'true';
    });
  }
  if (startVoiceSyncBtn) {
    startVoiceSyncBtn.addEventListener('click', executeVoiceSync);
  }

});
