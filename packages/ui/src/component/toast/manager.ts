export interface ToastOptions {
  message: string
  type?: "default" | "success" | "error"
  badge?: boolean
  duration?: number
}

export interface ToastItem extends ToastOptions {
  id: string
  type: NonNullable<ToastOptions["type"]>
  status: "open" | "closing"
}

export const toastStore = Symbol("ToastStore")
export type ToastManager = ReturnType<typeof createToastManager>

export function createToastManager() {
  const queue: ToastItem[] = []
  const listeners = new Set<() => void>()
  let nextId = 0
  let timeout: ReturnType<typeof setTimeout> | undefined
  let startedAt = 0
  let elapsed = 0

  function notify() {
    listeners.forEach((listener) => listener())
  }

  function add({ type = "default", ...options }: ToastOptions) {
    const id = String(++nextId)
    queue.push({ ...options, id, type, status: "open" })
    if (queue.length === 1) notify()
    return id
  }

  function pause() {
    if (timeout === undefined) return
    clearTimeout(timeout)
    timeout = undefined
    elapsed += performance.now() - startedAt
  }

  function resume(duration: number) {
    const current = queue[0]
    if (timeout !== undefined || current?.status !== "open") return
    startedAt = performance.now()
    timeout = setTimeout(() => close(current.id), duration - elapsed)
  }

  function remove(id: string) {
    if (queue[0]?.id !== id) return
    queue.shift()
    elapsed = 0
    notify()
  }

  function close(id: string) {
    const index = queue.findIndex((item) => item.id === id)
    if (index < 0 || queue[index].status === "closing") return
    if (index > 0) {
      queue.splice(index, 1)
      return
    }

    pause()
    if (!listeners.size) return remove(id)
    queue[0] = { ...queue[0], status: "closing" }
    notify()
  }

  return {
    add,
    close,
    [toastStore]: {
      getSnapshot: (): ToastItem | undefined => queue[0],
      subscribe(listener: () => void) {
        listeners.add(listener)
        return () => listeners.delete(listener)
      },
      pause,
      resume,
      remove,
    },
  }
}
