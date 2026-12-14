# 오늘의 대회 코치 — Today's Contest Coach

> **상태: v1.1 완성, AWS Amplify 배포 완료 (2026-12-14).** 웹 Gemini 4 Neon(사고 수준 높음)으로 개선.
> 라이브 URL: https://today-contest-coach.amplify.app/
> GitHub 저장소: https://github.com/kimchikingdom/today-contest-coach
> 데이터 기준일: 2026-12-14 (확정 최고 기록 스냅샷)

AWS Amplify Your Ideas 해커톤(#daily-life-enhancement) 출품용 웹앱입니다.
Kaggle 참가자 **kimchikingdom**이 참가 중인 대회 9개의 마감일, 일일 제출 한도,
오늘 사용한 제출 횟수, 최고 점수/순위를 한곳에서 확인하는 데일리 트래커입니다.

## v1.1 변경 사항 (2026-12-11, 웹 Gemini)

- 대회 데이터 2026-12-14 기준 업데이트: Santa 124,502(669위) · Pokémon 920.7 ·
  Squares 22.0743919049(222위) · Generalist Gaming Agent 0.042 · Enveda 0.532 ·
  Name That LLM 0.588 · Quantum 1.59870 · NFL Writeup 제출 완료(v8 커널) ·
  Physical Engineering 미제출
- 필터 바(전체 / 30일 이내 마감 / 오늘 제출 가능 / 대기·미제출·특이사항) 추가
- D-day 배지, 제출 사용량 프로그레스 바, 순위 백분위 표시 개선
- 접근성 개선: skip-link, aria-live 상태 알림, prefers-reduced-motion 대응
- 로컬 검증 완료: `node --check` 통과, DOM 스텁 렌더링 테스트 통과
  (주요 데이터·D-day 표시 확인)

## 기능

- **대회 목록 (9개)**: 마감일(UTC), 상금, 일일 제출 한도, 최고 점수, 순위, 누적 제출 횟수
- **오늘 제출 기록**: 대회별 ＋/− 버튼으로 오늘 사용한 제출 횟수를 기록하고 남은
  횟수를 표시합니다. 날짜별 키로 `localStorage`에만 저장되며, 날짜가 바뀌면
  자동으로 초기화됩니다. (서버/백엔드 없음)
- **오늘의 체크리스트**: 마감일이 가까운 순서로 정렬된 항목
  (예: "오늘: Enveda CASMI26 — 마감 임박 (D-3), 오늘 제출 5회 남음").
  7일 이내는 빨간색, 30일 이내는 주황색으로 표시합니다.
- **진행 상황**: 대회별 최고 점수와 리더보드 상위 백분위(막대 그래프)를 표시합니다.
  Santa와 Squares는 점수가 낮을수록 좋습니다.

## 로컬 실행 방법

빌드 단계가 없습니다. 정적 파일 3개(`index.html`, `app.js`, `style.css`)만 있으면 됩니다.

```bash
cd ~/workspace/kaggle_work/ai_hackathons/amplify-app
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

또는 `index.html`을 브라우저로 직접 열어도 동작합니다(외부 리소스 없음).

## 데이터 출처

대회 정보는 2026-12-14 기준 Kaggle API 확인 값입니다.
출처: `~/workspace/kaggle_work/participating_competitions.md`.
최고 점수/순위는 정적 데이터이며, Kaggle API와 자동 연동되지 않습니다.

## 해커톤 제출을 위해 아직 부족한 것

1. ~~GitHub 저장소 + README~~ — 완료 (2026-12-11, kimchikingdom/today-contest-coach).
2. ~~AWS Amplify 배포 + 라이브 공개 URL~~ — 완료 (2026-12-14, https://today-contest-coach.amplify.app/). 심사 기간 동안 공개 URL 유지 필요.
3. **Amplify 스킬 설치 증명** — AWS Agent Toolkit에 Amplify 스킬을 설치하고
   사용했다는 증명이 제출 요건입니다.
4. **데모 영상 (3분 이내)** — 대본 준비됨 (`DEMO_VIDEO_SCRIPT.md`, 목표 2분 30초). 라이브 URL로 녹화 예정.
5. **500단어 이상 아티클** — 초안 준비됨 (`ARTICLE.md`, 2026-12-14 기준 갱신, 라이브 URL 포함).
6. ~~생년월일(DOB)~~ — 제공 완료 (2026-12-13, 18세 이상 자격 확인용).

## 제출 마감

프로젝트 제출 마감: **2027-01-15**.
상세 요건은 `../aws-amplify-your-ideas-application.md` 참조.
