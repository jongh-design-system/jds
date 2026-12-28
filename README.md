<h1 align="center">JDS</h1>

<p align="center">React를 위한 UI 컴포넌트, 아이콘, 디자인 토큰</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@jongh/ui"><img src="https://img.shields.io/npm/v/@jongh/ui?logo=npm&amp;color=cb3837" alt="@jongh/ui npm 버전" /></a>
  <a href="https://github.com/jongh-design-system/jds/actions/workflows/ci.yml"><img src="https://github.com/jongh-design-system/jds/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://opensource.org/license/isc"><img src="https://img.shields.io/npm/l/@jongh/ui?color=64748b" alt="ISC 라이선스" /></a>
</p>

<p align="center">
  <a href="#사용-가이드"><strong>사용 가이드</strong></a>
  &nbsp;·&nbsp;
  <a href="#ai-에이전트">AI 에이전트</a>
  &nbsp;·&nbsp;
  <a href="https://dev--6683c8acf34b923f7227be4a.chromatic.com/">Storybook ↗</a>
  &nbsp;·&nbsp;
  <a href="#테마">테마</a>
  &nbsp;·&nbsp;
  <a href="./packages/ui/CHANGELOG.md">변경 이력</a>
</p>

## 설치 및 사용

React 18 이상을 사용하는 프로젝트에 `@jongh/ui`를 설치합니다.

```sh
pnpm add @jongh/ui
```

앱 진입점(`main.tsx` 등)에서 기본 테마를 불러옵니다.

```tsx
import "@jongh/ui/theme/default.css"
```

`<html>`의 `data-color-theme`에 테마 이름을 지정합니다.

```html
<html data-color-theme="default">
```

`@jongh/ui`에서 필요한 컴포넌트를 가져와 사용합니다.

```tsx
import { Button } from "@jongh/ui"

export default function App() {
  return <Button>확인</Button>
}
```

## 사용 가이드

```text
node_modules/@jongh/ui/dist/docs/
├── components/
│   ├── Button/
│   │   ├── docgen.json      # 사용 기준과 API
│   │   └── stories.json     # 사용 예제
│   └── …
├── tokens/                  # 토큰 선택 기준과 목록
│   ├── colors.mdx
│   ├── spacing.mdx
│   └── …
└── patterns/                # 화면 패턴
```

## AI 에이전트

AI 에이전트가 설치된 버전의 가이드를 참고하도록 프로젝트의 `AGENTS.md` 또는 `CLAUDE.md`에 다음 내용을 추가하세요.

```md
@jongh/ui로 UI를 구현하거나 수정할 때는 `node_modules/@jongh/ui/dist/docs/`에서 관련 문서를 읽으세요.
```

## 테마

테마를 바꾸려면 CSS 파일과 `data-color-theme` 값을 함께 변경하세요.

| 테마       | CSS                                    | 테마 선택                           |
| ---------- | -------------------------------------- | ----------------------------------- |
| 🔵 Default | `import "@jongh/ui/theme/default.css"` | `<html data-color-theme="default">` |
| 🟠 Orange  | `import "@jongh/ui/theme/orange.css"`  | `<html data-color-theme="orange">`  |
| 🟣 Purple  | `import "@jongh/ui/theme/purple.css"`  | `<html data-color-theme="purple">`  |

다크 모드를 켜려면 같은 `<html>` 요소에 `dark` 클래스를 추가합니다.

```html
<html data-color-theme="default" class="dark">
```
