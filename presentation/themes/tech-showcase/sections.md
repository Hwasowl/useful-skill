# tech-showcase 섹션 구성 가이드

**"기술 소개 → 벤치마크 → 비교 → 적용 방법 → 결론"** 흐름.

데이터와 수치로 "이 기술이 왜 좋은가"를 증명하는 구성. 코드 예시와 벤치마크 차트를 적극 활용한다.

## 필수 섹션

1. **hero-metric** — 핵심 수치 + 한줄 메시지
2. *(자유 섹션)*
3. **footer** — 태그 + 마무리

## 컴포넌트 목록

| 컴포넌트 | 용도 | 출처 |
|----------|------|------|
| hero-metric | 핵심 수치와 메시지 | base |
| service-grid | 기술 구성 요소 개요 | base |
| bar-chart | 벤치마크 수치 시각화 | base |
| benchmark-compare | 두 기술 나란히 비교 | tech-showcase 전용 |
| data-table | 상세 비교표 | base |
| code-compare | 적용 코드 전후 비교 | base |
| big-number | 핵심 성과 수치 | keynote |

## 페이지 수 규칙

SKILL.md 규칙과 동일. 발표 시간 기반 산정.

## 권장 흐름 예시

**제품 벤치마크 (10p)**:
```
hero-metric → service-grid(구성) → benchmark-compare(핵심 비교) → bar-chart(상세) → code-compare(적용) → big-number(결과) → footer
```

**기술 마이그레이션 (8p)**:
```
hero-metric(성과) → bar-chart(문제) → benchmark-compare(대안 비교) → code-compare(전환) → data-table(호환성) → big-number(결과) → footer
```

## 데이터 요구사항

```
headlineMetrics: [{ value, suffix, label, detail? }]
services: [{ name, value, unit, color, sub }]
chartRows: [{ label, width, value, color }]
benchmarks: [{ name, metrics: [{ label, value, unit }] }]  // benchmark-compare
tableRows: [{ cells: string[] }]
codeBlocks: [{ key, code, language }]
tags: string[]
```
