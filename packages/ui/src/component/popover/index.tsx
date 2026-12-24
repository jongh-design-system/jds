import { popoverRecipe } from "@styled-system/recipes"
import { Popover as PopoverPrimitive } from "radix-ui"
import { type ReactElement, type ReactNode, useId } from "react"

const styles = popoverRecipe()

export type PopoverProps = Pick<
  PopoverPrimitive.PopoverProps,
  "defaultOpen" | "open" | "onOpenChange"
> & {
  children: ReactElement
  title?: string
  content: ReactNode
  placement?: "top" | "bottom"
}

/**
 * 보고 있던 항목 옆에 패널을 열어 상세 정보를 확인하거나 값을 선택할 수 있습니다.
 *
 * @usage 표에 표시할 열을 고르는 경우처럼 원래 화면을 보면서 설정을 바꿀 때 유용합니다.
 * 여러 항목을 연달아 고르는 경우에는 선택을 마칠 때까지 패널을 열어 둡니다.
 * @usage 패널 안의 선택지가 어디에 적용되는지 분명하지 않다면 제목에 적용 대상을 밝힙니다.
 * @alternative 짧은 설명만 덧붙이려면 Tooltip (base-tooltip)을 사용합니다.
 * @alternative 작업을 마치거나 취소할 때까지 배경 화면의 조작을 막아야 한다면 Dialog (base-dialog)를 모달로 사용합니다.
 */
export function Popover({
  children,
  title,
  content,
  placement = "bottom",
  defaultOpen,
  open,
  onOpenChange,
}: PopoverProps) {
  const id = useId()
  const triggerId = title ? undefined : (children.props.id ?? id)

  return (
    <PopoverPrimitive.Root
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
    >
      <PopoverPrimitive.Trigger asChild id={triggerId}>
        {children}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          className={styles.content}
          {...(triggerId && { "aria-labelledby": triggerId })}
          side={placement}
          sideOffset={8}
          collisionPadding={8}
        >
          {title && (
            <PopoverPrimitive.Title className={styles.title}>
              {title}
            </PopoverPrimitive.Title>
          )}
          {content}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}
