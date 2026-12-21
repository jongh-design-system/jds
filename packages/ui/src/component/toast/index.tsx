"use client"

import { createSlotRecipeContext } from "@styled-system/jsx"
import { toastRecipe } from "@styled-system/recipes"
import { type ComponentPropsWithoutRef, forwardRef } from "react"

import IconXLine from "@/icon/generated/IconXLine"
import { Icon } from "@/icon/Icon"

import { badgeIcons } from "./icons"
import * as ToastPrimitive from "./primitive"

export {
  createToastManager,
  type ToastManager,
  type ToastOptions,
} from "./manager"
export { Portal, useToastManager } from "./primitive"

const { withRootProvider, withContext } = createSlotRecipeContext(toastRecipe)

export const Provider = withRootProvider(ToastPrimitive.Provider)

const Root = withContext(ToastPrimitive.Root, "root")
const Badge = withContext("span", "badge")
const Message = withContext("span", "message")
const Close = withContext("button", "close")

const ViewportPrimitive = forwardRef<
  HTMLDivElement,
  Omit<ComponentPropsWithoutRef<"div">, "children">
>((props, ref) => (
  <ToastPrimitive.Viewport {...props} ref={ref}>
    {(toast, close) => (
      <Root key={toast.id} toast={toast}>
        {toast.badge !== false && (
          <Badge data-slot="badge" data-type={toast.type} aria-hidden="true">
            <Icon svg={badgeIcons[toast.type]} size={20} />
          </Badge>
        )}
        <Message>{toast.message}</Message>
        <Close type="button" aria-label="알림 닫기" onClick={close}>
          <Icon svg={IconXLine} size={16} />
        </Close>
      </Root>
    )}
  </ToastPrimitive.Viewport>
))
ViewportPrimitive.displayName = "Toast.Viewport"

export const Viewport = withContext(ViewportPrimitive, "viewport")
