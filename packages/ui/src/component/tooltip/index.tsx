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
