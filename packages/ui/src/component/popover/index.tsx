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
