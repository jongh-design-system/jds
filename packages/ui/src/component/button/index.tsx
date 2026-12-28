import { cx } from "@styled-system/css"
import {
  buttonRecipe,
  type ButtonRecipeVariantProps,
} from "@styled-system/recipes"
import { Slot } from "radix-ui"
import { Primitive } from "radix-ui/internal"
import type { ComponentPropsWithoutRef, ComponentRef } from "react"
import { forwardRef } from "react"

import { Spinner } from "@/component/spinner"

export type ButtonVariantProps = ButtonRecipeVariantProps

export type ButtonProps = ComponentPropsWithoutRef<typeof Primitive.button> &
  ButtonVariantProps & {
    loading?: boolean
  }

/**
 * 사용자가 화면에서 직접 작업을 실행할 수 있게 합니다.
 *
 * @prop {React.ReactNode} [children] - 버튼에 표시할 문구나 아이콘입니다. `asChild`를 쓰면 자식 요소 하나가 버튼 역할을 합니다.
 * @prop {React.MouseEventHandler<HTMLButtonElement>} [onClick] - 사용자가 버튼을 누르면 호출합니다.
 * @prop {"button" | "submit" | "reset"} [type] - 폼 안에서 제출이나 초기화 없이 동작을 실행하려면 `button`을 지정합니다.
 * @prop {boolean} [disabled] - 버튼을 누를 수 없게 합니다. `loading`이 켜져 있어도 버튼은 비활성화됩니다.
 * @prop {string} [aria-label] - 아이콘만 표시할 때 버튼의 동작을 이름으로 지정합니다.
 *
 * @usage 누른 뒤의 결과를 예상할 수 있도록 ‘변경 사항 저장’처럼 실행할 동작을 구체적으로 적습니다.
 * @usage 저장과 취소를 함께 제공한다면 저장을 `primary`로 강조하고 취소에는 `secondary`를 쓸 수 있습니다.
 * 삭제처럼 되돌리기 어려운 동작을 구분하려면 `destructive`를 사용합니다.
 * @state `loading` — 요청을 처리하는 동안 버튼에 진행 표시가 나타나고 다시 누를 수 없습니다.
 * @state `disabled` — 현재 실행할 수 없는 동작입니다. 먼저 해야 할 일이 있다면 버튼 옆에 안내합니다.
 * @alternative 다른 페이지로 이동하는 것이 목적이라면 목적지 주소가 있는 링크를 사용합니다.
 */
export const Button = forwardRef<
  ComponentRef<typeof Primitive.button>,
  ButtonProps
>(({ asChild, children, className, loading, ...props }, ref) => {
  const [variantProps, componentProps] = buttonRecipe.splitVariantProps(props)
  return (
    <Primitive.button
      asChild={asChild}
      ref={ref}
      className={cx(buttonRecipe(variantProps), className)}
      {...componentProps}
      disabled={loading || componentProps.disabled}
      aria-busy={loading || componentProps["aria-busy"]}
      data-loading={loading ? "" : undefined}
      {...(asChild &&
        loading && {
          "aria-disabled": true,
          onClickCapture(event) {
            event.preventDefault()
            event.stopPropagation()
          },
        })}
    >
      {loading ? (
        <Slot.Slottable child={children}>
          {(content) => (
            <>
              <span data-slot="button-label">{content}</span>
              <Spinner
                data-slot="button-spinner"
                size={variantProps.size}
                aria-hidden="true"
              />
            </>
          )}
        </Slot.Slottable>
      ) : (
        children
      )}
    </Primitive.button>
  )
})

Button.displayName = "Button"
