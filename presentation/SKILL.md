---
name: presentation
description: 발표 스크립트/주제/맥락을 입력받아 self-contained HTML 발표자료를 생성한다. 한 파일에 Tailwind CDN + 인라인 CSS/JS로 100vh 슬라이드 페이지를 구성하며, 청중·시간·깊이에 맞춰 섹션 구성을 동적으로 결정한다. 사용 시점 — "/presentation", "발표자료 만들어줘", "프레젠테이션 생성", "슬라이드/PPT/keynote 만들어줘", "발표 페이지 HTML로 뽑아줘". 사용하지 말 것 — 일반 문서 작성, 정적 사이트 빌드, 단순 마크다운 변환.
---

# presentation

발표 스크립트/맥락을 입력받아 self-contained HTML 발표자료를 생성한다.

## 트리거

`/presentation`, "발표자료 만들어줘", "프레젠테이션 생성"

## 워크플로우

### Phase 1: 입력 분석

사용자 입력(스크립트, 맥락, 주제 설명)을 분석하여 다음을 추출한다:

- **핵심 메시지**: 한 문장으로 요약 (Hero 타이핑 텍스트)
- **스토리 비트**: 전달하고 싶은 핵심 포인트들의 목록
- **데이터 포인트**: 수치, 비교 값, 지표 (메트릭 카드/바 차트에 사용)
- **코드 유무**: 코드 비교가 필요한지, 어떤 언어인지
- **교훈/인사이트**: 마무리에 전달할 메시지

### Phase 2: 섹션 구성 결정 (핵심)

**섹션 구성은 주제와 맥락에 따라 매번 달라져야 한다.** 아래 규칙을 따른다:

#### 필수 섹션 (고정)
- **첫 페이지**: Hero (핵심 메시지 + 대표 메트릭 2~3개)
- **마지막 페이지**: Footer (감사 + 키워드 태그)

#### 선택 섹션 (스토리 비트에서 결정)

각 스토리 비트를 아래 컴포넌트 중 가장 적절한 것에 매핑한다:

| 전달하려는 것 | 적합한 컴포넌트 | 예시 |
|-------------|-------------|------|
| 시스템/구조 개요 | service-grid | "5개 마이크로서비스 구성" |
| 변화 추이/트렌드 | bar-chart + 배경 카드 | "P99 레이턴시 악화 추이" |
| 단계별 진행 과정 | timeline (2~4개) | "3 Phase 개선" |
| 코드 변경 전후 | code-compare | "CSR → SSR 코드" |
| 기술 배경 설명 | collapsible | "코루틴이란?" |
| 비교 데이터 | data-table | "이미지 포맷별 비교" |
| 최종 성과 | 메트릭 그리드 + 배포 검증 테이블 | "LCP 62% 단축" |
| 핵심 교훈 | flip-card | "얻은 인사이트 4가지" |

#### 페이지 수 산정

페이지 수는 **발표 시간**과 **콘텐츠 밀도**로 결정한다. 하드코딩된 상한/하한은 없다.

**기준: 페이지당 1~1.5분**
- 5분 발표 → 4~6페이지
- 10분 → 8~12페이지
- 15분 → 12~16페이지
- 20분 → 15~20페이지
- 30분 → 22~30페이지

발표 시간을 모르면 콘텐츠 양으로 추정한다. 스크립트 1페이지(A4) ≈ 발표 2~3분.

사용자가 페이지 수를 명시하면 그것을 따른다.

#### 페이지 구성 원칙

- **한 페이지 = 하나의 메시지**. 청중이 한 화면에서 이해해야 할 것이 하나여야 한다.
- 하나의 메시지를 전달하는 데 필요한 컴포넌트가 100vh에 들어가면 한 페이지, 안 들어가면 쪼갠다.
- 두 메시지가 인과관계로 묶이면 한 페이지에 배치해도 된다 (예: 문제 상황 + 배경 데이터).
- 같은 주제라도 **청중, 발표 시간, 깊이**에 따라 구성이 달라진다.

#### 콘텐츠 밀도 규칙

