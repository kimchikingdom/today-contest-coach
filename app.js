// 오늘의 대회 코치 — 정적 데이터 (2026-12-14 확정 값, 스냅샷 동결)
// 백엔드 없음, 외부 API·라이브러리 없음. 오늘 제출 횟수만 localStorage에 저장.
"use strict";

const DATA_UPDATED_AT = "2026-12-14";

const COMPETITIONS = [
  {
    slug: "enveda-casmi26",
    name: "Enveda CASMI26 — Molecule ID From Mass Spectra",
    shortName: "Enveda CASMI26",
    deadline: "2026-12-14",
    reward: "$50,000",
    teams: 7319,
    rank: 1458,
    best: "0.532",
    metric: "MRR@25 (높을수록 좋음)",
    lowerIsBetter: false,
    dailyLimit: 5,
    totalSubs: 53,
    statusTag: "0.532 달성",
    statusTone: "good",
    note: "0.532 달성 (v34/v35 확정) · v36 채점 중 · 마감 2026-12-15 08:59 KST",
  },
  {
    slug: "physical-engineerings-last-exam",
    name: "Physical Engineering's Last Exam",
    shortName: "Physical Engineering's Last Exam",
    deadline: "2027-01-05",
    reward: "$400,000",
    teams: 223,
    rank: null,
    best: null,
    metric: "미확인 (규칙 확인 필요)",
    lowerIsBetter: false,
    dailyLimit: 1,
    totalSubs: 0,
    statusTag: "미제출",
    statusTone: "muted",
    note: "아직 미제출 — 규칙/NOTE.md 확인 후 시작",
  },
  {
    slug: "nfl-big-data-bowl-2027",
    name: "NFL Big Data Bowl 2027",
    shortName: "NFL Big Data Bowl 2027",
    deadline: "2027-01-06",
    reward: "$100,000",
    teams: 995,
    rank: null,
    best: null,
    bestDisplay: "Writeup 제출 완료",
    rankDisplay: "Writeup 심사 (순위 미집계)",
    metric: "Writeup 평가 (v8 커널 연결)",
    lowerIsBetter: false,
    dailyLimit: 5,
    totalSubs: 1,
    statusTag: "Writeup 제출 완료",
    statusTone: "done",
    note: "Writeup으로 제출 완료 (v8 커널 연결)",
  },
  {
    slug: "pokemon-ptcg-ai-battle",
    name: "The Pokémon Company PTCG AI Battle Challenge (Playground)",
    shortName: "Pokémon TCG AI Battle",
    deadline: "2027-01-08",
    reward: "Swag",
    teams: 1020,
    rank: 414,
    best: "920.7",
    metric: "cabt_bo3 (높을수록 좋음)",
    lowerIsBetter: false,
    dailyLimit: 5,
    totalSubs: 51,
    statusTag: "최고 920.7 유지",
    statusTone: "good",
    note: "최고 920.7 유지 — 단, 보상 Swag, 수확 체감 주의",
  },
  {
    slug: "name-that-llm",
    name: "Name That LLM",
    shortName: "Name That LLM",
    deadline: "2027-01-14",
    reward: "$50,000",
    teams: 9318,
    rank: 5481,
    best: "0.588",
    metric: "Balanced Accuracy (높을수록 좋음)",
    lowerIsBetter: false,
    dailyLimit: 5,
    totalSubs: 51,
    statusTag: null,
    statusTone: null,
    note: "최고 0.588 (v5, 12-12 확정) · v6 0.576 — T4 GPU",
  },
  {
    slug: "google-quantum-circuit-compilation",
    name: "Google Verifiable Quantum Circuit Compilation",
    shortName: "Google Quantum Circuit Compilation",
    deadline: "2027-01-20",
    reward: "$150,000",
    teams: 4593,
    rank: 4150,
    best: "1.59870",
    metric: "Google Quantum AI Metric",
    lowerIsBetter: false,
    dailyLimit: 5,
    totalSubs: 3,
    statusTag: null,
    statusTone: null,
    note: "brot=11/J=9 제출 완료, 1.59870 달성 (1.55230 → +0.046, ref 59694749)",
  },
  {
    slug: "santa-2026",
    name: "Santa 2026 — The Elf Calculator",
    shortName: "Santa 2026",
    deadline: "2027-01-28",
    reward: "$50,000",
    teams: 5664,
    rank: 669,
    best: "124,502",
    rankDisplay: "669위 / 5,664팀",
    metric: "총 명령어 수 (낮을수록 좋음)",
    lowerIsBetter: true,
    dailyLimit: 100,
    totalSubs: 10,
    statusTag: "669위",
    statusTone: "good",
    note: "최우선 — 124,502 달성(ref 59797279, 12-13), 669위 / 5,664팀",
  },
  {
    slug: "generalist-gaming-agent",
    name: "Generalist Gaming Agent",
    shortName: "Generalist Gaming Agent",
    deadline: "2027-03-01",
    reward: "$50,000",
    teams: 2533,
    rank: 2338,
    best: "0.042",
    metric: "Gaming generalist evaluation",
    lowerIsBetter: false,
    dailyLimit: 5,
    totalSubs: 4,
    statusTag: null,
    statusTone: null,
    note: "v2.4 제출 완료, 0.042 달성 (0.035 → +0.007, ref 59799363, 12-14 확정) — 마감 여유",
  },
  {
    slug: "squares-in-squares",
    name: "Squares in Squares",
    shortName: "Squares in Squares",
    deadline: "2027-07-18",
    reward: "$50,000",
    teams: 3063,
    rank: 222,
    best: "22.0743919049",
    metric: "점수 (낮을수록 좋음)",
    lowerIsBetter: true,
    dailyLimit: 10,
    totalSubs: 15,
    statusTag: "222위",
    statusTone: "good",
    note: "22.0743919049 달성(ref 59799097, 12-13), 222위 / 3,063팀",
  },
];

