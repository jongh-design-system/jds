import { cx } from "@styled-system/css"
import {
  textfieldRecipe,
  type TextfieldRecipeVariantProps,
} from "@styled-system/recipes"
import type { ComponentPropsWithoutRef, ReactNode } from "react"
import { forwardRef } from "react"

export type TextFieldProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "size" | "width"
> & {
  leadingAddon?: ReactNode
  trailingAddon?: ReactNode
  label?: string
  helperText?: string
  required?: boolean
  id: string
} & TextfieldRecipeVariantProps

/**
 * 한 줄의 텍스트를 직접 입력하고 수정할 수 있습니다.
 *
 * @usage 입력을 시작하면 `placeholder`가 사라집니다. 입력 중에도 확인해야 하는 항목 이름은 라벨에, 형식과 길이 제한은 입력란 아래에 적습니다.
 * @state `normal` — 오류를 표시하지 않는 기본 상태입니다. 아직 검증하지 않은 값에도 사용합니다.
 * @state `negative` — 입력값을 수정해야 할 때 사용합니다. ‘숫자 6자리를 입력해 주세요’처럼 무엇을 고쳐야 하는지 안내합니다.
 * @alternative 미리 정해진 값 중 하나만 입력할 수 있다면 Select (base-select)를 사용합니다.
 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (props, ref) => {
    const [variantProps, componentProps] =
      textfieldRecipe.splitVariantProps(props)

    const {
      "aria-describedby": describedBy,
      className,
      leadingAddon,
      trailingAddon,
      label,
      helperText,
      id,
      required = false,
      ...rest
    } = componentProps

    const helperId = helperText ? `${id}-helper-text` : undefined
    const styles = textfieldRecipe(variantProps)
    return (
      <div className={styles.root}>
        {label && (
          <div className={styles.heading}>
            <label className={required ? "required" : ""} htmlFor={id}>
              {label}
            </label>
          </div>
        )}

        <div
          className={styles.container}
          data-disabled={rest.disabled ? "" : undefined}
        >
          {leadingAddon && <div>{leadingAddon}</div>}

          <input
            ref={ref}
            className={cx(styles.input, className)}
            required={required}
            id={id}
            aria-describedby={
              [describedBy, helperId].filter(Boolean).join(" ") || undefined
            }
            aria-invalid={variantProps.status === "negative" ? true : false}
            {...rest}
          />

          {trailingAddon && (
            <div className={styles.trailingButton}>{trailingAddon}</div>
          )}
        </div>

        {helperText && (
          <div className={styles.helper} id={helperId} aria-live="polite">
            {helperText}
          </div>
        )}
      </div>
    )
  },
)

TextField.displayName = "TextField"
