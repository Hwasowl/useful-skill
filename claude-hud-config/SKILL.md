---
name: claude-hud-config
description: 저장해 둔 claude-hud 상태 표시줄(statusline) 설정을 현재 환경에 그대로 적용한다. 한국어 라벨·색상·레이아웃이 담긴 config.json을 ~/.claude/plugins/claude-hud/ 에 복사하고, settings.json의 statusLine 배선까지 점검한다. 사용 시점 — "/claude-hud-config", "상태바 설정 옮겨줘", "claude-hud 내 설정으로", "새 PC에 상태바 적용", "hud 설정 복원". 사용하지 말 것 — claude-hud 최초 설치(플러그인 마켓 추가는 /claude-hud:setup 담당), 상태바 옵션을 새로 고르는 가이드(그건 /claude-hud:configure).
---

# claude-hud-config

저장해 둔 claude-hud 상태 표시줄 설정(한국어 라벨·색상·레이아웃)을 현재 환경에 적용한다.
새 PC·새 계정·재설치 후 "내가 보던 그 상태바"를 한 번에 복원하는 용도다.

## 트리거

`/claude-hud-config`, "상태바 설정 옮겨줘", "claude-hud 내 설정으로 맞춰줘", "새 PC에 상태바 적용"

## 적용 대상 2곳

claude-hud 설정은 두 군데에 나뉜다. 이 스킬은 둘 다 챙긴다.

| 대상 | 경로 | 역할 |
|---|---|---|
| **표시 설정 (본체)** | `~/.claude/plugins/claude-hud/config.json` | 한국어 라벨·색상·레이아웃. 이 스킬 폴더의 `config.json`이 정본. |
| **실행 배선** | `~/.claude/settings.json` 의 `statusLine` / `enabledPlugins` / `extraKnownMarketplaces` | claude-hud를 상태바로 실행하도록 연결. |

## 워크플로우

### Phase 1: 사전 점검

1. **CLAUDE 설정 디렉터리 확정** — `$CLAUDE_CONFIG_DIR`가 있으면 그것을, 없으면 `$HOME/.claude`(Windows는 `C:\Users\<user>\.claude`)를 기준 디렉터리로 잡는다. 이후 모든 경로는 이 기준.

2. **claude-hud 플러그인 설치 여부 확인** — `<config-dir>/plugins/cache/claude-hud/claude-hud/*/dist/index.js`가 존재하는지 본다.
   - **없으면**: 이 스킬은 플러그인을 설치하지 않는다. 사용자에게 *"먼저 `/claude-hud:setup`으로 플러그인을 설치하라"*고 안내하고 **중단**한다. (마켓플레이스 추가·플러그인 다운로드는 그 스킬의 책임.)
   - **있으면**: 다음 단계로.

### Phase 2: 표시 설정 적용 (핵심)

1. `<config-dir>/plugins/claude-hud/` 디렉터리가 없으면 생성한다.

2. 기존 `config.json`이 있으면 **덮어쓰기 전에 사용자에게 알린다** — 현재 값과 적용할 값(이 스킬 폴더의 `config.json`)의 차이를 짧게 보여주고 진행 여부를 확인한다. 사용자가 이미 "내 설정으로 맞춰줘"라고 명시했으면 바로 진행해도 된다.

3. 이 스킬 폴더의 `config.json`을 `<config-dir>/plugins/claude-hud/config.json`으로 복사한다.

> 이 `config.json`이 정본이다. 색상·언어·레이아웃을 바꾸고 싶으면 이 파일을 고친 뒤 다시 적용하거나, `/claude-hud:configure`로 바꾼 결과를 이 파일에 역반영해 레포에 커밋한다.

### Phase 3: 실행 배선 점검 (settings.json)

`<config-dir>/settings.json`을 읽어 아래 3개가 있는지 확인하고, 없으면 추가한다. **있으면 건드리지 않는다(특히 node 경로).**

1. **`statusLine`** — 없을 때만 추가. node 경로는 *현재 환경 기준으로* 해결한다:
   - 우선 PATH의 `node`를 쓰는 이식성 높은 형태를 기본으로 한다.

   ```json
   "statusLine": {
     "type": "command",
     "command": "bash -c 'plugin_dir=$(ls -d \"${CLAUDE_CONFIG_DIR:-$HOME/.claude}\"/plugins/cache/claude-hud/claude-hud/*/ 2>/dev/null | awk -F/ '\"'\"'{ print $(NF-1) \"\\t\" $(0) }'\"'\"' | sort -t. -k1,1n -k2,2n -k3,3n -k4,4n | tail -1 | cut -f2-); exec node \"${plugin_dir}dist/index.js\"'"
   }
   ```

   - PATH에 node가 없는 환경(일부 Windows)이라면 `node`를 실제 절대경로로 바꾼다. 예: `"/c/Program Files/nodejs/node"`. 사용자 환경의 node 위치를 먼저 확인(`which node` / `where node`)한 뒤 박는다.

2. **`enabledPlugins`** 에 `"claude-hud@claude-hud": true` 가 있는지.

3. **`extraKnownMarketplaces`** 에 `claude-hud` 항목이 있는지:
   ```json
   "claude-hud": { "source": { "source": "github", "repo": "jarrodwatts/claude-hud" } }
   ```

> settings.json은 JSON이므로 전체를 통째로 덮어쓰지 말고, 읽어서 누락 키만 병합 추가한다. 기존 hooks·permissions 등 다른 설정을 절대 건드리지 않는다.

### Phase 4: 마무리

1. 적용한 항목을 요약 보고한다 (config.json 복사됨 / statusLine 추가 또는 이미 존재 / 플러그인 활성 여부).
2. **Claude Code 재시작**을 안내한다. Windows는 전체 재시작이 필요하다(상태바는 재시작 후 새 설정으로 뜬다).

## 주의

- 이 스킬은 **플러그인 설치를 하지 않는다.** 설치는 `/claude-hud:setup`, 옵션 가이드 변경은 `/claude-hud:configure`. 이 스킬은 *저장된 config 적용*만 담당한다.
- settings.json의 node 경로는 환경마다 다르다. 그대로 복사하다 깨지면 `which node`로 실제 경로를 확인해 교정한다.
