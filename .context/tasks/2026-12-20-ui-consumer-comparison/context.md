---
title: Panda CSS 버전별 JDS 배포 패키지 비교
date: 2026-12-20
references:
  - kind: file
    value: packages/ui/BUNDLING.md
  - kind: file
    value: packages/ui/package.json
  - kind: file
    value: .github/workflows/ci.yml
  - kind: note
    value: 같은 앱에서 @jongh/ui 의존성만 바꿔 Panda CSS v1과 v2의 결과를 비교한다.
---

# Panda CSS 버전별 JDS 배포 패키지 비교

## What

`packages/ui`를 Panda CSS v2로 전환하고 같은 소비자 앱에서 npm에 배포한 v1 기반 JDS와 비교한다.

## Why

Storybook은 컴포넌트 소스를 직접 사용하므로 배포 과정에서 생기는 CSS 누락이나 적용 순서 문제를 놓칠 수 있다.

## Context

소비자에게 Panda 설치를 요구하지 않는다. JDS는 컴포넌트별 CSS와 전체 CSS, 테마를 배포한다. 최초 비교에는 npm의 `@jongh/ui@6.20261220.1`과 v2로 빌드한 tarball을 사용했다.

PR에서는 `tests/ui-consumer`가 `workspace:*`로 현재 브랜치의 UI를 참조한다. Turbo가 UI와 소비자 앱을 순서대로 빌드한 뒤 기존 Chromium 작업에서 Playwright를 실행한다.

## Done

두 패키지가 같은 소비자 테스트를 통과한다. PR에서는 현재 브랜치의 빌드 결과로 테마, 반응형 간격, Dialog와 Toast 동작, CSS 로드 순서에 따른 정렬을 검증한다. Chromatic에서 사용하는 Storybook이 v2로 빌드된다.
