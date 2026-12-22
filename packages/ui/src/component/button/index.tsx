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