**빈 슬라이드 금지.** 모든 페이지는 발표 시 1분 이상 이야기할 수 있는 충분한 콘텐츠가 있어야 한다.

| 컴포넌트 | 최소 콘텐츠 |
|----------|----------|
| big-number | 숫자 + **2~3줄 맥락/해석** + 출처 |
| quote-slide | 인용문 + 출처 + **1~2줄 발표자 해석** |
| split-visual | 제목 + **3~4줄 설명** + 비주얼 영역에 구체적 내용 |
| statement-list | 각 항목에 **제목 + 부연 1줄** (제목만 나열 금지) |
| section-break | 한 문구 (이것만 예외적으로 미니멀 허용) |
| hero-statement | 메인 문구 + 부제 + **맥락 1줄** |
| code-compare | 코드 + **제목 + 한줄 요약** |
| service-grid | 각 카드에 **이름 + 수치 + 부제** |
| bar-chart | **제목 + 각 행 라벨/값** |
| data-table | **헤더 + 행 데이터** (3행 이상) |
| flip-card | 앞면 **번호+제목**, 뒷면 **3줄 이상 설명** |

"미니멀 디자인"은 **텍스트가 적다는 뜻이 아니라 불필요한 장식이 없다는 뜻**이다.

#### 맥락에 따른 구성 차이 (같은 "CSR→SSR 전환" 주제)

**사내 기술 공유 (15분, 엔지니어 대상)** — 코드 중심:
```
Hero → CSR 워터폴 문제 → SSR 전환 코드(before/after) → 이미지 최적화(테이블+코드) → 결과 → 교훈 → Footer
```

**경영진 보고 (5분, 비개발자)** — 수치 중심, 코드 없음:
```
Hero(핵심 지표) → 문제(바차트) → 해결(한 줄 요약 + 결과 지표) → Footer
```

**컨퍼런스 발표 (30분, 심층)** — 스토리텔링:
```
Hero → 시스템 구조 → 문제 발견 경위 → 원인 분석(워터폴 다이어그램) → SSR 전환(배경지식+코드) → 이미지 최적화(포맷 비교+코드) → 캐시 전략 → 모니터링 구축 → 결과(단계별 배포 검증) → 교훈 → Footer
```

#### 맥락 파악

사용자가 맥락을 명시하지 않으면, 입력에서 추론한다:
- 코드 스니펫이 많으면 → 기술 청중, 코드 중심 구성
- 수치/지표 위주면 → 보고 목적, 간결한 구성
- 발표 스크립트(대본)가 있으면 → 스크립트의 섹션 구분을 따른다
- 판단이 어려우면 → 사용자에게 청중/시간/깊이를 질문한다

#### 텍스트 품질

- **억지 번역 금지**: 업계에서 영어로 통용되는 용어는 영어 그대로 쓴다. "고통점" ✗ → "Pain Point" ✓, "보일러플레이트 코드" → "Boilerplate" ✓. 어색한 한국어 번역보다 원어가 명확하면 원어를 쓴다.
- **간결한 제목**: 섹션 제목은 10자 이내. "왜 전환했는가"가 "Java 언어 전환의 동기와 배경"보다 낫다.
- **구어체와 문어체 구분**: 발표 스크립트가 구어체면 슬라이드 텍스트도 간결 구어체. 보고서면 문어체.

### Phase 3: 데이터 구조화

섹션 구성이 결정되면, 사용자 입력에서 각 컴포넌트에 필요한 데이터를 추출한다:

```
headlineMetrics: [{ value, suffix, label, detail? }]  // Hero
services: [{ name, value, unit, color, sub }]          // service-grid
chartRows: [{ label, width, value, color }]            // bar-chart
timeline: [{ phase, title, description, color }]       // timeline
codeBlocks: [{ key, code, language }]                  // code-compare
tableRows: [{ cells: string[] }]                       // data-table
resultMetrics: [{ label, value, suffix, detail }]      // results
lessons: [{ number, title, description, color }]       // flip-card
tags: string[]                                         // footer
```

### Phase 4: HTML 조립

#### 파일 읽기

