# keynote 섹션 구성 가이드

**"선언 → 공감 → 전개 → 전환 → 임팩트 → 행동"** 흐름.

코드 블록, 테이블 등 tech-journey 컴포넌트는 사용하지 않는다. 한 페이지에 하나의 메시지, 텍스트는 최소화, 여백으로 말한다.

## 필수 섹션

1. **hero-statement** — 핵심 메시지 한 문장 (배경색 있는 풀스크린)
2. *(자유 섹션)*
3. **cta-slide** — 마무리 + 행동 유도

## 컴포넌트 목록

| 컴포넌트 | 용도 | 텍스트량 |
|----------|------|---------|
| hero-statement | 주제 선언 | 한 문장 |
| big-number | 충격적 수치 | 숫자 1개 + 한 줄 |
| quote-slide | 인용구 | 1~2문장 + 출처 |
| split-visual | 텍스트 + 비주얼 | 제목 + 2~3줄 |
| statement-list | 핵심 논점 나열 | 3~5줄 순차 표시 |
| section-break | 분위기 전환 | 한 단어~한 문구 |
| cta-slide | 행동 유도 | CTA 문구 + 링크 |

## 배경색 전환 규칙

- `--s-bg`와 `--s-fg`를 `<section>` inline style로 오버라이드
- hero는 accent 색 배경 + 흰 텍스트
- section-break로 분위기 전환 시 배경색 변경
- 연속 2개 이상 같은 배경색 사용 가능 (흐름이 자연스러우면)
- 밝은 배경에서 어두운 배경으로 전환 시 section-break를 끼운다

## 권장 흐름 예시

**제품 비전 발표 (8p)**:
```
hero-statement(accent bg) → big-number → split-visual → section-break(dark) → statement-list → big-number → cta-slide
```

**사회적 메시지 (6p)**:
```
hero-statement → quote-slide → split-visual → split-visual → big-number → cta-slide
```

**스타트업 피칭 (10p)**:
```
hero-statement → big-number(문제 규모) → quote-slide(고객 목소리) → section-break → split-visual(솔루션) → split-visual(작동 방식) → big-number(성과) → statement-list(차별점) → section-break → cta-slide
```

## 데이터 요구사항

```
heroStatement: { text, subtitle? }
numbers: [{ value, suffix, decimals?, label }]
quotes: [{ text, source }]
visuals: [{ title, description, visualPlaceholder }]
statements: [{ text }]
sectionBreaks: [{ text, bg, fg }]
cta: { title, subtitle?, links: [{ label, url, primary? }] }
```

## data attribute 규약 (keynote 전용)

| attr | 역할 |
|------|------|
| `data-ks` | scale-in 애니메이션 (data-a 대신 사용) |
| `data-kn-stagger` | 컨테이너: 자식 `.kn-si`를 순차 표시 |
| `class="kn"` | 섹션에 배경색 적용 |
| `--s-bg`, `--s-fg` | 섹션 inline style로 배경/전경색 |

기존 `data-a`(fade-in), `data-cu`(countup), `data-d`(delay)도 그대로 사용 가능.
