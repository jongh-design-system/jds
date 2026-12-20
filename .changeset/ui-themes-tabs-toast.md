---
"@jongh/ui": major
---

색상 테마를 분리했습니다. 사용할 테마의 CSS를 가져오고 `<html>`에 같은 이름의 `data-color-theme`을 지정하세요. 기존 `blue`는 `default`로, `carrot` 테마와 팔레트는 `orange`로 변경했습니다. 파란색 테마는 `import "@jongh/ui/theme/default.css"`와 `<html data-color-theme="default">`를 함께 사용하세요.

`Tabs`에 `pill` variant를 추가하고, 알림을 표시하는 `Toast` 컴포넌트를 추가했습니다.
