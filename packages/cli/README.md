## ⚡ 주요 기능

`guide`는 명령을 실행한 프로젝트에 설치된 `@jongh/ui`에서 토큰, 컴포넌트, 공통 패턴을 읽습니다. 패키지에 `dist/docs/` 조회 데이터가 포함된 버전이 필요합니다.

### guide component

공개 컴포넌트의 선택 기준과 API를 조회합니다. 컴포넌트 이름만 입력하면 조회 가능한 섹션을 볼 수 있습니다.

```bash
npx @jongh/cli guide component
npx @jongh/cli guide component Button props
npx @jongh/cli guide component Checkbox best-practices
npx @jongh/cli guide component Select parts
npx @jongh/cli guide component Select.Item props
npx @jongh/cli guide component Select examples
```

### init

```bash
npx @jongh/cli init
```

- 사용자의 `tsconfig.json` 경로 설정에서 base alias를 찾습니다
- 이후 코드가 저장될 components, hooks, utils 경로를 `components.json`에 저장합니다

### add

```bash
npx @jongh/cli add [name]
```

- 원격 Registry에서 항목의 파일을 가져와 `components.json`에 명시된 경로에 저장합니다
- 컴포넌트 코드뿐 아니라 hook, util 파일과 패키지 의존성도 함께 처리합니다

### codemod: radix-ui-import

```bash
npx @jongh/cli radix-ui-import
```

- 최근 변경된 Radix UI의 설치 방식에 맞게 기존 코드를 자동으로 변환합니다
- 기존에 사용하던 import statement 방식에 따라 변경사항이 다를 수 있습니다

**변환 예시:**

```javascript
// before
import * as AccordionPrimitive from "@radix-ui/react-accordion"

// after
import { Accordion as AccordionPrimitive } from "radix-ui"
```

### guide pattern

여러 컴포넌트로 한 작업을 완성할 때 참고할 선택 기준과 사용 흐름을 조회합니다.

```bash
npx @jongh/cli guide pattern
npx @jongh/cli guide pattern edit-in-dialog
npx @jongh/cli guide pattern --project ./app/docs-v2
npx @jongh/cli guide pattern patterns/post-list --project ./app/docs-v2
```

공통 패턴은 설치된 UI 패키지의 `dist/docs/patterns/**/*.md`에서 읽습니다. 프로덕트 패턴은 지정한 프로젝트의 `src/**/*.pattern.md`에서 읽습니다. 파일의 첫 제목은 목록에 표시되고 파일 경로는 조회 이름이 됩니다. 프로덕트 메모를 수정하면 다음 조회에서 바로 반영됩니다.