다음 파일을 Read한다 (경로 prefix: `.claude/skills/presentation/`):

1. `base/theme-light.css`
2. `base/components.css`
3. `base/animations.js`
4. `base/highlight.js`

#### HTML 구조

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{제목}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    /* theme-light.css 내용 그대로 복사 */
    /* components.css 내용 그대로 복사 */
  </style>
</head>
<body>
  <div id="progress"></div>
  <nav id="nav"></nav>

  <!-- 섹션들 -->
  <section id="{id}" data-label="{표시명}" class="section">
    <div class="wrap">
      <!-- 컴포넌트 콘텐츠 -->
    </div>
  </section>
  ...

  <script>
    window.__CODE__ = { /* 코드 데이터 */ };
  </script>
  <script>/* highlight.js 내용 */</script>
  <script>/* animations.js 내용 */</script>
</body>
</html>
```

#### 필수 규칙

- **모든 `<section>`에 `class="section"` + `id` + `data-label` 필수**
- **`<script>` 순서**: `window.__CODE__` → highlight.js → animations.js
- **코드블록**: `<pre data-code="KEY" data-lang="언어">` (highlight.js가 자동 렌더링)

#### 레이아웃 규칙 (100vh 페이지에 맞추기)

| 상황 | 규칙 |
|------|------|
| 타임라인 2개 | `repeat(2, 1fr)` |
| 타임라인 3개 | `repeat(3, 1fr)` |
| 타임라인 4개 | `repeat(2, 1fr)` (2x2) |
| 타임라인 5개+ | 수직 리스트, 패딩 축소 |
| 플립카드 3개 | `repeat(3, 1fr)` 1행 |
| 플립카드 4개 | `repeat(4, 1fr)` 또는 2x2 |
| 플립카드 5개 | `repeat(3, 1fr)` (3+2) |
| Collapsible | compact: `padding:16px 20px`, 한 줄 |
| 코드블록 2개 병렬 | `grid-template-columns: 1fr 1fr` |
| 코드블록 1개 단독 | 전체 너비 |
| 한 페이지에 테이블+코드 | 테이블 먼저, 코드블록 아래 |

## data attribute 규약

| attr | 역할 | 처리 |
|------|------|------|
| `data-a` | 스크롤 fade-in | IO → `.v` 클래스 추가 |
| `data-d="N"` | fade-in 딜레이 | `transition-delay: N*0.1s` |
| `data-cu` | 카운트업 | IO → rAF 애니메이션 |
| `data-to` | 카운트업 목표값 | |
| `data-su` | 카운트업 suffix | |
| `data-dec` | 소수점 자릿수 | |
| `data-w` | bar 목표 너비 | IO → `style.width` |
| `data-stagger` | 격자 staggered reveal | 자식 `.svc`에 순차 `.v` |
| `data-bars` | 바 차트 컨테이너 | 자식 `.bar`에 순차 width |
| `data-code` | 코드 블록 데이터 키 | `window.__CODE__[key]` |
| `data-lang` | 하이라이팅 언어 | kotlin, java, typescript, python |
| `data-text` | 타이핑 텍스트 (id="typer") | setTimeout 루프 |

## 출력

HTML 생성이 완료되면 **저장 전에 사용자에게 저장 위치를 한 번 묻는다.**

예시:
```
발표자료가 준비됐습니다. 어디에 저장할까요?
(예: 바탕화면, ~/Documents, 현재 디렉토리 등)
```

사용자 응답을 경로로 변환한다:
- "바탕화면" / "데스크톱" → `~/Desktop/`
- "문서" → `~/Documents/`
- 절대/상대 경로 → 그대로 사용
- 미응답/빈 입력 → `~/Desktop/`

파일명: `{주제-slug}.html` (예: `redis-cache.html`, `meeting-keynote.html`)

## 검증

생성 후 agent-browser로 열어 각 섹션 스크린샷을 찍고:
- 모든 섹션이 100vh에 맞는지
- 콘텐츠가 잘리지 않는지
- 코드 하이라이팅이 정상인지
확인한다. 문제가 있으면 수정 후 재확인.
