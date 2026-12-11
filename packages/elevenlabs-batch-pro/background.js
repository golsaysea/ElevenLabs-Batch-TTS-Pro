let isCreating = false;

const EDGE_TTS_CHROMIUM_MAJOR = '143';
const EDGE_TTS_UA = `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${EDGE_TTS_CHROMIUM_MAJOR}.0.0.0 Safari/537.36 Edg/${EDGE_TTS_CHROMIUM_MAJOR}.0.0.0`;
const EDGE_TTS_RULE_WS = 9101;
const EDGE_TTS_RULE_VOICES = 9102;

function generateEdgeMuid() {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

async function installEdgeTtsDnrRules() {
  if (!chrome?.declarativeNetRequest?.updateSessionRules) return { ok: false, skipped: true };
  const muid = generateEdgeMuid();
  await chrome.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [EDGE_TTS_RULE_WS, EDGE_TTS_RULE_VOICES],
    addRules: [
      {
        id: EDGE_TTS_RULE_WS,
        priority: 1,
        action: {
          type: 'modifyHeaders',
          requestHeaders: [
            { header: 'Origin', operation: 'set', value: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold' },
            { header: 'User-Agent', operation: 'set', value: EDGE_TTS_UA },
            { header: 'Pragma', operation: 'set', value: 'no-cache' },
            { header: 'Cache-Control', operation: 'set', value: 'no-cache' },
            { header: 'Cookie', operation: 'set', value: `muid=${muid};` }
          ]
        },
        condition: {
          urlFilter: '||speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1',
          resourceTypes: ['websocket']
        }
      },
      {
        id: EDGE_TTS_RULE_VOICES,
        priority: 1,
        action: {
          type: 'modifyHeaders',
          requestHeaders: [
            { header: 'User-Agent', operation: 'set', value: EDGE_TTS_UA }
          ]
        },
        condition: {
          urlFilter: '||speech.platform.bing.com/consumer/speech/synthesize/readaloud/voices/list',
          resourceTypes: ['xmlhttprequest', 'other']
        }
      }
    ]
  });
  return { ok: true };
}

if (chrome?.runtime?.onInstalled?.addListener) {
  chrome.runtime.onInstalled.addListener(() => { installEdgeTtsDnrRules().catch(() => {}); });
}
if (chrome?.runtime?.onStartup?.addListener) {
  chrome.runtime.onStartup.addListener(() => { installEdgeTtsDnrRules().catch(() => {}); });
}
if (chrome?.runtime?.onMessage?.addListener) {
  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg && msg.type === 'ensureEdgeTtsRules') {
      installEdgeTtsDnrRules()
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ ok: false, error: err && err.message ? err.message : String(err) }));
      return true;
    }
  });
}

chrome.action.onClicked.addListener(async () => {
  // 如果正在创建中，阻止第二次点击，防止双开
  if (isCreating) return; 
  
  const popupUrl = chrome.runtime.getURL("popup.html");
  
  try {
    // 1. 获取所有 Popup 类型的窗口
    const windows = await chrome.windows.getAll({ populate: true, windowTypes: ['popup'] });
    
    // 只聚焦本扩展的窗口，让原版和负载均衡版可同时使用。
    const existingWin = windows.find(win => {
      return win.tabs && win.tabs.some(tab => tab.url === popupUrl);
    });

    if (existingWin) {
      // 3. 找到旧窗口：置顶、聚焦、高亮
      await chrome.windows.update(existingWin.id, { 
        focused: true,
        drawAttention: true
      });
    } else {
      // 4. 没找到：新建窗口
      isCreating = true;
      const displayInfo = await chrome.system.display.getInfo();
      const primaryDisplay = displayInfo.find(d => d.isPrimary) || displayInfo[0];
      
      // 设定窗口大小和位置（居中）
      const width = 1200;
      const height = 850;
      const left = Math.round(primaryDisplay.workArea.left + (primaryDisplay.workArea.width - width) / 2);
      const top = Math.round(primaryDisplay.workArea.top + (primaryDisplay.workArea.height - height) / 2);

      await chrome.windows.create({
        url: "popup.html",
        type: "popup",
        width: width,
        height: height,
        left: left,
        top: top
      });
      
      // 稍微延迟释放锁，防止极速连点
      setTimeout(() => { isCreating = false; }, 500);
    }
  } catch (e) {
    isCreating = false;
    console.error(e);
  }
});
