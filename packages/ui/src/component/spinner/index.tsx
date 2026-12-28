import { cx } from "@styled-system/css"
import {
  spinnerRecipe,
  type SpinnerRecipeVariantProps,
} from "@styled-system/recipes"
import { type ComponentPropsWithoutRef, forwardRef } from "react"

import IconSpinnerLine from "@/icon/generated/IconSpinnerLine"

export type SpinnerProps = Omit<ComponentPropsWithoutRef<"span">, "children"> &
  SpinnerRecipeVariantProps

/**
 * 작업이 진행 중임을 알리는 회전 아이콘입니다.
 *
 * @prop {string} [aria-label] - 화면 읽기 프로그램이 읽을 작업 이름입니다. 기본값은 ‘로딩 중’입니다.
 * @prop {boolean | "true" | "false"} [aria-hidden] - 옆의 문구로 진행 상태를 이미 알리고 있다면 `true`로 지정해 중복 안내를 피합니다.
 *
 * @usage 데이터를 불러오는 동안처럼 진행률이나 남은 시간을 알기 어려울 때 사용합니다.
 * @usage 화면 일부만 갱신할 때는 어느 영역이 바뀌는지 알 수 있도록 결과가 나타날 자리에 표시합니다.
 * @usage 여러 작업이 동시에 진행된다면 ‘사진 업로드 중’처럼 무엇을 기다리는지 알 수 있는 문구를 곁들입니다.
 * @alternative 버튼을 눌러 시작한 작업의 중복 실행을 막으려면 Button (base-button)의 `loading`을 사용합니다.
 */
export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
  ({ className, size, ...props }, ref) => (
    <span
      role="status"
      aria-label="로딩 중"
      {...props}
      ref={ref}
      className={cx(spinnerRecipe({ size }), className)}
    >
      <IconSpinnerLine aria-hidden="true" focusable="false" />
    </span>
  ),
)

Spinner.displayName = "Spinner"
