# UI와 CLI 배포

배포할 변경이 있으면 기능 브랜치에서 `pnpm changeset`을 실행하고, 사용자에게 달라지는 내용을 적은 `.changeset/*.md`를 코드와 함께 커밋합니다. UI와 CLI 중 하나만 선택해도 Changesets의 `fixed` 설정이 두 패키지를 함께 배포합니다.

Changeset이 `dev`에 들어오면 GitHub Actions가 릴리스 PR 하나에 두 패키지의 버전과 CHANGELOG를 반영합니다. 이 PR을 병합하면 해당 커밋에서 UI와 CLI를 빌드하고 npm에 배포합니다.

버전 형식은 `MAJOR.YYYYMMDD.N`입니다. 날짜는 릴리스 PR의 버전을 계산한 시점의 한국 날짜입니다. 같은 날 두 번째 배포는 마지막 숫자가 2가 됩니다. 새 날짜나 `major` 변경은 1부터 시작합니다. 어느 한 패키지에 호환성을 깨는 변경이 있으면 두 패키지의 major가 함께 올라갑니다.
