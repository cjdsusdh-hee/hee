(function () {
  const STORAGE_KEY = "habitChallenge_v1";

  const QUOTES = [
    "오늘의 작은 실천이 내일의 나를 만듭니다.",
    "완벽하지 않아도 괜찮아요. 꾸준함이 가장 큰 재능이에요.",
    "한 걸음씩이면 산도 넘습니다.",
    "시작이 반입니다. 지금 이 순간이 가장 좋은 타이밍이에요.",
    "어제의 나보다 조금만 나아지면 성공이에요.",
    "습관은 반복의 예술입니다. 오늘도 예술가가 되어 보아요.",
    "당신의 노력은 결코 거짓말을 하지 않아요.",
    "멈추지 않는 한 얼마나 천천히 가도 상관없어요.",
    "의지력보다 시스템이 중요해요. 오늘의 체크 한 번이 그 시스템이에요.",
    "작은 승리를 축하할 줄 아는 사람이 큰 목표도 이뤄요.",
    "오늘 하루, 나 자신에게 친절한 선택을 해 보아요.",
    "결과는 시간의 함수예요. 시간을 주면 꽃은 필 거예요.",
    "포기하고 싶을 때일수록 한 번 더 해보는 게 성장의 순간이에요.",
    "당신은 이미 충분히 용감해요. 여기까지 온 것만으로도요.",
    "습관은 빚과 같아요. 매일 조금씩 갚으면 가벼워져요.",
    "집중은 하루에 한 가지에 두세요. 그 한 가지가 쌓입니다.",
    "기록은 기억을 이겨요. 찍힌 하트가 당신의 증거예요.",
    "영감은 실행 중에 옵니다. 먼저 움직여 보아요.",
    "미래의 나는 지금의 내 선택을 응원하고 있어요.",
    "오늘의 당신은 어제보다 한 발 더 앞에 있어요.",
    "규칙적인 리듬이 마음에도 안정을 가져다줘요.",
    "실패는 데이터예요. 내일은 조금 다르게 조정하면 돼요.",
    "당신의 페이스가 정답이에요. 비교는 잠시 내려놓아요.",
    "좋은 습관은 삶의 이자를 줍니다. 복리로 불어나요.",
    "지금 이 문구를 읽는 것도 이미 좋은 하루의 시작이에요.",
    "체력이 아니라 의미로 버텨요. 의미는 매일 새로 쓸 수 있어요.",
    "한 번의 ‘했어’가 수백 번의 ‘해야지’보다 강해요.",
    "오늘 밤, 스스로에게 고마워할 만한 하루를 만들어 보아요.",
    "습관 챌린지는 자기 신뢰를 쌓는 가장 확실한 방법이에요.",
    "당신의 목표는 유효합니다. 기한은 다만 길잡이일 뿐이에요.",
  ];

  /** 도장 스티커 — 과일만 */
  const STICKERS = [
    { id: "cherry", char: "🍒", label: "체리" },
    { id: "strawberry", char: "🍓", label: "딸기" },
    { id: "apple_red", char: "🍎", label: "사과" },
    { id: "peach", char: "🍑", label: "복숭아" },
    { id: "orange", char: "🍊", label: "귤 · 오렌지" },
    { id: "mango", char: "🥭", label: "망고" },
    { id: "lemon", char: "🍋", label: "레몬" },
    { id: "banana", char: "🍌", label: "바나나" },
    { id: "pineapple", char: "🍍", label: "파인애플" },
    { id: "apple_green", char: "🍏", label: "풋사과" },
    { id: "kiwi", char: "🥝", label: "키위" },
    { id: "pear", char: "🍐", label: "배" },
    { id: "grapes", char: "🍇", label: "포도" },
    { id: "blueberry", char: "🫐", label: "블루베리" },
    { id: "melon", char: "🍈", label: "멜론" },
  ];

  const VALID_STICKER_IDS = new Set(STICKERS.map((s) => s.id));

  const DIARY_WEATHER = [
    { id: "sunny", char: "☀️", label: "맑음" },
    { id: "partly", char: "⛅", label: "조금 흐림" },
    { id: "cloudy", char: "☁️", label: "흐림" },
    { id: "rain", char: "🌧️", label: "비" },
    { id: "snow", char: "❄️", label: "눈" },
    { id: "storm", char: "⛈️", label: "눈·비" },
    { id: "wind", char: "💨", label: "바람" },
  ];

  const DIARY_MOODS = [
    { id: "great", char: "🤩", label: "최고" },
    { id: "happy", char: "😊", label: "좋음" },
    { id: "calm", char: "🙂", label: "보통" },
    { id: "tired", char: "😔", label: "피곤" },
    { id: "sad", char: "😢", label: "우울" },
    { id: "angry", char: "😤", label: "짜증" },
  ];

  const DIARY_WEATHER_BY_ID = Object.fromEntries(DIARY_WEATHER.map((x) => [x.id, x]));
  const DIARY_MOOD_BY_ID = Object.fromEntries(DIARY_MOODS.map((x) => [x.id, x]));

  /** 일기 손글씨 느낌 폰트 — Google Fonts · css는 font-family 한 덩어리 */
  const DIARY_FONTS = [
    { id: "nanum-pen", label: "나눔펜 (펜글씨)", css: "'Nanum Pen Script', 'Segoe Print', cursive" },
    { id: "gaegu", label: "개구체", css: "'Gaegu', cursive, system-ui" },
    { id: "dokdo", label: "독도체 (붓펜)", css: "'Dokdo', 'Nanum Pen Script', cursive" },
    { id: "hi-melody", label: "하이멜로디", css: "'Hi Melody', 'Nanum Pen Script', cursive" },
    { id: "yeon-sung", label: "연성체", css: "'Yeon Sung', 'Apple SD Gothic Neo', sans-serif" },
    { id: "jua", label: "주아체 (둥근 펜)", css: "'Jua', 'Nanum Pen Script', sans-serif" },
  ];
  const VALID_DIARY_FONT_IDS = new Set(DIARY_FONTS.map((f) => f.id));

  /** 과일 톤별 색 테마 — 선택 UI 순서 */
  const THEME_GROUPS = [
    { theme: "rose", label: "체리 · 딸기 · 레드", ids: ["cherry", "strawberry", "apple_red"] },
    { theme: "peach", label: "복숭아 · 오렌지", ids: ["peach", "orange", "mango"] },
    { theme: "lemon", label: "레몬 · 옐로우", ids: ["lemon", "banana", "pineapple"] },
    { theme: "mint", label: "풋사과 · 키위 · 그린", ids: ["apple_green", "kiwi", "pear"] },
    { theme: "lavender", label: "포도 · 베리 · 파스텔", ids: ["grapes", "blueberry", "melon"] },
  ];

  function stickerTheme(stickerId) {
    for (let i = 0; i < THEME_GROUPS.length; i++) {
      if (THEME_GROUPS[i].ids.includes(stickerId)) return THEME_GROUPS[i].theme;
    }
    return "rose";
  }

  function migrate(rawData) {
    const data = rawData && typeof rawData === "object" ? { ...rawData } : {};
    delete data.categories;
    if (!Array.isArray(data.goals)) data.goals = [];
    data.goals = data.goals.map((g) => {
      const goal = { ...g };
      delete goal.category;
      if (!goal.displayFormat || !["calendar", "sentence"].includes(goal.displayFormat)) {
        goal.displayFormat = "calendar";
      }
      delete goal.sentence;
      if (!goal.dailyNotes || typeof goal.dailyNotes !== "object") goal.dailyNotes = {};
      goal.dailyNotes = migrateDailyNotesShape(goal.dailyNotes);
      if (!goal.stickerId || !VALID_STICKER_IDS.has(goal.stickerId)) goal.stickerId = "cherry";
      if (!goal.createdAt) goal.createdAt = todayISO();
      if (!goal.share || typeof goal.share !== "object") {
        goal.share = { sharedId: "", role: "solo" };
      } else {
        const role = goal.share.role === "owner" || goal.share.role === "partner" ? goal.share.role : "solo";
        goal.share = { sharedId: goal.share.sharedId ? String(goal.share.sharedId) : "", role };
      }
      if (!goal.sharedCompletion || typeof goal.sharedCompletion !== "object") goal.sharedCompletion = {};
      return goal;
    });
    if (data.selectedGoalId && !data.goals.some((g) => g.id === data.selectedGoalId)) {
      data.selectedGoalId = null;
    }
    if (!data.diaryEntries || typeof data.diaryEntries !== "object") data.diaryEntries = {};
    data.diaryEntries = migrateDiaryEntriesShape(data.diaryEntries);
    if (!["goals", "diary"].includes(data.activeSection)) data.activeSection = "goals";
    if (!data.diaryFontId || typeof data.diaryFontId !== "string" || !VALID_DIARY_FONT_IDS.has(data.diaryFontId)) {
      data.diaryFontId = "nanum-pen";
    }
    return data;
  }

  /** 예전 문자열 일기 → { body, weather, mood, sentence } */
  function migrateDiaryEntriesShape(raw) {
    if (!raw || typeof raw !== "object") return {};
    const out = {};
    for (const [iso, v] of Object.entries(raw)) {
      if (typeof v === "string") {
        const body = String(v);
        if (body.trim()) out[iso] = { body, weather: "", mood: "", sentence: "" };
      } else if (v && typeof v === "object") {
        const ent = {
          body: v.body != null ? String(v.body) : "",
          weather: v.weather != null ? String(v.weather) : "",
          mood: v.mood != null ? String(v.mood) : "",
          sentence: v.sentence != null ? String(v.sentence) : "",
        };
        if (ent.body.trim() || ent.weather || ent.mood || ent.sentence.trim()) out[iso] = ent;
      }
    }
    return out;
  }

  /** 예전 문자열-only 메모 → { sentence, detail } */
  function migrateDailyNotesShape(dailyNotes) {
    if (!dailyNotes || typeof dailyNotes !== "object") return {};
    const out = {};
    for (const [iso, v] of Object.entries(dailyNotes)) {
      if (typeof v === "string") out[iso] = { sentence: v, detail: "" };
      else if (v && typeof v === "object") {
        out[iso] = {
          sentence: v.sentence != null ? String(v.sentence) : "",
          detail: v.detail != null ? String(v.detail) : "",
        };
      }
    }
    return out;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return migrate(JSON.parse(raw));
    } catch {
      return defaultState();
    }
  }

  function defaultState() {
    return {
      goals: [],
      selectedGoalId: null,
      diaryEntries: {},
      activeSection: "goals",
      diaryFontId: "nanum-pen",
      profileId: crypto.randomUUID(),
    };
  }

  function saveState(s) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function formatKoreanDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    const w = ["일", "월", "화", "수", "목", "금", "토"][new Date(y, m - 1, d).getDay()];
    return `${y}년 ${m}월 ${d}일 (${w})`;
  }

  function daysBetween(a, b) {
    const da = new Date(a + "T12:00:00");
    const db = new Date(b + "T12:00:00");
    return Math.round((db - da) / 86400000);
  }

  function addDays(iso, n) {
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d + n);
    const yy = dt.getFullYear();
    const mm = String(dt.getMonth() + 1).padStart(2, "0");
    const dd = String(dt.getDate()).padStart(2, "0");
    return `${yy}-${mm}-${dd}`;
  }

  /** 해당 주의 월요일 (한국식: 월~일 달력과 동일) */
  function startOfWeekMondayISO(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    const dow = dt.getDay();
    const delta = dow === 0 ? -6 : 1 - dow;
    return addDays(iso, delta);
  }

  function formatWeekRangeLabel(mondayIso) {
    const sunIso = addDays(mondayIso, 6);
    const [y1, m1, d1] = mondayIso.split("-").map(Number);
    const [y2, m2, d2] = sunIso.split("-").map(Number);
    if (y1 === y2) {
      return `${y1}년 ${m1}월 ${d1}일 ~ ${m2}월 ${d2}일`;
    }
    return `${y1}년 ${m1}월 ${d1}일 ~ ${y2}년 ${m2}월 ${d2}일`;
  }

  function parseDiaryEntry(v) {
    if (v == null || v === "") return { body: "", weather: "", mood: "", sentence: "" };
    if (typeof v === "string") return { body: String(v), weather: "", mood: "", sentence: "" };
    if (typeof v === "object") {
      return {
        body: v.body != null ? String(v.body) : "",
        weather: v.weather != null ? String(v.weather) : "",
        mood: v.mood != null ? String(v.mood) : "",
        sentence: v.sentence != null ? String(v.sentence) : "",
      };
    }
    return { body: "", weather: "", mood: "", sentence: "" };
  }

  function diaryEntryHasContent(e) {
    return Boolean((e.body && e.body.trim()) || e.weather || e.mood || (e.sentence && e.sentence.trim()));
  }

  function isoFromYmd(y, monthIndex, day) {
    const mm = String(monthIndex + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return `${y}-${mm}-${dd}`;
  }

  /** 월요일 = 0 … 일요일 = 6 */
  function mondayWeekday(jsDay) {
    return (jsDay + 6) % 7;
  }

  function dailyQuoteIndex() {
    const d = new Date();
    const daySeed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    return daySeed % QUOTES.length;
  }

  let state = loadState();
  let editingGoalId = null;
  /** 일기 화면에서 보고 있는 날짜 */
  let diarySelectedIso = todayISO();
  let diaryPickWeather = "";
  let diaryPickMood = "";
  /** 일기 월 달력 연·월 (월은 0-based) */
  let diaryCalYear = new Date().getFullYear();
  let diaryCalMonth = new Date().getMonth();
  /** 0 = 월 달력, 1 = 주간 작성 */
  let diarySlideIndex = 0;
  /** 달력 표시 연·월 (월은 0-based) */
  let viewYear = new Date().getFullYear();
  let viewMonth = new Date().getMonth();

  const els = {
    dailyQuote: document.getElementById("dailyQuote"),
    todayDate: document.getElementById("todayDate"),
    addGoalBtn: document.getElementById("addGoalBtn"),
    goalSidebar: document.getElementById("goalSidebar"),
    sidebarEmpty: document.getElementById("sidebarEmpty"),
    mainPlaceholder: document.getElementById("mainPlaceholder"),
    mainCalendar: document.getElementById("mainCalendar"),
    panelGoalTitle: document.getElementById("panelGoalTitle"),
    panelMeta: document.getElementById("panelMeta"),
    editGoalBtn: document.getElementById("editGoalBtn"),
    deleteGoalBtn: document.getElementById("deleteGoalBtn"),
    calMonthLabel: document.getElementById("calMonthLabel"),
    calGrid: document.getElementById("calGrid"),
    calPrev: document.getElementById("calPrev"),
    calNext: document.getElementById("calNext"),
    achievementStrip: document.getElementById("achievementStrip"),
    achievementPercent: document.getElementById("achievementPercent"),
    achievementFill: document.getElementById("achievementFill"),
    achievementDetail: document.getElementById("achievementDetail"),
    goalDialog: document.getElementById("goalDialog"),
    goalForm: document.getElementById("goalForm"),
    goalDialogTitle: document.getElementById("goalDialogTitle"),
    goalTitle: document.getElementById("goalTitle"),
    goalDeadline: document.getElementById("goalDeadline"),
    goalFormatCalendar: document.getElementById("goalFormatCalendar"),
    goalFormatSentence: document.getElementById("goalFormatSentence"),
    stickerPicker: document.getElementById("stickerPicker"),
    mainPanel: document.getElementById("mainPanel"),
    calHint: document.getElementById("calHint"),
    dayNoteDialog: document.getElementById("dayNoteDialog"),
    dayNoteTitle: document.getElementById("dayNoteTitle"),
    dayNoteInput: document.getElementById("dayNoteInput"),
    dayNoteDetailInput: document.getElementById("dayNoteDetailInput"),
    dayNoteCancel: document.getElementById("dayNoteCancel"),
    dayNoteRemove: document.getElementById("dayNoteRemove"),
    dayNoteConfirm: document.getElementById("dayNoteConfirm"),
    deadlinePresetsHint: document.getElementById("deadlinePresetsHint"),
    cancelGoalBtn: document.getElementById("cancelGoalBtn"),
    sectionGoals: document.getElementById("sectionGoals"),
    sectionDiary: document.getElementById("sectionDiary"),
    diaryShell: document.getElementById("diaryShell"),
    diarySlideTrack: document.getElementById("diarySlideTrack"),
    diarySlideCalendar: document.getElementById("diarySlideCalendar"),
    diarySlideWeek: document.getElementById("diarySlideWeek"),
    diaryMonthGrid: document.getElementById("diaryMonthGrid"),
    diaryCalPrev: document.getElementById("diaryCalPrev"),
    diaryCalNext: document.getElementById("diaryCalNext"),
    diaryCalMonthLabel: document.getElementById("diaryCalMonthLabel"),
    diaryOpenWeekBtn: document.getElementById("diaryOpenWeekBtn"),
    diaryBackCalBtn: document.getElementById("diaryBackCalBtn"),
    navGoals: document.getElementById("navGoals"),
    navDiary: document.getElementById("navDiary"),
    diaryWeekPrev: document.getElementById("diaryWeekPrev"),
    diaryWeekNext: document.getElementById("diaryWeekNext"),
    diaryWeekRange: document.getElementById("diaryWeekRange"),
    diaryThisWeekBtn: document.getElementById("diaryThisWeekBtn"),
    diaryWeekGrid: document.getElementById("diaryWeekGrid"),
    diaryDateTitle: document.getElementById("diaryDateTitle"),
    diaryWeatherPicker: document.getElementById("diaryWeatherPicker"),
    diaryMoodPicker: document.getElementById("diaryMoodPicker"),
    diaryBody: document.getElementById("diaryBody"),
    diarySaveBtn: document.getElementById("diarySaveBtn"),
    diaryDeleteBtn: document.getElementById("diaryDeleteBtn"),
    diaryFontSelect: document.getElementById("diaryFontSelect"),
    diarySentence: document.getElementById("diarySentence"),
    shareGoalBtn: document.getElementById("shareGoalBtn"),
    shareDialog: document.getElementById("shareDialog"),
    shareCodeOutput: document.getElementById("shareCodeOutput"),
    shareCodeInput: document.getElementById("shareCodeInput"),
    copyShareCodeBtn: document.getElementById("copyShareCodeBtn"),
    closeShareDialogBtn: document.getElementById("closeShareDialogBtn"),
    joinShareBtn: document.getElementById("joinShareBtn"),
  };

  let dayNoteContext = { goalId: null, iso: null };

  function ensureDailyNotes(g) {
    if (!g.dailyNotes || typeof g.dailyNotes !== "object") g.dailyNotes = {};
    if (!g.share || typeof g.share !== "object") g.share = { sharedId: "", role: "solo" };
    if (!g.sharedCompletion || typeof g.sharedCompletion !== "object") g.sharedCompletion = {};
  }

  function ensureProfileId() {
    if (!state.profileId || typeof state.profileId !== "string") {
      state.profileId = crypto.randomUUID();
      saveState(state);
    }
  }

  function isSharedGoal(goal) {
    return Boolean(goal && goal.share && goal.share.sharedId);
  }

  function shareRole(goal) {
    if (!goal || !goal.share) return "solo";
    return goal.share.role === "owner" || goal.share.role === "partner" ? goal.share.role : "solo";
  }

  function encodeShareCode(goal) {
    const payload = {
      v: 1,
      sharedId: goal.share.sharedId || crypto.randomUUID(),
      title: goal.title,
      deadline: goal.deadline,
      stickerId: goal.stickerId,
      displayFormat: goal.displayFormat || "calendar",
      createdAt: goal.createdAt || todayISO(),
    };
    return btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  }

  function decodeShareCode(code) {
    const json = decodeURIComponent(escape(atob(code)));
    return JSON.parse(json);
  }

  function currentSide(goal) {
    return shareRole(goal) === "partner" ? "partner" : "owner";
  }

  function oppositeSide(side) {
    return side === "owner" ? "partner" : "owner";
  }

  function getSharedEntry(goal, iso) {
    const raw = goal.sharedCompletion[iso];
    if (!raw || typeof raw !== "object") return { owner: false, partner: false };
    return { owner: Boolean(raw.owner), partner: Boolean(raw.partner) };
  }

  function heartStickerHtml(goal, iso) {
    const entry = getSharedEntry(goal, iso);
    return `<span class="cal-heart" aria-hidden="true">
      ${entry.owner ? '<span class="cal-heart-part cal-heart-part--left">❤</span>' : ""}
      ${entry.partner ? '<span class="cal-heart-part cal-heart-part--right">❤</span>' : ""}
    </span>`;
  }

  function getDeadlinePresetBase() {
    if (editingGoalId) {
      const g = state.goals.find((x) => x.id === editingGoalId);
      if (g && g.createdAt) return g.createdAt;
    }
    return todayISO();
  }

  function applyDeadlinePreset(days) {
    if (!els.goalDeadline) return;
    const n = parseInt(String(days), 10);
    if (Number.isNaN(n) || n < 1) return;
    els.goalDeadline.value = addDays(getDeadlinePresetBase(), n);
  }

  function escapeAttr(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function escapeHtml(s) {
    const div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }

  /** dailyNotes 항목: 저장값 또는 예전 문자열 */
  function parseDayNoteEntry(v) {
    if (v == null || v === "") return { sentence: "", detail: "" };
    if (typeof v === "string") return { sentence: v, detail: "" };
    if (typeof v === "object") {
      return {
        sentence: v.sentence != null ? String(v.sentence) : "",
        detail: v.detail != null ? String(v.detail) : "",
      };
    }
    return { sentence: "", detail: "" };
  }

  function renderQuote() {
    els.dailyQuote.textContent = QUOTES[dailyQuoteIndex()];
    els.todayDate.textContent = formatKoreanDate(todayISO());
  }

  function ensureDiaryState() {
    if (!state.diaryEntries || typeof state.diaryEntries !== "object") state.diaryEntries = {};
    if (!state.diaryFontId || !VALID_DIARY_FONT_IDS.has(state.diaryFontId)) state.diaryFontId = "nanum-pen";
  }

  function applyDiaryFontFromState() {
    ensureDiaryState();
    const id = VALID_DIARY_FONT_IDS.has(state.diaryFontId) ? state.diaryFontId : "nanum-pen";
    const def = DIARY_FONTS.find((f) => f.id === id) || DIARY_FONTS[0];
    if (els.sectionDiary) els.sectionDiary.style.setProperty("--diary-font-hand", def.css);
    if (els.diaryFontSelect && els.diaryFontSelect.value !== id) els.diaryFontSelect.value = id;
  }

  function syncDiaryCalFromIso(iso) {
    const [y, mo] = iso.split("-").map(Number);
    diaryCalYear = y;
    diaryCalMonth = mo - 1;
  }

  function applyDiarySlideTransform() {
    if (!els.diarySlideTrack) return;
    els.diarySlideTrack.style.transform = diarySlideIndex === 0 ? "translateX(0)" : "translateX(-50%)";
    if (els.diarySlideCalendar) els.diarySlideCalendar.setAttribute("aria-hidden", diarySlideIndex === 1 ? "true" : "false");
    if (els.diarySlideWeek) els.diarySlideWeek.setAttribute("aria-hidden", diarySlideIndex === 0 ? "true" : "false");
  }

  function openDiaryCalSlide() {
    persistDiaryEntryFromForm();
    syncDiaryCalFromIso(diarySelectedIso);
    diarySlideIndex = 0;
    renderDiaryMonthGrid();
    applyDiarySlideTransform();
  }

  function renderDiaryMonthGrid() {
    ensureDiaryState();
    if (!els.diaryMonthGrid || !els.diaryCalMonthLabel) return;
    const y = diaryCalYear;
    const m = diaryCalMonth;
    els.diaryCalMonthLabel.textContent = `${y}년 ${m + 1}월`;
    const first = new Date(y, m, 1);
    const lastDay = new Date(y, m + 1, 0).getDate();
    const lead = mondayWeekday(first.getDay());
    const today = todayISO();
    const cells = [];
    for (let i = 0; i < lead; i++) {
      cells.push('<div class="diary-cal-cell diary-cal-cell--pad" aria-hidden="true"></div>');
    }
    for (let day = 1; day <= lastDay; day++) {
      const iso = isoFromYmd(y, m, day);
      const ent = parseDiaryEntry(state.diaryEntries[iso]);
      const wCh = diaryWeatherChar(ent.weather);
      const mCh = diaryMoodChar(ent.mood);
      const isToday = iso === today;
      const isFuture = iso > today;
      const isSel = iso === diarySelectedIso;
      const cls = ["diary-cal-cell", "diary-cal-cell--day"];
      if (isToday) cls.push("diary-cal-cell--today");
      if (isFuture) cls.push("diary-cal-cell--future");
      if (isSel) cls.push("diary-cal-cell--selected");
      const stickerHtml = `<span class="diary-cal-stickers" aria-hidden="true">
        ${wCh ? `<span class="diary-cal-sticker">${wCh}</span>` : ""}${mCh ? `<span class="diary-cal-sticker">${mCh}</span>` : ""}
      </span>`;
      const sentRaw = (ent.sentence || "").trim();
      const sentHtml = sentRaw
        ? `<span class="diary-cal-sentence" title="${escapeAttr(sentRaw)}">${escapeHtml(
            sentRaw.length > 16 ? `${sentRaw.slice(0, 15)}…` : sentRaw
          )}</span>`
        : "";
      cells.push(`<button type="button" class="${cls.join(" ")}" data-iso="${escapeAttr(iso)}" aria-label="${escapeAttr(
        formatKoreanDate(iso)
      )}, 일기 열기">
        <span class="diary-cal-day-num">${day}</span>
        ${stickerHtml}
        ${sentHtml}
      </button>`);
    }
    els.diaryMonthGrid.innerHTML = cells.join("");
  }

  function diaryWeatherChar(id) {
    const x = DIARY_WEATHER_BY_ID[id];
    return x ? x.char : "";
  }

  function diaryMoodChar(id) {
    const x = DIARY_MOOD_BY_ID[id];
    return x ? x.char : "";
  }

  function persistDiaryEntryFromForm() {
    ensureDiaryState();
    const body = els.diaryBody.value;
    const sentence = els.diarySentence ? els.diarySentence.value : "";
    const weather = diaryPickWeather;
    const mood = diaryPickMood;
    if (!body.trim() && !weather && !mood && !sentence.trim()) {
      delete state.diaryEntries[diarySelectedIso];
    } else {
      state.diaryEntries[diarySelectedIso] = { body, weather, mood, sentence };
    }
    saveState(state);
  }

  function renderDiaryChips() {
    const mkRow = (items, selected) =>
      items
        .map((item) => {
          const sel = selected === item.id;
          return `<button type="button" class="diary-chip${
            sel ? " diary-chip--selected" : ""
          }" data-value="${escapeAttr(item.id)}" aria-pressed="${sel ? "true" : "false"}" title="${escapeAttr(item.label)}">
          <span class="diary-chip-emoji" aria-hidden="true">${item.char}</span>
          <span class="diary-chip-label">${escapeHtml(item.label)}</span>
        </button>`;
        })
        .join("");
    els.diaryWeatherPicker.innerHTML = mkRow(DIARY_WEATHER, diaryPickWeather);
    els.diaryMoodPicker.innerHTML = mkRow(DIARY_MOODS, diaryPickMood);
  }

  function renderDiaryWeekGrid() {
    ensureDiaryState();
    const monday = startOfWeekMondayISO(diarySelectedIso);
    els.diaryWeekRange.textContent = formatWeekRangeLabel(monday);
    const today = todayISO();
    const weekdays = ["월", "화", "수", "목", "금", "토", "일"];
    const cells = [];
    for (let i = 0; i < 7; i++) {
      const iso = addDays(monday, i);
      const ent = parseDiaryEntry(state.diaryEntries[iso]);
      const isSel = iso === diarySelectedIso;
      const wId = isSel ? diaryPickWeather : ent.weather;
      const mId = isSel ? diaryPickMood : ent.mood;
      const wCh = diaryWeatherChar(wId);
      const mCh = diaryMoodChar(mId);
      const sentLive = isSel && els.diarySentence ? els.diarySentence.value : ent.sentence || "";
      const sentTrim = sentLive.trim().slice(0, 14);
      const sentMore = sentLive.trim().length > 14;
      const sentLine =
        sentTrim !== ""
          ? `<span class="diary-day-sentence">${escapeHtml(sentTrim)}${sentMore ? "…" : ""}</span>`
          : "";
      const isToday = iso === today;
      const classes = ["diary-day-card"];
      if (isSel) classes.push("diary-day-card--selected");
      if (isToday) classes.push("diary-day-card--today");
      const dayNum = parseInt(iso.split("-")[2], 10);
      cells.push(`<button type="button" class="${classes.join(" ")}" data-iso="${escapeAttr(iso)}" aria-pressed="${isSel ? "true" : "false"}">
        <span class="diary-day-wd">${weekdays[i]}</span>
        <span class="diary-day-num">${dayNum}</span>
        <span class="diary-day-stickers" aria-hidden="true">${wCh ? `<span class="diary-day-sticker">${wCh}</span>` : ""}${mCh ? `<span class="diary-day-sticker">${mCh}</span>` : ""}</span>
        ${sentLine}
      </button>`);
    }
    els.diaryWeekGrid.innerHTML = cells.join("");
  }

  function loadDiaryEditorFields() {
    const ent = parseDiaryEntry(state.diaryEntries[diarySelectedIso]);
    els.diaryBody.value = ent.body;
    if (els.diarySentence) els.diarySentence.value = ent.sentence || "";
    diaryPickWeather = ent.weather || "";
    diaryPickMood = ent.mood || "";
    els.diaryDateTitle.textContent = formatKoreanDate(diarySelectedIso);
    const hasEntry = diaryEntryHasContent({
      body: els.diaryBody.value,
      weather: diaryPickWeather,
      mood: diaryPickMood,
      sentence: els.diarySentence ? els.diarySentence.value : "",
    });
    els.diaryDeleteBtn.classList.toggle("hidden", !hasEntry);
    renderDiaryChips();
  }

  function renderDiaryPanel() {
    ensureDiaryState();
    applyDiaryFontFromState();
    loadDiaryEditorFields();
    renderDiaryWeekGrid();
    renderDiaryMonthGrid();
    applyDiarySlideTransform();
  }

  function setActiveSection(section) {
    if (section !== "goals" && section !== "diary") return;
    state.activeSection = section;
    saveState(state);
    applySectionVisibility();
  }

  function applySectionVisibility() {
    const sec = state.activeSection === "diary" ? "diary" : "goals";
    els.sectionGoals.classList.toggle("hidden", sec !== "goals");
    els.sectionDiary.classList.toggle("hidden", sec !== "diary");
    els.navGoals.classList.toggle("app-nav-btn--active", sec === "goals");
    els.navDiary.classList.toggle("app-nav-btn--active", sec === "diary");
    els.navGoals.setAttribute("aria-current", sec === "goals" ? "page" : "false");
    els.navDiary.setAttribute("aria-current", sec === "diary" ? "page" : "false");
    if (sec === "diary") {
      diarySlideIndex = 0;
      syncDiaryCalFromIso(diarySelectedIso);
      renderDiaryPanel();
    }
  }

  function getSelectedGoal() {
    return state.goals.find((g) => g.id === state.selectedGoalId) || null;
  }

  function stickerChar(stickerId) {
    const found = STICKERS.find((s) => s.id === stickerId);
    return found ? found.char : STICKERS[0].char;
  }

  function stickerOptionHtml(s) {
    return `
      <label class="sticker-option">
        <input type="radio" name="goalSticker" value="${escapeAttr(s.id)}" />
        <span class="sticker-char" aria-hidden="true">${s.char}</span>
        <span class="sticker-name">${escapeHtml(s.label)}</span>
      </label>`;
  }

  function fillStickerThemePanel(themeId) {
    const panel = document.getElementById("stickerThemePanel");
    if (!panel) return;
    const group = THEME_GROUPS.find((x) => x.theme === themeId);
    const byId = Object.fromEntries(STICKERS.map((s) => [s.id, s]));
    if (!group) return;
    const chips = group.ids
      .map((id) => {
        const s = byId[id];
        return s ? stickerOptionHtml(s) : "";
      })
      .join("");
    panel.innerHTML = `<div class="sticker-group-grid">${chips}</div>`;
  }

  function setActiveStickerThemeChip(themeId) {
    const strip = document.querySelector(".sticker-theme-strip");
    if (!strip) return;
    strip.querySelectorAll(".sticker-theme-chip").forEach((btn) => {
      const on = btn.dataset.theme === themeId;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  /** 모달 열 때·색 바꿀 때: 패널 채우고 라디오 선택 */
  function syncStickerPickerForSticker(stickerId) {
    const id = VALID_STICKER_IDS.has(stickerId) ? stickerId : "cherry";
    const themeId = stickerTheme(id);
    fillStickerThemePanel(themeId);
    setActiveStickerThemeChip(themeId);
    setStickerRadio(id);
  }

  function renderStickerPickerOnce() {
    const el = els.stickerPicker;
    if (!el || el.dataset.ready === "1") return;
    el.dataset.ready = "1";
    const byId = Object.fromEntries(STICKERS.map((s) => [s.id, s]));

    const chipsHtml = THEME_GROUPS.map((group) => {
      const shortName = group.label.includes(" · ") ? group.label.split(" · ")[0] : group.label;
      return `
      <button type="button" class="sticker-theme-chip sticker-theme-chip--${escapeAttr(group.theme)}" data-theme="${escapeAttr(
        group.theme
      )}" role="tab" aria-selected="false" title="${escapeAttr(group.label)}">
        <span class="sticker-theme-swatch" aria-hidden="true"></span>
        <span class="sticker-theme-short">${escapeHtml(shortName)}</span>
      </button>`;
    }).join("");

    el.innerHTML = `
      <div class="sticker-theme-strip" role="tablist" aria-label="과일 색 톤 고르기">
        ${chipsHtml}
      </div>
      <div id="stickerThemePanel" class="sticker-theme-panel" role="radiogroup" aria-label="과일 스티커"></div>
    `;

    el.querySelectorAll(".sticker-theme-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const themeId = btn.dataset.theme;
        const prev = document.querySelector('#goalForm input[name="goalSticker"]:checked');
        const prevId = prev && prev.value;
        const group = THEME_GROUPS.find((x) => x.theme === themeId);
        fillStickerThemePanel(themeId);
        setActiveStickerThemeChip(themeId);
        if (prevId && group && group.ids.includes(prevId)) {
          setStickerRadio(prevId);
        } else if (group && group.ids.length) {
          const keep = byId[group.ids[0]];
          if (keep) setStickerRadio(keep.id);
        }
      });
    });

    syncStickerPickerForSticker("cherry");
  }

  function setStickerRadio(stickerId) {
    const id = VALID_STICKER_IDS.has(stickerId) ? stickerId : "cherry";
    const input = document.querySelector(`#goalForm input[name="goalSticker"][value="${escapeAttr(id)}"]`);
    if (input) {
      input.checked = true;
    }
  }

  /** 기한 구간(시작~마감) 일수 중 실천한 날 비율 */
  function computeAchievementRate(goal) {
    const start = goal.createdAt || todayISO();
    const deadline = goal.deadline;
    const totalDays = daysBetween(start, deadline) + 1;
    if (totalDays <= 0) return { percent: 0, completed: 0, totalDays: 0 };
    const dates = goal.completedDates || [];
    let completed = 0;
    for (const iso of dates) {
      if (iso >= start && iso <= deadline) completed += 1;
    }
    const ratio = completed / totalDays;
    const percent = Math.min(100, Math.max(0, Math.round(ratio * 100)));
    return { percent, completed, totalDays };
  }

  function renderAchievementStrip(goal) {
    if (!goal.deadline) {
      els.achievementStrip.hidden = true;
      return;
    }
    els.achievementStrip.hidden = false;
    const { percent, completed, totalDays } = computeAchievementRate(goal);
    els.achievementPercent.textContent = `${percent}%`;
    els.achievementFill.style.width = `${percent}%`;
    if (totalDays > 0) {
      els.achievementDetail.textContent = `기한 구간 ${totalDays}일 중 ${completed}일 실천`;
    } else {
      els.achievementDetail.textContent = "";
    }
  }

  /**
   * 챌린지 마감일 기준 D-day (목록 짧은 라벨 + 패널 배지 HTML 공통)
   * @returns {{ shortLabel: string, badgeHtml: string, rowClass: string }}
   */
  function getChallengeDday(deadline) {
    if (!deadline || typeof deadline !== "string") {
      return {
        shortLabel: "—",
        badgeHtml: `<span class="badge badge-deadline">기한 없음</span>`,
        rowClass: "sidebar-item-dday--muted",
      };
    }
    const today = todayISO();
    const left = daysBetween(today, deadline);
    if (left < 0) {
      return {
        shortLabel: `D+${-left}`,
        badgeHtml: `<span class="badge badge-deadline warn">기한 지남</span>`,
        rowClass: "sidebar-item-dday--over",
      };
    }
    if (left === 0) {
      return {
        shortLabel: "D-Day",
        badgeHtml: `<span class="badge badge-deadline warn">오늘 마감</span>`,
        rowClass: "sidebar-item-dday--today",
      };
    }
    const urgent = left <= 7;
    return {
      shortLabel: `D-${left}`,
      badgeHtml: `<span class="badge badge-deadline${urgent ? " warn" : ""}">D-${left}</span>`,
      rowClass: urgent ? "sidebar-item-dday--soon" : "sidebar-item-dday--ok",
    };
  }

  function deadlineBadge(deadline) {
    return getChallengeDday(deadline).badgeHtml;
  }

  function syncCalendarViewToToday() {
    const n = new Date();
    viewYear = n.getFullYear();
    viewMonth = n.getMonth();
  }

  function renderSidebar() {
    const goals = state.goals.slice().sort((a, b) => a.title.localeCompare(b.title, "ko"));

    if (goals.length === 0) {
      els.goalSidebar.innerHTML = "";
      els.sidebarEmpty.classList.remove("hidden");
      state.selectedGoalId = null;
      delete els.mainPanel.dataset.challengeTheme;
      saveState(state);
      updateMainPanel();
      return;
    }

    els.sidebarEmpty.classList.add("hidden");

    if (state.selectedGoalId && !goals.some((g) => g.id === state.selectedGoalId)) {
      state.selectedGoalId = null;
    }
    if (!state.selectedGoalId) {
      state.selectedGoalId = goals[0].id;
      saveState(state);
    }

    els.goalSidebar.innerHTML = goals
      .map((g) => {
        const active = g.id === state.selectedGoalId ? " active" : "";
        const stamp = stickerChar(g.stickerId);
        const dd = getChallengeDday(g.deadline);
        const aria = `${g.title}, 디데이 ${dd.shortLabel}`;
        return `<button type="button" class="sidebar-item${active}" data-id="${g.id}" aria-label="${escapeAttr(aria)}">
          <span class="sidebar-stamp" aria-hidden="true">${stamp}</span>
          <span class="sidebar-item-body">
            <span class="sidebar-item-title">${escapeHtml(g.title)}</span>
            <span class="sidebar-item-dday ${dd.rowClass}" aria-hidden="true">${escapeHtml(dd.shortLabel)}</span>
          </span>
        </button>`;
      })
      .join("");

    els.goalSidebar.querySelectorAll(".sidebar-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedGoalId = btn.dataset.id;
        syncCalendarViewToToday();
        saveState(state);
        renderSidebar();
      });
    });

    updateMainPanel();
  }

  function updateMainPanel() {
    const goal = getSelectedGoal();
    if (!goal) {
      els.mainPlaceholder.classList.remove("hidden");
      els.mainCalendar.classList.add("hidden");
      delete els.mainPanel.dataset.challengeTheme;
      return;
    }

    els.mainPlaceholder.classList.add("hidden");
    els.mainCalendar.classList.remove("hidden");

    els.mainPanel.dataset.challengeTheme = stickerTheme(goal.stickerId);

    const today = todayISO();
    const overdue = goal.deadline < today;
    els.panelGoalTitle.textContent = goal.title;
    els.panelGoalTitle.classList.toggle("overdue", overdue);
    const fmtBadge =
      goal.displayFormat === "sentence"
        ? `<span class="badge badge-format">달력 + 날짜별 한 줄</span>`
        : `<span class="badge badge-format">달력만</span>`;
    els.panelMeta.innerHTML = `${fmtBadge}${deadlineBadge(goal.deadline)}<span class="badge">~ ${goal.deadline}</span>`;

    if (els.calHint) {
      els.calHint.textContent =
        goal.displayFormat === "sentence"
          ? "날짜를 누르면 그날의 한 문장(달력 표시)과 세부 내용을 적을 수 있어요."
          : "날짜를 눌러 실천 여부를 표시할 수 있어요. 목표마다 고른 과일 스티커가 도장으로 찍혀요.";
    }

    renderAchievementStrip(goal);

    els.calMonthLabel.textContent = `${viewYear}년 ${viewMonth + 1}월`;

    const completed = new Set(goal.completedDates || []);
    const start = goal.createdAt || today;
    const deadline = goal.deadline;
    const mine = currentSide(goal);

    const first = new Date(viewYear, viewMonth, 1);
    const lastDay = new Date(viewYear, viewMonth + 1, 0).getDate();
    const lead = mondayWeekday(first.getDay());

    const cells = [];
    for (let i = 0; i < lead; i++) {
      cells.push({ type: "pad" });
    }
    for (let day = 1; day <= lastDay; day++) {
      const iso = isoFromYmd(viewYear, viewMonth, day);
      const inRange = iso >= start && iso <= deadline;
      const isFuture = iso > today;
      const isToday = iso === today;
      const done = completed.has(iso);
      cells.push({
        type: "day",
        iso,
        day,
        inRange,
        isFuture,
        isToday,
        done,
      });
    }

    const stamp = stickerChar(goal.stickerId);
    ensureDailyNotes(goal);
    const notes = goal.dailyNotes || {};

    els.calGrid.innerHTML = cells
      .map((c) => {
        if (c.type === "pad") return `<div class="cal-cell pad" aria-hidden="true"></div>`;
        const classes = ["cal-cell"];
        if (!c.inRange) classes.push("out-range");
        else {
          classes.push("in-range");
          if (c.isFuture) classes.push("future");
        }
        if (c.isToday) classes.push("today");
        if (c.done) classes.push("done");
        const entry = parseDayNoteEntry(notes[c.iso]);
        const sentence = entry.sentence.trim();
        const detail = entry.detail.trim();
        const hasAnyNote = Boolean(sentence || detail);
        const tooltipParts = [sentence, detail].filter(Boolean);
        const tooltipText = tooltipParts.join("\n\n");
        if (goal.displayFormat === "sentence" && hasAnyNote) classes.push("has-note");

        const clickable = c.inRange && !c.isFuture;
        let noteHint = "";
        if (hasAnyNote) {
          const bits = [];
          if (sentence) bits.push(`한 문장: ${sentence.slice(0, 35)}${sentence.length > 35 ? "…" : ""}`);
          if (detail) bits.push("세부 내용 있음");
          noteHint = `, ${bits.join(", ")}`;
        }
        const shared = isSharedGoal(goal);
        const sharedEntry = getSharedEntry(goal, c.iso);
        const myDone = shared ? Boolean(sharedEntry[mine]) : c.done;
        const partnerDone = shared ? Boolean(sharedEntry[oppositeSide(mine)]) : false;
        const label = `${c.iso}, ${shared ? `내 하트 ${myDone ? "완료" : "미완료"}, 상대 하트 ${partnerDone ? "완료" : "미완료"}` : c.done ? "완료" : "미완료"}${noteHint}`;
        const noteBlock =
          goal.displayFormat === "sentence" && sentence
            ? `<span class="cal-note-preview" title="${escapeAttr(tooltipText)}">${escapeHtml(sentence)}</span>`
            : "";
        if (!clickable) {
          return `<div class="${classes.join(" ")}" role="gridcell" aria-label="${escapeAttr(label)}">
            <span class="cal-day-num">${c.day}</span>
            <span class="cal-sticker" aria-hidden="true">${shared ? heartStickerHtml(goal, c.iso) : stamp}</span>
            ${noteBlock}
          </div>`;
        }
        return `<button type="button" class="${classes.join(
          " "
        )}" role="gridcell" data-date="${c.iso}" aria-label="${escapeAttr(label)}">
            <span class="cal-day-num">${c.day}</span>
            <span class="cal-sticker" aria-hidden="true">${shared ? heartStickerHtml(goal, c.iso) : stamp}</span>
            ${noteBlock}
          </button>`;
      })
      .join("");

    els.calGrid.querySelectorAll("button.cal-cell").forEach((btn) => {
      btn.addEventListener("click", () => {
        const iso = btn.dataset.date;
        if (!iso) return;
        if (goal.displayFormat === "sentence") {
          openDayNoteDialog(goal.id, iso);
        } else {
          toggleDate(goal.id, iso);
        }
      });
    });
  }

  function openDayNoteDialog(goalId, iso) {
    const g = state.goals.find((x) => x.id === goalId);
    if (!g) return;
    const today = todayISO();
    if (iso > today) return;
    dayNoteContext = { goalId, iso };
    ensureDailyNotes(g);
    const done = (g.completedDates || []).includes(iso);
    els.dayNoteTitle.textContent = formatKoreanDate(iso);
    const note = parseDayNoteEntry(g.dailyNotes[iso]);
    els.dayNoteInput.value = note.sentence;
    els.dayNoteDetailInput.value = note.detail;
    els.dayNoteRemove.classList.toggle("hidden", !done);
    els.dayNoteConfirm.textContent = done ? "저장" : "도장 찍기";
    els.dayNoteDialog.showModal();
    setTimeout(() => els.dayNoteInput.focus(), 50);
  }

  function closeDayNoteDialog() {
    els.dayNoteDialog.close();
    dayNoteContext = { goalId: null, iso: null };
  }

  function applyDayNoteSave() {
    const { goalId, iso } = dayNoteContext;
    if (!goalId || !iso) return;
    const g = state.goals.find((x) => x.id === goalId);
    if (!g) return;
    ensureDailyNotes(g);
    const sentence = els.dayNoteInput.value.trim();
    const detail = els.dayNoteDetailInput.value.trim();
    const done = (g.completedDates || []).includes(iso);
    if (!g.completedDates) g.completedDates = [];
    if (!done) {
      g.completedDates.push(iso);
      g.completedDates.sort();
    }
    if (sentence || detail) g.dailyNotes[iso] = { sentence, detail };
    else delete g.dailyNotes[iso];
    saveState(state);
    closeDayNoteDialog();
    updateMainPanel();
  }

  function applyDayNoteRemove() {
    const { goalId, iso } = dayNoteContext;
    if (!goalId || !iso) return;
    const g = state.goals.find((x) => x.id === goalId);
    if (!g) return;
    ensureDailyNotes(g);
    g.completedDates = (g.completedDates || []).filter((d) => d !== iso);
    delete g.dailyNotes[iso];
    saveState(state);
    closeDayNoteDialog();
    updateMainPanel();
  }

  function toggleDate(goalId, iso) {
    const g = state.goals.find((x) => x.id === goalId);
    if (!g) return;
    if (g.displayFormat === "sentence") return;
    const today = todayISO();
    if (iso > today) return;
    if (!g.completedDates) g.completedDates = [];
    ensureDailyNotes(g);
    const shared = isSharedGoal(g);
    if (shared) {
      const side = currentSide(g);
      const entry = getSharedEntry(g, iso);
      entry[side] = !entry[side];
      g.sharedCompletion[iso] = entry;
      const bothDone = entry.owner && entry.partner;
      const idxShared = g.completedDates.indexOf(iso);
      if (bothDone && idxShared < 0) g.completedDates.push(iso);
      if (!bothDone && idxShared >= 0) g.completedDates.splice(idxShared, 1);
      if (!entry.owner && !entry.partner) delete g.sharedCompletion[iso];
      g.completedDates.sort();
      saveState(state);
      updateMainPanel();
      return;
    }
    const idx = g.completedDates.indexOf(iso);
    if (idx >= 0) {
      g.completedDates.splice(idx, 1);
      delete g.dailyNotes[iso];
    } else g.completedDates.push(iso);
    g.completedDates.sort();
    saveState(state);
    updateMainPanel();
  }

  function openShareDialog() {
    const goal = getSelectedGoal();
    if (!goal) return;
    ensureDailyNotes(goal);
    if (!goal.share.sharedId) goal.share = { sharedId: crypto.randomUUID(), role: "owner" };
    const code = encodeShareCode(goal);
    els.shareCodeOutput.value = code;
    els.shareCodeInput.value = "";
    saveState(state);
    els.shareDialog.showModal();
  }

  function joinSharedChallenge() {
    const raw = (els.shareCodeInput.value || "").trim();
    if (!raw) {
      alert("공유 코드를 입력해 주세요.");
      return;
    }
    let payload;
    try {
      payload = decodeShareCode(raw);
    } catch {
      alert("공유 코드를 읽을 수 없어요. 코드를 다시 확인해 주세요.");
      return;
    }
    if (!payload || payload.v !== 1 || !payload.sharedId || !payload.title || !payload.deadline) {
      alert("올바른 공유 코드가 아니에요.");
      return;
    }
    const exists = state.goals.find((g) => g.share && g.share.sharedId === payload.sharedId);
    if (exists) {
      alert("이미 참여 중인 공유 챌린지예요.");
      state.selectedGoalId = exists.id;
      saveState(state);
      els.shareDialog.close();
      renderSidebar();
      return;
    }
    const id = crypto.randomUUID();
    state.goals.push({
      id,
      title: payload.title,
      deadline: payload.deadline,
      stickerId: VALID_STICKER_IDS.has(payload.stickerId) ? payload.stickerId : "cherry",
      displayFormat: payload.displayFormat === "sentence" ? "sentence" : "calendar",
      dailyNotes: {},
      createdAt: payload.createdAt || todayISO(),
      completedDates: [],
      share: { sharedId: String(payload.sharedId), role: "partner" },
      sharedCompletion: {},
    });
    state.selectedGoalId = id;
    saveState(state);
    els.shareDialog.close();
    renderSidebar();
  }

  function deleteGoal(id) {
    if (!confirm("이 목표를 삭제할까요?")) return;
    state.goals = state.goals.filter((g) => g.id !== id);
    if (state.selectedGoalId === id) state.selectedGoalId = null;
    saveState(state);
    renderSidebar();
  }

  function openGoalDialog(goalId) {
    editingGoalId = goalId || null;
    if (goalId) {
      const g = state.goals.find((x) => x.id === goalId);
      if (!g) return;
      els.goalDialogTitle.textContent = "목표 수정";
      els.goalTitle.value = g.title;
      els.goalDeadline.value = g.deadline;
      syncStickerPickerForSticker(g.stickerId || "cherry");
      const fmt = g.displayFormat === "sentence" ? "sentence" : "calendar";
      els.goalFormatCalendar.checked = fmt === "calendar";
      els.goalFormatSentence.checked = fmt === "sentence";
      if (els.deadlinePresetsHint) {
        els.deadlinePresetsHint.innerHTML =
          "기록이 시작된 날부터 몇 일 뒤로 끝낼지 골라 보세요. (이 목표 시작일: <strong>" + formatKoreanDate(g.createdAt || todayISO()) + "</strong>)";
      }
    } else {
      els.goalDialogTitle.textContent = "새 목표";
      els.goalTitle.value = "";
      els.goalDeadline.value = addDays(todayISO(), 30);
      if (els.deadlinePresetsHint) {
        els.deadlinePresetsHint.innerHTML =
          "기록이 시작된 날부터 몇 일 뒤로 끝낼지 골라 보세요. (새 목표는 <strong>오늘</strong>을 시작일로 봅니다)";
      }
      syncStickerPickerForSticker("cherry");
      els.goalFormatCalendar.checked = true;
      els.goalFormatSentence.checked = false;
    }
    els.goalDialog.showModal();
    els.goalTitle.focus();
  }

  function closeGoalDialog() {
    els.goalDialog.close();
    editingGoalId = null;
  }

  els.goalForm.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-preset");
    if (!btn || !els.goalForm.contains(btn)) return;
    const days = btn.dataset.days;
    if (days != null) applyDeadlinePreset(days);
  });

  els.goalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = els.goalTitle.value.trim();
    const deadline = els.goalDeadline.value;
    if (!title || !deadline) return;

    const stickerRadio = document.querySelector("#goalForm input[name=\"goalSticker\"]:checked");
    const stickerId = stickerRadio && VALID_STICKER_IDS.has(stickerRadio.value) ? stickerRadio.value : "cherry";

    const displayFormat = els.goalFormatSentence.checked ? "sentence" : "calendar";

    if (editingGoalId) {
      const g = state.goals.find((x) => x.id === editingGoalId);
      if (g) {
        g.title = title;
        g.deadline = deadline;
        g.stickerId = stickerId;
        g.displayFormat = displayFormat;
        ensureDailyNotes(g);
      }
    } else {
      const id = crypto.randomUUID();
      state.goals.push({
        id,
        title,
        deadline,
        stickerId,
        displayFormat,
        dailyNotes: {},
        createdAt: todayISO(),
        completedDates: [],
      });
      state.selectedGoalId = id;
      syncCalendarViewToToday();
    }
    saveState(state);
    closeGoalDialog();
    renderSidebar();
  });

  els.cancelGoalBtn.addEventListener("click", closeGoalDialog);
  els.addGoalBtn.addEventListener("click", () => openGoalDialog(null));

  els.editGoalBtn.addEventListener("click", () => {
    const g = getSelectedGoal();
    if (g) openGoalDialog(g.id);
  });

  els.deleteGoalBtn.addEventListener("click", () => {
    const g = getSelectedGoal();
    if (g) deleteGoal(g.id);
  });

  if (els.shareGoalBtn) {
    els.shareGoalBtn.addEventListener("click", () => openShareDialog());
  }
  if (els.copyShareCodeBtn) {
    els.copyShareCodeBtn.addEventListener("click", async () => {
      const txt = els.shareCodeOutput.value || "";
      if (!txt) return;
      try {
        await navigator.clipboard.writeText(txt);
        alert("공유 코드를 복사했어요.");
      } catch {
        alert("복사에 실패했어요. 코드를 직접 복사해 주세요.");
      }
    });
  }
  if (els.closeShareDialogBtn) {
    els.closeShareDialogBtn.addEventListener("click", () => els.shareDialog.close());
  }
  if (els.joinShareBtn) {
    els.joinShareBtn.addEventListener("click", () => joinSharedChallenge());
  }

  els.calPrev.addEventListener("click", () => {
    viewMonth -= 1;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear -= 1;
    }
    updateMainPanel();
  });

  els.calNext.addEventListener("click", () => {
    viewMonth += 1;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear += 1;
    }
    updateMainPanel();
  });

  els.dayNoteCancel.addEventListener("click", () => closeDayNoteDialog());
  els.dayNoteConfirm.addEventListener("click", () => applyDayNoteSave());
  els.dayNoteRemove.addEventListener("click", () => applyDayNoteRemove());

  els.dayNoteDialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeDayNoteDialog();
  });

  els.navGoals.addEventListener("click", () => {
    if (state.activeSection === "diary") persistDiaryEntryFromForm();
    setActiveSection("goals");
  });
  els.navDiary.addEventListener("click", () => setActiveSection("diary"));

  els.diaryWeekPrev.addEventListener("click", () => {
    persistDiaryEntryFromForm();
    diarySelectedIso = addDays(diarySelectedIso, -7);
    syncDiaryCalFromIso(diarySelectedIso);
    renderDiaryPanel();
  });

  els.diaryWeekNext.addEventListener("click", () => {
    persistDiaryEntryFromForm();
    diarySelectedIso = addDays(diarySelectedIso, 7);
    syncDiaryCalFromIso(diarySelectedIso);
    renderDiaryPanel();
  });

  els.diaryThisWeekBtn.addEventListener("click", () => {
    persistDiaryEntryFromForm();
    diarySelectedIso = todayISO();
    syncDiaryCalFromIso(diarySelectedIso);
    renderDiaryPanel();
  });

  els.diaryWeekGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".diary-day-card");
    if (!card || !els.diaryWeekGrid.contains(card)) return;
    const iso = card.dataset.iso;
    if (!iso || iso === diarySelectedIso) return;
    persistDiaryEntryFromForm();
    diarySelectedIso = iso;
    syncDiaryCalFromIso(diarySelectedIso);
    renderDiaryPanel();
  });

  els.diaryCalPrev.addEventListener("click", () => {
    diaryCalMonth -= 1;
    if (diaryCalMonth < 0) {
      diaryCalMonth = 11;
      diaryCalYear -= 1;
    }
    renderDiaryMonthGrid();
  });

  els.diaryCalNext.addEventListener("click", () => {
    diaryCalMonth += 1;
    if (diaryCalMonth > 11) {
      diaryCalMonth = 0;
      diaryCalYear += 1;
    }
    renderDiaryMonthGrid();
  });

  els.diaryMonthGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".diary-cal-cell--day");
    if (!btn || !els.diaryMonthGrid.contains(btn)) return;
    const iso = btn.dataset.iso;
    if (!iso) return;
    diarySelectedIso = iso;
    syncDiaryCalFromIso(iso);
    diarySlideIndex = 1;
    renderDiaryPanel();
  });

  els.diaryOpenWeekBtn.addEventListener("click", () => {
    diarySlideIndex = 1;
    renderDiaryPanel();
  });

  els.diaryBackCalBtn.addEventListener("click", () => openDiaryCalSlide());

  let diaryTouchStartX = null;
  if (els.diaryShell) {
    els.diaryShell.addEventListener(
      "touchstart",
      (e) => {
        diaryTouchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    els.diaryShell.addEventListener(
      "touchend",
      (e) => {
        if (diaryTouchStartX == null) return;
        const dx = e.changedTouches[0].clientX - diaryTouchStartX;
        diaryTouchStartX = null;
        if (Math.abs(dx) < 56) return;
        if (dx < 0 && diarySlideIndex === 0) {
          diarySlideIndex = 1;
          renderDiaryPanel();
        } else if (dx > 0 && diarySlideIndex === 1) {
          openDiaryCalSlide();
        }
      },
      { passive: true }
    );
  }

  els.diaryWeatherPicker.addEventListener("click", (e) => {
    const btn = e.target.closest(".diary-chip");
    if (!btn || !els.diaryWeatherPicker.contains(btn)) return;
    const v = btn.dataset.value;
    if (!v) return;
    diaryPickWeather = diaryPickWeather === v ? "" : v;
    renderDiaryChips();
    renderDiaryWeekGrid();
    renderDiaryMonthGrid();
  });

  els.diaryMoodPicker.addEventListener("click", (e) => {
    const btn = e.target.closest(".diary-chip");
    if (!btn || !els.diaryMoodPicker.contains(btn)) return;
    const v = btn.dataset.value;
    if (!v) return;
    diaryPickMood = diaryPickMood === v ? "" : v;
    renderDiaryChips();
    renderDiaryWeekGrid();
    renderDiaryMonthGrid();
  });

  els.diarySaveBtn.addEventListener("click", () => {
    persistDiaryEntryFromForm();
    renderDiaryPanel();
  });

  els.diaryDeleteBtn.addEventListener("click", () => {
    if (!confirm("이 날짜의 일기를 삭제할까요?")) return;
    ensureDiaryState();
    delete state.diaryEntries[diarySelectedIso];
    saveState(state);
    els.diaryBody.value = "";
    if (els.diarySentence) els.diarySentence.value = "";
    diaryPickWeather = "";
    diaryPickMood = "";
    renderDiaryPanel();
  });

  if (els.diarySentence) {
    els.diarySentence.addEventListener("input", () => {
      renderDiaryMonthGrid();
      renderDiaryWeekGrid();
    });
  }

  if (els.diaryFontSelect) {
    els.diaryFontSelect.innerHTML = DIARY_FONTS.map(
      (f) => `<option value="${escapeAttr(f.id)}">${escapeHtml(f.label)}</option>`
    ).join("");
    els.diaryFontSelect.addEventListener("change", () => {
      ensureDiaryState();
      const v = els.diaryFontSelect.value;
      state.diaryFontId = VALID_DIARY_FONT_IDS.has(v) ? v : "nanum-pen";
      saveState(state);
      applyDiaryFontFromState();
    });
  }
  applyDiaryFontFromState();

  ensureProfileId();
  renderStickerPickerOnce();
  renderQuote();
  syncCalendarViewToToday();
  renderSidebar();
  applySectionVisibility();
})();
