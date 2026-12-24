import { createSlotRecipeContext } from "@styled-system/jsx"
import { selectRecipe } from "@styled-system/recipes"
import { Select as SelectPrimitive } from "radix-ui"
import {
  type ComponentPropsWithoutRef,
  type ElementRef,
  forwardRef,
} from "react"

import IconChevronDownLine from "@/icon/generated/IconChevronDownLine"
import { Icon } from "@/icon/Icon"

const { withContext, withRootProvider } = createSlotRecipeContext(selectRecipe)

const BaseTrigger = forwardRef<
  ElementRef<typeof SelectPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ children, ...props }, ref) => (
  <SelectPrimitive.Trigger ref={ref} {...props}>
    {children}
    <SelectPrimitive.Icon asChild>
      <Icon svg={IconChevronDownLine} size={16} />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
))

BaseTrigger.displayName = SelectPrimitive.Trigger.displayName

/**
 * 목록을 펼쳐 정해진 선택지 중 하나를 고르는 입력 요소입니다.
 *
 * @usage 평소에는 현재 값만 확인하고 바꿀 때만 다른 선택지를 살펴보는 경우에 적합합니다.
 * @usage 선택지를 그룹으로 나누었다면 목록을 닫은 뒤에도 선택한 값의 의미가 분명한지 확인합니다.
 * 서로 다른 그룹에 이름이 같은 항목이 있다면 그룹 이름도 함께 표시합니다.
 * @alternative 여러 항목을 함께 고를 수 있어야 한다면 Checkbox (base-checkbox)를 사용합니다.
 * @alternative 목록에 없는 값도 직접 입력할 수 있어야 한다면 TextField (base-textfield)를 사용합니다.
 */
export const Root = withRootProvider(SelectPrimitive.Root)
export const Group = SelectPrimitive.Group
export const Value = SelectPrimitive.Value

export const Trigger = withContext(BaseTrigger, "trigger")

export const ScrollUpButton = withContext(
  SelectPrimitive.ScrollUpButton,
  "scrollUpButton",
)

export const ScrollDownButton = withContext(
  SelectPrimitive.ScrollDownButton,
  "scrollDownButton",
)

export const ContentPrimitive = forwardRef<
  ElementRef<typeof SelectPrimitive.Content>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ position = "popper", children, ...props }, ref) => {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        ref={ref}
        position={position}
        data-position={position}
        sideOffset={4}
        {...props}
      >
        <ScrollUpButton />
        <Viewport data-position={position}>{children}</Viewport>
        <ScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
})

export const Content = withContext(ContentPrimitive, "content")

export const Viewport = withContext(SelectPrimitive.Viewport, "viewport")

export const ItemPrimitive = forwardRef<
  ElementRef<typeof SelectPrimitive.Item>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ children, ...props }, ref) => {
  return (
    <SelectPrimitive.Item ref={ref} {...props}>
      <Indicator />
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
})

export const Item = withContext(ItemPrimitive, "item")

export const Label = withContext(SelectPrimitive.Label, "label")

export const Separator = withContext(SelectPrimitive.Separator, "separator")

export const Indicator = withContext(
  SelectPrimitive.ItemIndicator,
  "itemIndicator",
)
