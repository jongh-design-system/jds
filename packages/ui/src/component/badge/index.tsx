import { cx } from "@styled-system/css"
import {
  badgeRecipe,
  type BadgeRecipeVariantProps,
} from "@styled-system/recipes"
import { type ComponentPropsWithoutRef, forwardRef } from "react"

export type BadgeProps = ComponentPropsWithoutRef<"span"> &
  BadgeRecipeVariantProps

/**
 * 항목 옆에 짧은 문구를 붙여 상태나 분류를 한눈에 구분할 수 있게 합니다.
 *
 * @prop {React.ReactNode} [children] - 배지에 표시할 상태나 분류입니다.
 *
 * @usage 여러 항목의 처리 상태를 비교할 때는 ‘검토 중’, ‘승인 완료’처럼 색을 보지 않아도 의미가 통하는 문구를 씁니다.
 * @usage 문구가 길면 끝이 잘립니다. 상태를 구분하는 단어를 앞에 두고, 이유나 다음에 할 일은 본문에 적습니다.
 * @alternative 사용자가 직접 승인하는 동작은 Button (base-button)으로 제공합니다.
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, children, ...props }, ref) => {
    const [variantProps, componentProps] = badgeRecipe.splitVariantProps(props)
    const styles = badgeRecipe(variantProps)

    return (
      <span
        ref={ref}
        className={cx(styles.root, className)}
        {...componentProps}
      >
        <span className={styles.label}>{children}</span>
      </span>
    )
  },
)

Badge.displayName = "Badge"
