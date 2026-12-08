import { Button, Dialog, HStack, TextField, VStack } from "@jongh/ui"
import { useRef, useState } from "react"

export default function Profile() {
  const [name, setName] = useState("민서")
  const [draft, setDraft] = useState(name)
  const [open, setOpen] = useState(false)
  const [error, setError] = useState(false)
  const field = useRef<HTMLInputElement>(null)

  return (
    <main>
      <h1>프로필</h1>
      <p>현재 이름: {name}</p>
      <Dialog.Root
        open={open}
        onOpenChange={(next) => {
          if (next) {
            setDraft(name)
            setError(false)
          }
          setOpen(next)
        }}
      >
        <Dialog.Trigger asChild>
          <Button>이름 편집</Button>
        </Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>이름 편집</Dialog.Title>
          <Dialog.Description>
            프로필에 표시할 이름을 입력하세요.
          </Dialog.Description>
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              if (!draft.trim()) {
                setError(true)
                field.current?.focus()
                return
              }
              setName(draft.trim())
              setOpen(false)
            }}
          >
            <VStack gap="3">
              <TextField
                id="profile-name"
                label="이름"
                required
                ref={field}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                status={error ? "negative" : "normal"}
                helperText={error ? "이름을 입력하세요." : undefined}
              />
              <HStack gap="2">
                <Dialog.Close asChild>
                  <Button type="button" variant="secondary">
                    취소
                  </Button>
                </Dialog.Close>
                <Button type="submit">저장</Button>
              </HStack>
            </VStack>
          </form>
        </Dialog.Content>
      </Dialog.Root>
    </main>
  )
}
