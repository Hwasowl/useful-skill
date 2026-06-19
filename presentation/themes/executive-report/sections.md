# executive-report 섹션 구성 가이드

**"핵심 요약(1장) → KPI(1장) → 상세(2~3장) → 제안(1장)"** 흐름.

경영진/상급자 보고 전용. 짧고 간결하며, 5분 보고에 4~6페이지. 코드 절대 없음, 기술 용어 최소화.

## 필수 섹션

1. **hero** — 보고 제목 + 핵심 수치 3개 (간결)
2. **metric-dashboard** — KPI 대시보드
3. *(상세 섹션 1~3개)*
4. **summary-card** — 제안/결론

## 컴포넌트 목록

| 컴포넌트 | 용도 | 출처 |
|----------|------|------|
| hero-metric | 핵심 요약 + 대표 수치 | base |
| metric-dashboard | KPI 대시보드 (4~6개) | executive-report 전용 |
| bar-chart | 트렌드/추이 시각화 | base |
| data-table | 상세 데이터 표 | base |
| summary-card | 제안/결론 bullet | executive-report 전용 |

## 금지 사항

- **코드 블록 사용 금지** (code-compare, collapsible 포함)
- **기술 용어 최소화** — 비개발자가 이해 가능한 용어 사용
- **keynote 컴포넌트 사용 금지** — `.exec-*` 클래스만 사용

## 페이지 수 규칙

5분 보고 기준 4~6페이지. 간결함이 핵심.

## 권장 흐름 예시

**분기 성과 보고 (5p)**:
```
hero-metric(핵심 3개) → metric-dashboard(KPI 6개) → bar-chart(추이) → data-table(상세) → summary-card(제안)
```

**프로젝트 상태 보고 (4p)**:
```
hero-metric(진행률) → metric-dashboard(KPI 4개) → data-table(항목별 상태) → summary-card(다음 단계)
```

## 데이터 요구사항

```
headlineMetrics: [{ value, suffix, label }]
kpis: [{ label, value, detail?, trend?, trendDirection? }]
chartRows: [{ label, width, value, color }]
tableRows: [{ cells: string[] }]
summary: { title, items: [{ text }] }
```
