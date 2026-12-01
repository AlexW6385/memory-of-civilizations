// Bilingual interface: English by default, Chinese available.

const STRINGS = {
  en: {
    title: 'Memory of Civilizations',
    lede: 'A small planet of the civilizations of Earth, each where it stood.',
    loading: 'Preparing the world…',
    compiling: 'Lighting the halls…',
    'st-start': 'Starting the renderer', 'st-land': 'Shaping the land', 'st-build': 'Raising the buildings', 'st-plants': 'Planting', 'st-shaders': 'Preparing the light',
    'stale': 'The site has been updated: reload the page to keep exploring.', 'travelling': 'Travelling…', 'map-hint': 'Click a settlement for its card, then Go to travel there; click elsewhere on the map to go to that place. Night is shaded.',
    ready: 'Ready.',
    enter: 'Enter',
    resume: 'Continue',
    'controls-desktop': 'W A S D to walk · mouse to look · Shift to run · hold Space to fly, faster the longer · Space twice to cruise · M for the map · Esc to pause',
    'controls-touch': 'Left thumb to walk · drag to look · hold ↑ to fly; slide onto → to cruise',
    'ctl-k-mouse': 'Mouse', 'ctl-k-hold': 'Hold', 'ctl-k-clock': 'Clock', 'ctl-k-thumb': 'Left thumb', 'ctl-k-drag': 'Drag', 'ctl-k-holdup': 'Hold ↑', 'ctl-k-slide': 'Slide to →', 'ctl-k-corner': 'Corner map',
    'ctl-title': 'Controls', 'ctl-walk': 'Walk', 'ctl-look': 'Look (double-click to capture the mouse)', 'ctl-turn': 'Turn left / right', 'ctl-run': 'Run', 'ctl-fly': 'Fly, faster the longer you hold', 'ctl-cruise': 'Cruise', 'ctl-map': 'Map', 'ctl-random': 'Random city (also the map\'s button)', 'ctl-esc': 'Close panels, release the mouse', 'ctl-clock': 'Drag the corner slider to change the hour',
    'ctl-t-walk': 'Walk', 'ctl-t-look': 'Look around', 'ctl-t-fly': 'Fly', 'ctl-t-cruise': 'Cruise', 'ctl-t-map': 'Tap to open the map', 'ctl-k-btns': 'Map buttons', 'ctl-t-btns': 'Random city / Tour',
    random: 'Random city', tour: 'Tour', 'ctl-tour': 'Tour: a random city each time, a few steps forward and a flight once round the town; drag to look, Space pauses, R next, W or Esc to take over',
    'tour-keys': 'Space pause · R next · W walk from here', 'tour-paused': 'Paused · Space to go on',
    'tour-touch': 'Tap to pause · ⏭ next city · left thumb to walk from here', 'tour-paused-touch': 'Paused · tap to go on', 'tour-next': 'Next city',
    map: 'Map',
    settings: 'Settings',
    language: 'Language',
    quality: 'Picture quality',
    time: 'Time of day', 't-pause': 'Pause or run the time', 'mm-hide': 'Hide the small map', 'mm-show': 'Show the small map', 'map-open': 'Open the map (M)', 'go': 'Go', 'card-close': 'Close', 'card-fold': 'Fold the card', 'card-show': 'Show the map and the clock', 'sound-on': 'Sound on', 'sound-off': 'Mute',
    gaits: { still: 'Standing', walk: 'Walking', run: 'Running', fly: 'Flying', cruise: 'Cruising' }, 'fly-hold': 'Hold to fly', cruise: 'Cruise', 'above-ground': 'm up',
    periods: ['Night', 'Dawn', 'Morning', 'Midday', 'Afternoon', 'Dusk', 'Evening', 'Night'],
    'q-high': 'High', 'q-medium': 'Medium', 'q-low': 'Low',
    music: 'Music',
    sensitivity: 'Look sensitivity',
    'no-webgpu': 'WebGPU is not available in this browser, so the world runs on WebGL 2 and may be slower. Chrome, Edge and Safari 26 support WebGPU.',
    'no-gpu': 'This browser cannot draw the world: it needs WebGPU or WebGL 2. Try a recent Chrome, Edge, Firefox or Safari, with hardware acceleration on.',
    'travel-failed': 'Could not get there. Try again.',
    'lang-to': '中文',
    'hint-desk': 'Walk: W A S D (Shift to run) · Look: the mouse (double-click to capture it) · Map: M · Walk in through any doorway. Fly: hold Space.',
    'hint-touch': 'Walk: left thumb · Look: drag · Map: tap the corner map · Walk in through any doorway. Fly: hold ↑.',
    'error': 'The world could not be started: ',
    ld: { renderer: 'renderer', map: 'land map', plans: 'plans', start: 'starting', build: 'buildings', land: 'ground', world: 'buildings and ground', plants: 'plants', shaders: 'light and materials', merge: 'finishing' },
    you: 'You',
    districts: { nile: 'The Nile', greece: 'Greece', rome: 'Rome', byzantium: 'Byzantium', levant: 'The Levant', francia: 'Francia', tang: 'Tang China', heian: 'Heian Japan', india: 'India' },
  },
  zh: {
    title: '文明的记忆',
    lede: '一颗小小的星球，地球上的各个文明各在其位。',
    loading: '正在准备世界……',
    compiling: '正在点亮殿堂……',
    'st-start': '正在启动渲染器', 'st-land': '正在塑造地形', 'st-build': '正在建造建筑', 'st-plants': '正在种植植物', 'st-shaders': '正在准备光照',
    'stale': '网站已更新，请刷新页面后继续浏览。', 'travelling': '正在前往……', 'map-hint': '点击城市查看介绍，按“前往”即可到达；点击地图其他位置则前往该处。阴影部分为黑夜。',
    ready: '准备好了。',
    enter: '进入',
    resume: '继续',
    'controls-desktop': 'W A S D 行走 · 鼠标环顾 · Shift 奔跑 · 按住空格飞行，越按越快 · 双击空格巡航 · M 打开地图 · Esc 暂停',
    'controls-touch': '左手拇指行走 · 拖动环顾 · 按住 ↑ 飞行，滑到 → 巡航',
    'ctl-k-mouse': '鼠标', 'ctl-k-hold': '按住', 'ctl-k-clock': '时钟', 'ctl-k-thumb': '左手拇指', 'ctl-k-drag': '拖动', 'ctl-k-holdup': '按住 ↑', 'ctl-k-slide': '滑到 →', 'ctl-k-corner': '角落地图',
    'ctl-title': '操作', 'ctl-walk': '行走', 'ctl-look': '环顾（双击以捕获鼠标）', 'ctl-turn': '向左 / 向右转身', 'ctl-run': '奔跑', 'ctl-fly': '飞行，按得越久越快', 'ctl-cruise': '巡航', 'ctl-map': '地图', 'ctl-random': '随机城市（地图上也有按钮）', 'ctl-esc': '关闭面板，释放鼠标', 'ctl-clock': '拖动角落滑块调整时间',
    'ctl-t-walk': '行走', 'ctl-t-look': '环顾', 'ctl-t-fly': '飞行', 'ctl-t-cruise': '巡航', 'ctl-t-map': '点按打开地图', 'ctl-k-btns': '地图按钮', 'ctl-t-btns': '随机城市 / 游览',
    random: '随机城市', tour: '漫游', 'ctl-tour': '游览：每次随机一座城市，往前走几步，再绕城飞一圈；拖动环顾，空格暂停，R 下一座，W 或 Esc 接管',
    'tour-keys': '空格 暂停 · R 下一座 · W 从这里自己走', 'tour-paused': '已暂停 · 空格继续',
    'tour-touch': '轻点暂停 · ⏭ 下一座 · 左手拇指推摇杆从这里自己走', 'tour-paused-touch': '已暂停 · 轻点继续', 'tour-next': '下一座',
    map: '地图',
    settings: '设置',
    language: '语言',
    quality: '画质',
    time: '时间', 't-pause': '暂停或继续时间', 'mm-hide': '隐藏小地图', 'mm-show': '显示小地图', 'map-open': '打开地图（M）', 'go': '前往', 'card-close': '关闭', 'card-fold': '收起卡片', 'card-show': '展开地图和时间', 'sound-on': '打开声音', 'sound-off': '静音',
    gaits: { still: '站立', walk: '步行', run: '奔跑', fly: '飞行', cruise: '巡航' }, 'fly-hold': '按住飞行', cruise: '巡航', 'above-ground': '米高',
    periods: ['深夜', '黎明', '上午', '正午', '下午', '黄昏', '傍晚', '夜晚'],
    'q-high': '高', 'q-medium': '中', 'q-low': '低',
    music: '音乐',
    sensitivity: '视角灵敏度',
    'no-webgpu': '此浏览器不支持 WebGPU，世界将以 WebGL 2 运行，可能较慢。Chrome、Edge 和 Safari 26 均支持 WebGPU。',
    'no-gpu': '此浏览器无法绘制这个世界：需要 WebGPU 或 WebGL 2。请使用较新的 Chrome、Edge、Firefox 或 Safari，并开启硬件加速。',
    'travel-failed': '没能到达那里，请再试一次。',
    'lang-to': 'English',
    'hint-desk': '行走：W A S D（Shift 奔跑）· 环顾：鼠标（双击捕获鼠标）· 地图：M · 从任一门洞走进去 · 飞行：按住空格。',
    'hint-touch': '行走：左手拇指 · 环顾：拖动 · 地图：点按角落小地图 · 从任一门洞走进去 · 飞行：按住 ↑。',
    'error': '世界无法启动：',
    ld: { renderer: '渲染器', map: '地图', plans: '建筑数据', start: '启动', build: '建筑', land: '地形', world: '建筑与地形', plants: '植物', shaders: '光照与材质', merge: '收尾中' },
    you: '你',
    districts: { nile: '尼罗河', greece: '希腊', rome: '罗马', byzantium: '拜占庭', levant: '黎凡特', francia: '法兰西', tang: '唐', heian: '平安日本', india: '印度' },
  },
};

