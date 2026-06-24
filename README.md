# useful-skill

재사용 가능한 Claude Code 스킬 모음.

## presentation

발표 스크립트/맥락을 입력받아 self-contained HTML 발표자료를 생성하는 스킬.
스크롤 스냅 슬라이드, 카운트업, 코드 하이라이팅, 플립카드 등 컴포넌트 포함.

설치:
```
cp -r presentation ~/.claude/skills/presentation
```

이후 Claude Code에서 `/presentation` 또는 "발표자료 만들어줘"로 사용.

## claude-hud-config

저장해 둔 claude-hud 상태 표시줄(statusline) 설정을 현재 환경에 그대로 적용하는 스킬.
한국어 라벨·색상·레이아웃이 담긴 `config.json`을 `~/.claude/plugins/claude-hud/`에 복사하고,
`settings.json`의 `statusLine` 배선까지 점검한다. 새 PC·재설치 후 "내가 보던 상태바" 복원용.

> 플러그인 자체 설치는 `/claude-hud:setup`이 담당한다. 이 스킬은 *저장된 설정 적용*만 한다.

설치:
```
cp -r claude-hud-config ~/.claude/skills/claude-hud-config
```

이후 Claude Code에서 `/claude-hud-config` 또는 "상태바 설정 옮겨줘"로 사용.
