<h1 align="center">JDS</h1>

<p align="center">React를 위한 UI 컴포넌트, 아이콘, 디자인 토큰</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@jongh/ui"><img src="https://img.shields.io/npm/v/@jongh/ui?logo=npm&amp;color=cb3837" alt="@jongh/ui npm 버전" /></a>
  <a href="https://github.com/jongh-design-system/jds/actions/workflows/ci.yml"><img src="https://github.com/jongh-design-system/jds/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://opensource.org/license/isc"><img src="https://img.shields.io/npm/l/@jongh/ui?color=64748b" alt="ISC 라이선스" /></a>
</p>

<p align="center">
  <a href="#가이드"><strong>가이드</strong></a>
  &nbsp;·&nbsp;
  <a href="https://dev--6683c8acf34b923f7227be4a.chromatic.com/">Storybook ↗</a>
  &nbsp;·&nbsp;
  <a href="#테마">테마</a>
  &nbsp;·&nbsp;
  <a href="./packages/ui/CHANGELOG.md">변경 이력</a>
</p>

## 설치

React 18 이상을 지원합니다.

```sh
pnpm add @jongh/ui
```

## 스타일

앱 진입점(`main.tsx` 등)에서 사용할 테마를 불러오고, `<html>`에 같은 테마를 지정합니다.

```tsx
import "@jongh/ui/theme/default.css"
```

```html
<html data-color-theme="default">
```

컴포넌트를 가져올 때 전역 CSS 리셋을 포함한 공통 스타일과 해당 컴포넌트 스타일도 함께 적용됩니다.

## 빠른 시작

```tsx
import { Button } from "@jongh/ui"

export default function App() {
  return <Button>확인</Button>
}
```

## 가이드

설치한 버전에 맞는 토큰, 컴포넌트 API, 사용 예제, 화면 패턴을 패키지에 포함된 가이드에서 확인할 수 있습니다.

```text
node_modules/@jongh/ui/dist/docs/index.md
```

AI 코딩 도구에도 이 파일을 참조하도록 안내할 수 있습니다.

## 테마

테마 CSS를 불러온 다음 `<html>`의 `data-color-theme` 속성으로 테마를 선택합니다. 기본 테마인 Default는 파란색을 사용합니다.

| 테마       | CSS                                    | 테마 선택                           |
| ---------- | -------------------------------------- | ----------------------------------- |
| 🔵 Default | `import "@jongh/ui/theme/default.css"` | `<html data-color-theme="default">` |
| 🟠 Orange  | `import "@jongh/ui/theme/orange.css"`  | `<html data-color-theme="orange">`  |
| 🟣 Purple  | `import "@jongh/ui/theme/purple.css"`  | `<html data-color-theme="purple">`  |

다크 모드를 켜려면 같은 `<html>` 요소에 `dark` 클래스를 추가합니다.

```html
<html data-color-theme="default" class="dark">
```
