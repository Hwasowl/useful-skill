# tech-journey 섹션 구성 가이드

기술 장애 해결, 성능 개선, 기술 도입 등 **"문제 → 분석 → 해결 → 결과 → 교훈"** 스토리라인.

## 필수 섹션 (순서 고정)

1. **hero-metric** — 핵심 지표 3개 + 타이핑 효과 제목
2. *(자유 섹션 3~6개)*
3. **flip-card** — 교훈 카드 3~5개
4. **footer** — 감사 + 키워드 태그

## 권장 섹션 (자유 조합, 순서 권장)

| 순서 | 컴포넌트 | 용도 | 예시 |
|------|----------|------|------|
| 2 | service-grid | 시스템 구조 시각화 | 호출 대상 서비스 5개 |
| 3 | bar-chart + card | 문제 배경 (Why Now) | P99 레이턴시 추이 |
| 4 | timeline-vertical | 개선 단계 타임라인 | Phase 0~3 |
| 5~7 | code-compare + collapsible | Phase별 기술 상세 | Before/After 코드 |
| 8 | hero-metric 변형 (결과 지표) | 결과 수치 + 배포 검증 | P99, TPS, 에러율 |

## 데이터 요구사항

스킬이 사용자 입력에서 추출해야 하는 데이터:

- **headlineMetrics** (3개): `{ value, suffix, label }` — Hero에 사용
- **services** (N개): `{ name, value, unit, color, sub }` — 시스템 구조
- **timeline** (N개): `{ phase, title, description, color }` — 타임라인
- **codeBlocks** (최소 1쌍): `{ before, after, language, beforeTitle, afterTitle }` — 코드 비교
- **lessons** (3~5개): `{ number, title, description, color }` — 교훈
- **resultMetrics** (3~4개): `{ label, value, suffix, detail }` — 결과 섹션
- **tags** (5~8개): 키워드 문자열 배열 — Footer

## 섹션 ID 규약

모든 `<section>`에 `id`와 `data-label` 필수:
- `id`: 영문 kebab-case (hero, architecture, why-now, timeline, phase01, phase2, results, lessons, footer)
- `data-label`: 한국어 표시명 (내비게이션 dot에 표시)