// ---------- 유틸리티 ----------
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function todayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// 마감일(UTC 23:59)까지 남은 일수. 오늘이 마감일이면 0.
function daysLeft(deadline) {
  const now = new Date();
  const [y, m, d] = deadline.split("-").map(Number);
  const deadlineUTC = Date.UTC(y, m - 1, d);
  const todayUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((deadlineUTC - todayUTC) / 86400000);
}

function urgency(days) {
  if (days < 0) return "closed";
  if (days <= 7) return "urgent";
  if (days <= 30) return "soon";
  return "ok";
}

function ddayBadgeText(days) {
  if (days < 0) return `마감 (D+${Math.abs(days)})`;
  if (days === 0) return "오늘 마감 · D-DAY";
  if (days <= 7) return `마감 임박 · D-${days}`;
  return `D-${days}`;
}

function fmtDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${y}년 ${Number(m)}월 ${Number(d)}일`;
}

function getBestText(comp) {
  if (comp.best !== null && comp.best !== undefined) {
    return comp.best;
  }
  if (comp.bestDisplay) {
    return comp.bestDisplay;
  }
  return "미제출";
}

function getRankText(comp) {
  if (comp.rank !== null && comp.rank !== undefined) {
    const topPct = ((comp.rank / comp.teams) * 100).toFixed(1);
    return `${comp.rank.toLocaleString()}위 / ${comp.teams.toLocaleString()}팀 (상위 ${topPct}%)`;
  }
  if (comp.rankDisplay) {
    return comp.rankDisplay;
  }
  return comp.totalSubs > 0 ? "순위 미확인" : "미제출";
}

function announce(message) {
  const region = document.getElementById("live-status");
  if (!region) return;
  region.textContent = "";
  window.requestAnimationFrame(() => {
    region.textContent = message;
  });
}

// ---------- localStorage: 오늘 제출 횟수 ----------
// 날짜별 키("today-coach-YYYY-MM-DD")를 사용해 자정이 지나면 자동 초기화된다.
function storageKey() {
  return "today-coach-" + todayKey();
}

function loadUsed() {
  try {
    const raw = localStorage.getItem(storageKey());
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveUsed(used) {
  try {
    localStorage.setItem(storageKey(), JSON.stringify(used));
  } catch {
    // 스토리지 접근이 제한된 환경에서도 앱 렌더링은 계속 유지
  }
}

const usedToday = loadUsed();
let activeFilter = "all";

function getSortedByDeadline() {
  return [...COMPETITIONS].sort((a, b) => daysLeft(a.deadline) - daysLeft(b.deadline));
}

function matchesFilter(comp) {
  const days = daysLeft(comp.deadline);
  const used = usedToday[comp.slug] || 0;
  const remaining = Math.max(0, comp.dailyLimit - used);

  if (activeFilter === "soon") {
    return days >= 0 && days <= 30;
  }
  if (activeFilter === "available") {
    return days >= 0 && remaining > 0;
  }
  if (activeFilter === "attention") {
    return (
      comp.totalSubs === 0 ||
      comp.statusTone === "pending" ||
      comp.statusTone === "done" ||
      comp.rank === null
    );
  }
  return true;
}

// ---------- 렌더링 ----------
function renderToday() {
  const daysOfWeek = ["일", "월", "화", "수", "목", "금", "토"];
  const now = new Date();
  document.getElementById("today-date").textContent =
    `${fmtDate(todayKey())} (${daysOfWeek[now.getDay()]})`;
}

function renderSummary() {
  const sorted = getSortedByDeadline();
  const activeComps = sorted.filter((c) => daysLeft(c.deadline) >= 0);

  const totalRemaining = activeComps.reduce(
    (sum, c) => sum + Math.max(0, c.dailyLimit - (usedToday[c.slug] || 0)),
    0
  );
  const totalLimit = activeComps.reduce((sum, c) => sum + c.dailyLimit, 0);
  const totalUsed = COMPETITIONS.reduce((sum, c) => sum + (usedToday[c.slug] || 0), 0);
  const urgentCount = activeComps.filter((c) => daysLeft(c.deadline) <= 7).length;
  const submittedCount = COMPETITIONS.filter((c) => c.totalSubs > 0).length;
  const totalCumulativeSubs = COMPETITIONS.reduce((sum, c) => sum + c.totalSubs, 0);
  const nearest = activeComps[0] || null;
  const nearestDays = nearest ? daysLeft(nearest.deadline) : null;

  const cards = [
    {
      num: `${totalRemaining.toLocaleString()}회`,
      label: "오늘 남은 제출",
      sub: `전체 일일 한도 ${totalLimit.toLocaleString()}회`,
      tone: "accent",
    },
    {
      num: `${totalUsed.toLocaleString()}회`,
      label: "오늘 사용한 제출",
      sub: totalUsed > 0 ? "로컬 브라우저에 기록됨" : "오늘 기록된 제출 없음",
      tone: totalUsed > 0 ? "ok" : "neutral",
    },
    {
      num: `${urgentCount}개`,
      label: "7일 이내 마감",
      sub: nearest ? `가장 임박: ${nearest.shortName} (${nearestDays === 0 ? "D-DAY" : `D-${nearestDays}`})` : "진행 중 대회 없음",
      tone: urgentCount > 0 ? "urgent" : "ok",
    },
    {
      num: `${submittedCount} / ${COMPETITIONS.length}`,
      label: "제출 완료 대회",
      sub: `누적 제출 총 ${totalCumulativeSubs.toLocaleString()}회`,
      tone: "info",
    },
  ];

  document.getElementById("summary").innerHTML = cards
    .map(
      (c) => `
      <div class="summary-card tone-${c.tone}">
        <div class="summary-label">${escapeHtml(c.label)}</div>
        <div class="summary-num">${escapeHtml(c.num)}</div>
        <div class="summary-sub">${escapeHtml(c.sub)}</div>
      </div>`
    )
    .join("");
}

function renderChecklist() {
  const list = document.getElementById("checklist");
  const sorted = getSortedByDeadline();

  list.innerHTML = sorted
    .map((c, idx) => {
      const days = daysLeft(c.deadline);
      const u = urgency(days);
      const used = usedToday[c.slug] || 0;
      const remaining = Math.max(0, c.dailyLimit - used);

      let actionText = "";
      let actionTone = "ok";
      if (days < 0) {
        actionText = "마감됨";
        actionTone = "closed";
      } else if (remaining > 0) {
        actionText = `오늘 ${remaining}회 남음`;
        actionTone = u === "urgent" ? "urgent" : "accent";
      } else {
        actionText = "오늘 한도 소진";
        actionTone = "empty";
      }

      const bestText = getBestText(c);
      const bestLabel = c.best !== null ? `최고 ${bestText}` : bestText;
      const statusChip = c.statusTag
        ? `<span class="status-pill status-${escapeHtml(c.statusTone || "info")}">${escapeHtml(c.statusTag)}</span>`
        : "";

      return `
        <li class="checklist-item ${u}">
          <span class="check-index" aria-hidden="true">${idx + 1}</span>
          <div class="check-main">
            <div class="check-title-row">
              <strong class="check-name">${escapeHtml(c.shortName)}</strong>
              <span class="badge ${u}">${escapeHtml(ddayBadgeText(days))}</span>
              ${statusChip}
            </div>
            <p class="check-meta">
              <span>${escapeHtml(bestLabel)}${c.lowerIsBetter ? " (낮을수록 좋음)" : ""}</span>
              <span aria-hidden="true">·</span>
              <span>마감 ${escapeHtml(fmtDate(c.deadline))}</span>
              <span aria-hidden="true">·</span>
              <span>누적 ${c.totalSubs}회</span>
            </p>
          </div>
          <span class="action-pill action-${actionTone}">${escapeHtml(actionText)}</span>
        </li>`;
    })
    .join("");
}

function renderFilterCounts() {
  const allCount = COMPETITIONS.length;
  const soonCount = COMPETITIONS.filter((c) => {
    const d = daysLeft(c.deadline);
    return d >= 0 && d <= 30;
  }).length;
  const availableCount = COMPETITIONS.filter((c) => {
    const d = daysLeft(c.deadline);
    const used = usedToday[c.slug] || 0;
    return d >= 0 && c.dailyLimit - used > 0;
  }).length;
  const attentionCount = COMPETITIONS.filter(
    (c) =>
      c.totalSubs === 0 ||
      c.statusTone === "pending" ||
      c.statusTone === "done" ||
      c.rank === null
  ).length;

  const labels = {
    all: `전체 (${allCount})`,
    soon: `30일 이내 마감 (${soonCount})`,
    available: `오늘 제출 가능 (${availableCount})`,
    attention: `대기 · 미제출 · 특이사항 (${attentionCount})`,
  };

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const key = btn.dataset.filter;
    if (labels[key]) {
      btn.textContent = labels[key];
    }
    const isActive = key === activeFilter;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function renderCompetitions() {
  const container = document.getElementById("competition-list");
  const emptyEl = document.getElementById("filter-empty");
  const sorted = getSortedByDeadline().filter(matchesFilter);

  emptyEl.hidden = sorted.length > 0;

  container.innerHTML = sorted
    .map((c) => {
      const days = daysLeft(c.deadline);
      const u = urgency(days);
      const used = usedToday[c.slug] || 0;
      const remaining = Math.max(0, c.dailyLimit - used);
      const usagePct = Math.min(100, Math.round((used / c.dailyLimit) * 100));
      const isClosed = days < 0;

      const bestText = getBestText(c);
      const rankText = getRankText(c);

      const tags = [];
      if (c.lowerIsBetter) {
        tags.push('<span class="status-pill status-direction">낮을수록 좋음 ↓</span>');
      }
      if (c.statusTag) {
        tags.push(
          `<span class="status-pill status-${escapeHtml(c.statusTone || "info")}">${escapeHtml(c.statusTag)}</span>`
        );
      }

      return `
        <article class="card ${u}" aria-label="${escapeHtml(c.shortName)} 대회 카드">
          <div class="card-header">
            <div class="card-badges">
              <span class="badge ${u}">${escapeHtml(ddayBadgeText(days))}</span>
              ${tags.join("")}
            </div>
            <h3>${escapeHtml(c.name)}</h3>
          </div>

          <div class="stat-strip">
            <div class="stat-box">
              <span class="stat-label">최고 점수</span>
              <strong class="stat-value ${c.best === null && !c.bestDisplay ? "is-muted" : ""}">${escapeHtml(bestText)}</strong>
            </div>
            <div class="stat-box">
              <span class="stat-label">현재 순위</span>
              <strong class="stat-value stat-value-sm ${c.rank === null ? "is-muted" : ""}">${escapeHtml(rankText)}</strong>
            </div>
          </div>

          <dl class="meta-list">
            <dt>마감일</dt>
            <dd>${escapeHtml(fmtDate(c.deadline))} <span class="sub-muted">(UTC 23:59)</span></dd>
            <dt>상금 · 보상</dt>
            <dd>${escapeHtml(c.reward)}</dd>
            <dt>평가 지표</dt>
            <dd>${escapeHtml(c.metric)}</dd>
            <dt>일일 한도</dt>
            <dd>${c.dailyLimit.toLocaleString()}회 / 일</dd>
            <dt>누적 제출</dt>
            <dd>${c.totalSubs.toLocaleString()}회</dd>
          </dl>

          <p class="card-note">${escapeHtml(c.note)}</p>

          <div class="submission-box">
            <div class="submission-top">
              <span class="submission-label">오늘 제출 사용량</span>
              <span class="remaining ${remaining === 0 ? "empty" : ""}">
                ${used} / ${c.dailyLimit}회 사용 · ${remaining}회 남음
              </span>
            </div>
            <div class="usage-track" role="progressbar" aria-label="${escapeHtml(c.shortName)} 오늘 제출 사용률" aria-valuenow="${used}" aria-valuemin="0" aria-valuemax="${c.dailyLimit}">
              <div class="usage-fill ${remaining === 0 ? "is-full" : ""}" style="width: ${usagePct}%"></div>
            </div>
            <div class="submission-controls">
              <button
                type="button"
                class="ctrl-btn"
                data-slug="${escapeHtml(c.slug)}"
                data-delta="-1"
                ${used === 0 || isClosed ? "disabled" : ""}
                aria-label="${escapeHtml(c.shortName)} 오늘 사용 횟수 1 줄이기"
              >−</button>
              <span class="ctrl-count" aria-live="off">${used}회</span>
              <button
                type="button"
                class="ctrl-btn ctrl-plus"
                data-slug="${escapeHtml(c.slug)}"
                data-delta="1"
                ${remaining === 0 || isClosed ? "disabled" : ""}
                aria-label="${escapeHtml(c.shortName)} 오늘 사용 횟수 1 늘리기"
              >＋</button>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function renderProgress() {
  const container = document.getElementById("progress-list");

  // 1순위: 순위가 확인된 대회 (상위 %가 좋은 순)
  // 2순위: 제출은 했으나 순위 미확인 / Writeup 대회 (누적 제출 많은 순)
  // 3순위: 미제출 대회
  const ranked = [...COMPETITIONS].sort((a, b) => {
    const groupA = a.rank !== null ? 0 : a.totalSubs > 0 ? 1 : 2;
    const groupB = b.rank !== null ? 0 : b.totalSubs > 0 ? 1 : 2;
    if (groupA !== groupB) return groupA - groupB;
    if (groupA === 0) return a.rank / a.teams - b.rank / b.teams;
    return b.totalSubs - a.totalSubs;
  });

  container.innerHTML = ranked
    .map((c) => {
      const days = daysLeft(c.deadline);
      const u = urgency(days);

      if (c.rank !== null) {
        const topPctNum = (c.rank / c.teams) * 100;
        const topPctText = topPctNum.toFixed(1);
        const barFill = Math.max(4, Math.min(100, Math.round(100 - topPctNum)));
        const tierClass = topPctNum <= 25 ? "tier-high" : topPctNum <= 60 ? "tier-mid" : "tier-base";

        return `
          <div class="progress-row">
            <div class="row-head">
              <div class="row-title">
                <strong>${escapeHtml(c.shortName)}</strong>
                <span class="badge ${u}">${escapeHtml(ddayBadgeText(days))}</span>
                <span class="rank-pill ${tierClass}">상위 ${topPctText}%</span>
                ${c.statusTag && c.statusTone === "pending" ? `<span class="status-pill status-pending">${escapeHtml(c.statusTag)}</span>` : ""}
              </div>
              <span class="best">최고 ${escapeHtml(c.best)}</span>
            </div>
            <div class="row-sub">
              <span>${c.rank.toLocaleString()}위 / ${c.teams.toLocaleString()}팀</span>
              <span>${escapeHtml(c.metric)} · 누적 제출 ${c.totalSubs.toLocaleString()}회</span>
            </div>
            <div class="bar" role="progressbar" aria-label="${escapeHtml(c.shortName)} 순위 위치 (상위 ${topPctText}%)" aria-valuenow="${barFill}" aria-valuemin="0" aria-valuemax="100">
              <div class="bar-fill ${tierClass}" style="width: ${barFill}%"></div>
            </div>
          </div>`;
      }

      if (c.totalSubs > 0) {
        const rightText = c.best !== null ? `최고 ${c.best}` : c.bestDisplay || "제출 완료";
        const rankLabel = c.rankDisplay || "순위 미확인";
        const tone = c.statusTone || "info";

        return `
          <div class="progress-row progress-row-unranked">
            <div class="row-head">
              <div class="row-title">
                <strong>${escapeHtml(c.shortName)}</strong>
                <span class="badge ${u}">${escapeHtml(ddayBadgeText(days))}</span>
                <span class="status-pill status-${escapeHtml(tone)}">${escapeHtml(rankLabel)}</span>
              </div>
              <span class="best">${escapeHtml(rightText)}</span>
            </div>
            <p class="row-note">${escapeHtml(c.metric)} · 누적 제출 ${c.totalSubs.toLocaleString()}회 · ${escapeHtml(c.note)}</p>
          </div>`;
      }

      return `
        <div class="progress-row progress-row-empty">
          <div class="row-head">
            <div class="row-title">
              <strong>${escapeHtml(c.shortName)}</strong>
              <span class="badge ${u}">${escapeHtml(ddayBadgeText(days))}</span>
              <span class="status-pill status-muted">미제출</span>
            </div>
            <span class="best is-muted">미제출</span>
          </div>
          <p class="row-note">아직 제출 기록이 없습니다. 마감 ${escapeHtml(fmtDate(c.deadline))} · 일일 한도 ${c.dailyLimit}회 · ${escapeHtml(c.note)}</p>
        </div>`;
    })
    .join("");
}

