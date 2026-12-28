"use client"

import { createSlotRecipeContext } from "@styled-system/jsx"
import { tabsRecipe } from "@styled-system/recipes"
import { Tabs as TabsPrimitive } from "radix-ui"
import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  forwardRef,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react"

const { withContext, withProvider } = createSlotRecipeContext(tabsRecipe)

/**
 * 같은 화면에서 탭을 바꿔 가며 관련 정보를 한 주제씩 살펴볼 수 있습니다.
 *
 * @usage 상품 상세 정보와 후기처럼 원하는 내용을 순서에 관계없이 골라 볼 수 있는 경우에 적합합니다.
 * @usage 탭을 바꿔도 계속 확인해야 하는 정보는 전환되는 영역 밖에 둡니다.
 * @alternative 여러 부분을 함께 펼쳐 놓고 비교하려면 Accordion (base-accordion)의 `type="multiple"`을 사용합니다.
 * @alternative 선택한 값을 양식에 제출하는 것이 목적이라면 Select (base-select)를 사용합니다.
 */
export const Root = withProvider(TabsPrimitive.Root, "root")

export const List = withContext(TabsPrimitive.List, "list")

/** @prop {boolean} [disabled] - 이 탭을 선택할 수 없게 합니다. */
export const Trigger = withContext(TabsPrimitive.Trigger, "trigger")

const IndicatorPrimitive = forwardRef<
  HTMLSpanElement,
  ComponentPropsWithoutRef<"span">
>(({ style, ...props }, forwardedRef) => {
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const [rect, setRect] = useState({ left: 0, width: 0 })

  useImperativeHandle(
    forwardedRef,
    () => indicatorRef.current as HTMLSpanElement,
  )

  useLayoutEffect(() => {
    const indicator = indicatorRef.current
    const list = indicator?.parentElement

    if (!list) return

    const update = () => {
      const activeTrigger = list.querySelector<HTMLElement>(
        '[role="tab"][data-state="active"]',
      )

      setRect(
        activeTrigger
          ? { left: activeTrigger.offsetLeft, width: activeTrigger.offsetWidth }
          : { left: 0, width: 0 },
      )
    }

    const mutationObserver = new MutationObserver(update)
    mutationObserver.observe(list, {
      attributes: true,
      attributeFilter: ["data-state"],
      subtree: true,
    })

    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(list)
    list
      .querySelectorAll<HTMLElement>('[role="tab"]')
      .forEach((trigger) => resizeObserver.observe(trigger))

    update()

    return () => {
      mutationObserver.disconnect()
      resizeObserver.disconnect()
    }
  }, [])

  return (
    <span
      {...props}
      aria-hidden="true"
      ref={indicatorRef}
      style={
        {
          ...style,
          "--tabs-indicator-left": `${rect.left}px`,
          "--tabs-indicator-width": `${rect.width}px`,
        } as CSSProperties
      }
    />
  )
})

IndicatorPrimitive.displayName = "TabsIndicator"

export const Indicator = withContext(IndicatorPrimitive, "indicator")

export const Content = withContext(TabsPrimitive.Content, "content")
