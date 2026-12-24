import { createSlotRecipeContext } from "@styled-system/jsx"
import { accordionRecipe } from "@styled-system/recipes"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { type ComponentPropsWithoutRef, ElementRef, forwardRef } from "react"

import IconChevronDownLine from "@/icon/generated/IconChevronDownLine"
import { Icon } from "@/icon/Icon"

const { withContext, withProvider } = createSlotRecipeContext(accordionRecipe)

/**
 * 접어 둔 내용 중 필요한 부분만 그 자리에서 펼쳐 읽을 수 있습니다.
 *
 * @usage 자주 묻는 질문처럼 내용을 펼치기 전에도 어떤 부분을 읽을지 고를 수 있는 경우에 적합합니다.
 * @usage 한 번에 한 항목만 보여 주려면 `type="single"`을 사용합니다. 다른 항목을 펼치면 이전 항목은 접힙니다.
 * 펼친 항목을 다시 눌러 접을 수 있게 하려면 `collapsible`을 함께 사용합니다.
 * @usage 여러 항목을 비교할 때는 `type="multiple"`을 사용합니다. 각 항목을 독립적으로 펼치고 접을 수 있습니다.
 * @alternative 처음부터 끝까지 순서대로 읽어야 한다면 각 항목을 일일이 펼칠 필요가 없도록 본문을 모두 보여 줍니다.
 * @alternative 선택한 항목에 따라 같은 영역의 내용을 바꾸려면 Tabs.Root (base-tabs)를 사용합니다.
 */
export const Root = withProvider(AccordionPrimitive.Root, "root")

export const Item = withContext(AccordionPrimitive.Item, "item")

export const Header = withContext(AccordionPrimitive.Header, "header")

const ContentWrapper = withContext("div", "contentWrapper")

const ContentPrimitive = forwardRef<
  ElementRef<typeof AccordionPrimitive.Content>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ children, ...props }, ref) => {
  return (
    <AccordionPrimitive.Content ref={ref} {...props}>
      <ContentWrapper>{children}</ContentWrapper>
    </AccordionPrimitive.Content>
  )
})

export const Content = withContext(ContentPrimitive, "content")

const TriggerPrimitive = forwardRef<
  ElementRef<typeof AccordionPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ children, ...props }, ref) => {
  return (
    <Header>
      <AccordionPrimitive.Trigger ref={ref} {...props}>
        {children}
        <Icon svg={IconChevronDownLine} size={16} />
      </AccordionPrimitive.Trigger>
    </Header>
  )
})

export const Trigger = withContext(TriggerPrimitive, "trigger")
