# general-talk 섹션 구성 가이드

**"도입 → 본론(2~5개 포인트) → 마무리"** 흐름.

기술이 아닌 일반 주제를 다루는 범용 발표. keynote 타이포를 재사용하되, 배경색 전환 없이 일관된 흰 배경으로 깔끔하게 구성한다.

## 필수 섹션

1. **hero-statement** — 핵심 메시지 한 문장 (흰 배경, 검은 텍스트)
2. *(자유 섹션)*
3. **cta-slide** — 마무리 + 행동 유도

## 컴포넌트 목록

| 컴포넌트 | 용도 | 출처 |
|----------|------|------|
| hero-statement | 주제 선언 | keynote |
| text-slide | 제목 + 본문 텍스트 | general-talk 전용 |
| big-number | 충격적 수치 | keynote |
| split-visual | 텍스트 + 비주얼 비교 | keynote |
| statement-list | 핵심 논점 나열 | keynote |
| quote-slide | 인용구 | keynote |
| cta-slide | 행동 유도 | keynote |

## 배경색 규칙

- **배경색 전환 없음** — 모든 섹션 흰 배경
- `--s-bg`, `--s-fg` 오버라이드를 사용하지 않는다
- section-break 사용하지 않음. 자연스러운 흐름 전환

## 권장 흐름 예시

**팀 문화 이야기 (10p)**:
```
hero-statement → big-number → text-slide → split-visual → statement-list → text-slide → quote-slide → split-visual → cta-slide
```

**지식 공유 (6p)**:
```
hero-statement → text-slide → split-visual → statement-list → quote-slide → cta-slide
```

## 데이터 요구사항

```
heroStatement: { text, subtitle? }
numbers: [{ value, suffix, decimals?, label }]
textSlides: [{ title, paragraphs[] }]
visuals: [{ title, description, visualPlaceholder }]
statements: [{ text, detail? }]
quotes: [{ text, source }]
cta: { title, subtitle?, links: [{ label, url, primary? }] }
```