let lang = 'en';
const listeners = [];

export function initLang() {
  let saved = null;
  try { saved = localStorage.getItem('mp.lang'); } catch { /* storage unavailable */ }
  const q = new URLSearchParams(location.search).get('lang');
  lang = q || saved || 'en';
  if (!STRINGS[lang]) lang = 'en';
  apply();
}

export function setLang(l) {
  if (!STRINGS[l]) return;
  lang = l;
  try { localStorage.setItem('mp.lang', l); } catch { /* ignore */ }
  apply();
  for (const f of listeners) f(lang);
}

export const getLang = () => lang;
export const onLang = (f) => listeners.push(f);
export const t = (k) => STRINGS[lang][k] ?? STRINGS.en[k] ?? k;
/** Pick the current language from a {en, zh} object. */
export const tr = (o) => (o && (o[lang] ?? o.en)) || '';
/** A settlement's era ('16th c.', '5th c. BC') in the language shown. */
export const era = (e) => {
  if (lang !== 'zh' || !e) return e || '';
  const m = /^(\d+)\w*\s*c\.(\s*BC)?$/.exec(e.trim());
  return m ? `${m[2] ? '公元前 ' : ''}${m[1]} 世纪` : e;
};

function apply() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = t('title');
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll('[data-i18n-label]')) el.setAttribute('aria-label', t(el.dataset.i18nLabel));
  for (const el of document.querySelectorAll('[data-i18n-title]')) el.setAttribute('title', t(el.dataset.i18nTitle));
  for (const b of document.querySelectorAll('.lang-switch button')) b.classList.toggle('on', b.dataset.lang === lang);
}
