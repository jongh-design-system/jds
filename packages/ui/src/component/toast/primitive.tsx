"use client"

import { Portal as PortalPrimitive } from "radix-ui"
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react"

import { createContext } from "@/hooks/createContext"
import { useComposedRefs } from "@/hooks/useComposedRefs"

import { type ToastItem, type ToastManager, toastStore } from "./manager"

interface ProviderProps {
  toastManager: ToastManager
  duration?: number
}

const [ManagerProvider, useManagerContext] =
  createContext<Required<ProviderProps>>("Toast.Provider")

export function Provider({
  duration = 3000,
  ...props
}: ProviderProps & { children: ReactNode }) {
  return <ManagerProvider {...props} duration={duration} />
}

export function useToastManager(): ToastManager {
  return useManagerContext("Toast.useToastManager").toastManager
}

export const Portal = PortalPrimitive.Root

export const Viewport = forwardRef<
  HTMLDivElement,
  Omit<ComponentPropsWithoutRef<"div">, "children"> & {
    children: (toast: ToastItem, close: () => void) => ReactNode
  }
>(({ children, ...props }, ref) => {
  const manager = useToastManager()
  const store = manager[toastStore]
  const toast = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    () => undefined,
  )

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      {...props}
      ref={ref}
    >
      {toast && children(toast, () => manager.close(toast.id))}
    </div>
  )
})
Viewport.displayName = "Toast.Viewport"

export const Root = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div"> & { toast: ToastItem }
>(({ toast, ...props }, forwardedRef) => {
  const { toastManager, duration: defaultDuration } =
    useManagerContext("Toast.Root")
  const store = toastManager[toastStore]
  const duration = toast.duration ?? defaultDuration
  const rootRef = useRef<HTMLDivElement>(null)
  const ref = useComposedRefs(forwardedRef, rootRef)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    if (toast.status === "closing") {
      const animations = root.getAnimations()
      if (!animations.length) return store.remove(toast.id)
      Promise.allSettled(
        animations.map((animation) => animation.finished),
      ).then(() => store.remove(toast.id))
      return
    }

    const doc = root.ownerDocument
    let hovered = root.matches(":hover")
    let focused = root.contains(doc.activeElement)
    function syncTimer(event?: Event) {
      if (event?.type === "mouseenter") hovered = true
      if (event?.type === "mouseleave") hovered = false
      if (event?.type === "focusin") focused = true
      if (event?.type === "focusout") focused = false
      if (hovered || focused || doc.hidden) store.pause()
      else store.resume(duration)
    }

    const events = ["mouseenter", "mouseleave", "focusin", "focusout"]
    events.forEach((event) => root.addEventListener(event, syncTimer))
    doc.addEventListener("visibilitychange", syncTimer)
    syncTimer()
    return () => {
      store.pause()
      events.forEach((event) => root.removeEventListener(event, syncTimer))
      doc.removeEventListener("visibilitychange", syncTimer)
    }
  }, [toast, store, duration])

  return (
    <div
      {...props}
      ref={ref}
      role="group"
      data-type={toast.type}
      data-state={toast.status}
    />
  )
})
Root.displayName = "Toast.Root"
