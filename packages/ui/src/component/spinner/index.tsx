import { cx } from "@styled-system/css"
import {
  spinnerRecipe,
  type SpinnerRecipeVariantProps,
} from "@styled-system/recipes"
import { type ComponentPropsWithoutRef, forwardRef } from "react"

import IconSpinnerLine from "@/icon/generated/IconSpinnerLine"

export type SpinnerProps = Omit<ComponentPropsWithoutRef<"span">, "children"> &
  SpinnerRecipeVariantProps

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
