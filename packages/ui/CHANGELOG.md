# @jongh/ui

## 7.20261231.1

### Major Changes

- 86f734c: `Icon`의 `size`는 이제 `16`과 `24`만 지원합니다. `size={12}` 또는 `size={20}`을 사용한 곳은 `16`이나 `24`로 변경하세요. 기본값은 `24`로 유지됩니다.

  기존 아이콘 8개의 선 두께를 1.5px로 통일하고 `IconCheckLine`, `IconExclamationLine`, `IconInfoLine`을 추가했습니다. `Toast`의 배지 아이콘은 20px에서 24px로 커졌습니다.

## 6.20261228.1

### Minor Changes

- 91e54bb: 설치한 UI 버전의 Storybook 문서를 `dist/docs/`에 포함합니다. 컴포넌트별 API와 예제는 `components/<이름>/docgen.json`과 `stories.json`에서, 토큰 사용 기준과 목록은 `tokens/*.mdx`에서 확인할 수 있습니다. 기존 `index.md`, `components.json`, `tokens.json`은 더 이상 제공하지 않습니다.

## 6.20261222.3

### Minor Changes

- 091bc6a: `Popover`를 추가했습니다. 트리거를 클릭하면 위나 아래에 패널이 열립니다. `content`에 입력 필드나 선택 항목을 넣고, `open`과 `onOpenChange`로 열림 상태를 제어할 수 있습니다. 패널의 접근성 이름은 `title`을 지정하면 해당 제목을, 생략하면 트리거의 이름을 사용합니다.

## 6.20261222.2

### Minor Changes

- c711858: 마우스를 올리거나 클릭하면 짧은 설명을 보여 주는 `Tooltip`을 추가했습니다. `placement`로 설명을 위나 아래에 표시할 수 있고, `defaultOpen`을 지정하면 처음부터 툴팁이 열립니다.

## 6.20261222.1

### Minor Changes

- 5b1d4e8: 작업 진행 상태를 표시하는 `Spinner`와 `IconSpinnerLine`을 추가했습니다. `Button`에 `loading`을 지정하면 버튼 너비를 유지하면서 스피너를 표시하고 중복 클릭을 막습니다.

  `Button`에 배경과 테두리가 없는 `ghost` 스타일을 추가했습니다. `outline` 버튼과 `Dialog.Content`의 테두리가 보이지 않던 문제도 수정했습니다.

## 6.20261221.2

### Patch Changes

- ae234ac: 내부 스타일 생성 도구를 Panda CSS 2로 업데이트했습니다. 기존 컴포넌트와 테마를 그대로 사용할 수 있으며, 앱에 Panda CSS를 따로 설치할 필요가 없습니다.

  TypeScript 6에서 `skipLibCheck: false`로 선언 파일까지 검사하면 타입 검사 시간이 늘어날 수 있습니다.

## 6.20261221.1

### Patch Changes

- bb12a34: `Select.Trigger`를 처음 렌더링할 때 화살표가 보이지 않거나 `Primitive.span.Slot` 오류가 발생하던 문제를 수정했습니다. `radix-ui` 의존성 범위를 `^1.9.0`으로 올렸습니다.

## 6.20261220.1

### Major Changes

- 54b4a3d: 색상 테마를 분리했습니다. 사용할 테마의 CSS를 가져오고 `<html>`에 같은 이름의 `data-color-theme`을 지정하세요. 기존 `blue`는 `default`로, `carrot` 테마와 팔레트는 `orange`로 변경했습니다. 파란색 테마는 `import "@jongh/ui/theme/default.css"`와 `<html data-color-theme="default">`를 함께 사용하세요.

  `Tabs`에 `pill` variant를 추가하고, 알림을 표시하는 `Toast` 컴포넌트를 추가했습니다.

## 5.20261208.1

### Minor Changes

- 179a965: Read the token reference, component API and examples, and shared interaction patterns in the installed UI package at `dist/docs/index.md`.

### Patch Changes

- 179a965: 공개 타입을 소비자 프로젝트에서 해석할 수 있게 패키징하고 TextField의 aria-describedby가 실제 설명 요소를 참조하도록 수정했습니다.

## 5.20261207.1

### Minor Changes

- 8bef0e7: Query design tokens with `guide <category> [section]` and public React components with `guide component <name> [section]`. The CLI includes the guides generated from the matching UI version and works offline. UI and CLI now share a release version. UI consumers on the 2.x line can update their dependency range to 5.x to receive this release.

## 2.20260914.1

### Minor Changes

- Add the `@jongh/ui/tokens.stylex` entry point so StyleX consumers can use the existing design tokens through the UI package's CSS variables. Existing consumers do not need to migrate.

## 2.20260905.2

### Minor Changes

- e14077b: Adds a built-in icon system to `@jongh/ui`, including the `Icon` component and seven exported line icons with supported sizing, semantic foreground colors, and standard SVG props. Existing UI components now use these icons internally, and consumers do not need to migrate.

## 2.20260905.1

### Patch Changes

- cc56c6f: Fixes distributed UI recipe modules failing during import with `p is not a function` by ensuring Panda runtime helpers are initialized independently of the public entry. The CLI package is republished with the corresponding updated package artifacts. No migration is required.

## 2.20260902.1

### Major Changes

- 4527f23: Make `@jongh/ui` the canonical source for components, design tokens, responsive layout primitives, and component-scoped CSS. The Panda/Tailwind implementation choice and `Chip` are removed; migrate `Chip` usages to `Badge`, import components from the package root, and load `@jongh/ui/theme/blue.css` or `@jongh/ui/theme/purple.css` when selecting a color theme.

## 1.6.5

### Patch Changes

- Updated dependencies [2b064ae]
  - panda-animation@0.1.0

## 1.6.4

### Patch Changes

- Updated dependencies [7b2feec]
  - panda-animation@0.0.2

## 1.6.3

### Patch Changes

- Updated dependencies [412a4ca]
  - @jongh/panda-preset@1.4.0

## 1.6.2

### Patch Changes

- Updated dependencies [cb4aefa]
  - @jongh/panda-preset@1.3.0

## 1.6.1

### Patch Changes

- Updated dependencies [fc499b8]
  - @jongh/panda-preset@1.2.0

## 1.6.0

### Minor Changes

- a27c196: add fadeIn keyframes in preset

### Patch Changes

- Updated dependencies [a27c196]
  - @jongh/panda-preset@1.1.0

## 1.5.22

### Patch Changes

- Updated dependencies
  - @jongh/panda-preset@1.0.0