function renderAll() {
  renderToday();
  renderSummary();
  renderChecklist();
  renderFilterCounts();
  renderCompetitions();
  renderProgress();
}

// ---------- 이벤트 위임 ----------
document.getElementById("competition-list").addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-slug]");
  if (!btn || btn.disabled) return;

  const slug = btn.dataset.slug;
  const delta = Number(btn.dataset.delta);
  const comp = COMPETITIONS.find((c) => c.slug === slug);
  if (!comp) return;

  const current = usedToday[slug] || 0;
  const next = Math.min(comp.dailyLimit, Math.max(0, current + delta));
  if (next === current) return;

  usedToday[slug] = next;
  saveUsed(usedToday);
  renderAll();
  announce(`${comp.shortName} 오늘 사용 횟수가 ${next}회로 변경되었습니다. 남은 제출은 ${comp.dailyLimit - next}회입니다.`);
});

document.querySelector(".filter-bar").addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-filter]");
  if (!btn) return;

  activeFilter = btn.dataset.filter;
  renderFilterCounts();
  renderCompetitions();
});

document.getElementById("reset-today").addEventListener("click", () => {
  const hasAny = Object.values(usedToday).some((v) => v > 0);
  if (!hasAny) {
    announce("초기화할 오늘 제출 기록이 없습니다.");
    return;
  }
  if (window.confirm("오늘 사용한 제출 기록을 모두 초기화할까요?")) {
    Object.keys(usedToday).forEach((k) => delete usedToday[k]);
    saveUsed(usedToday);
    renderAll();
    announce("오늘 사용한 제출 기록을 모두 초기화했습니다.");
  }
});

// 초기 렌더링
renderAll();