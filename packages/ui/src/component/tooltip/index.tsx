import { tooltipRecipe } from "@styled-system/recipes"
import { Tooltip as TooltipPrimitive } from "radix-ui"
import { type ReactElement, useRef, useState } from "react"

const styles = tooltipRecipe()

export type TooltipProps = {
  children: ReactElement
  message: string
  trigger?: "hover" | "click"
  placement?: "top" | "bottom"
  defaultOpen?: boolean
}

/**
 * 화면 요소 옆에 짧은 설명을 띄워 그 의미나 동작을 알려 줍니다.
 *
 * @usage 버튼 이름만으로 동작을 알 수 있다면 단축키처럼 필요할 때만 확인해도 되는 정보를 덧붙일 수 있습니다.
 * @usage 누르면 바로 동작을 실행하는 요소에는 `hover`로 설명을 보여 줍니다. 설명을 여는 것이 유일한 동작이라면 `click`을 사용할 수 있습니다.
 * @alternative 툴팁을 열어야만 다음에 무엇을 해야 할지 알 수 있다면 해당 요소 옆에 안내를 항상 표시합니다.
 * @alternative 열린 영역에서 항목을 선택하거나 값을 입력해야 한다면 Popover (base-popover)를 사용합니다.
 */
export function Tooltip({
  children,
  message,
  trigger = "hover",
  placement = "bottom",
  defaultOpen = false,
}: TooltipProps) {
  const isClick = trigger === "click"
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [clickOpen, setClickOpen] = useState(defaultOpen)

  return (
    <TooltipPrimitive.Provider delayDuration={400}>
      <TooltipPrimitive.Root
        key={trigger}
        defaultOpen={defaultOpen}
        open={isClick ? clickOpen : undefined}
      >
        <TooltipPrimitive.Trigger
          asChild
          ref={isClick ? triggerRef : undefined}
          aria-expanded={isClick ? clickOpen : undefined}
          onClick={isClick ? () => setClickOpen(!clickOpen) : undefined}
        >
          {children}
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            className={styles.content}
            side={placement}
            sideOffset={4}
            collisionPadding={8}
            onEscapeKeyDown={isClick ? () => setClickOpen(false) : undefined}
            onPointerDownOutside={(event) => {
              // 트리거를 다시 누르면 위의 클릭 핸들러에서 한 번만 토글합니다.
              if (
                isClick &&
                event.target instanceof Node &&
                !triggerRef.current?.contains(event.target)
              ) {
                setClickOpen(false)
              }
            }}
          >
            {message}
            <TooltipPrimitive.Arrow className={styles.arrow} />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  )
}
