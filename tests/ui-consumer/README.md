# JDS 소비자 테스트

`workspace:*`로 연결한 `@jongh/ui`의 공개 엔트리와 기본 테마를 사용한다.
Turbo가 UI를 먼저 빌드하고, 소비자 앱이 `packages/ui/dist`의 타입과 JS, CSS를
사용해 빌드되면 Playwright로 Chromium에서 검사한다.

저장소 루트에서 실행한다.

```sh
pnpm install
pnpm --filter ui-consumer exec playwright install chromium
pnpm exec turbo run test:consumer
```

기본 테마와 반응형 간격, Dialog와 Toast 동작, CSS 로드 순서에 따른 가운데 정렬을 확인한다.
PR CI에서는 기존 Chromium 작업에서 한 번 실행한다. npm 패키징과 설치 과정은 검사 범위에서 제외한다.
