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

/**
 * 하던 일을 멈추지 않고도 읽을 수 있는 짧은 알림입니다.
 *
 * @usage 링크 복사처럼 화면만 봐서는 작업이 끝났는지 알기 어려울 때 사용합니다.
 * @usage 알림이 연달아 오면 하나씩 순서대로 표시됩니다. 앞선 알림이 사라져도 의미가 통하도록 각 문구에 대상과 결과를 함께 적습니다.
 * @alternative 사용자가 값을 고쳐야 한다면 알림이 사라진 뒤에도 원인을 볼 수 있도록 해당 입력란에 안내를 남깁니다.
 * @alternative 사용자의 응답을 받아야 다음 단계로 진행할 수 있다면 Dialog (base-dialog)를 사용합니다.
 */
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
