import {
  expect,
  screen,
  userEvent,
  waitForElementToBeRemoved,
  within,
} from "storybook/test"

import { Button, Dialog, TextField } from "@/index"

import preview from "../../.storybook/preview"

const meta = preview.meta({
  title: "Base/Dialog",
  component: Dialog.Root,
  subcomponents: {
    Trigger: Dialog.Trigger,
    Portal: Dialog.Portal,
    Overlay: Dialog.Overlay,
    Content: Dialog.Content,
    Header: Dialog.Header,
    Title: Dialog.Title,
    Description: Dialog.Description,
    Footer: Dialog.Footer,
    Close: Dialog.Close,
  },
})

export const Primary = meta.story({
  render: () => {
    return (
      <Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>제목</Dialog.Title>
          <Dialog.Description>
            <p>내용</p>
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Root>
    )
  },
  play: async ({ canvasElement }) => {
    //canvasElement -> storybook의 #storybook-root
    //React portal API를 사용할 경우 다른곳에 렌더링
    //더 넓은 범위의 screen으로 테스트하는게 더 올바른 방법이라고 생각
    const canvas = within(canvasElement)
    const ButtonElement = canvas.getByRole("button")
    await userEvent.click(ButtonElement)
    const CloseElement = screen.getByText("Close")
    expect(CloseElement).not.toBeNull()

    await userEvent.click(CloseElement)

    await waitForElementToBeRemoved(CloseElement)
    expect(CloseElement).not.toBeInTheDocument()
  },
})

export const LongText = meta.story({
  render: () => {
    return (
      <>
        <span>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
          venenatis feugiat eros aliquam convallis. Donec tincidunt eros sed
          ligula tincidunt, sit amet tristique purus pulvinar. Donec maximus
          nunc vitae vestibulum cursus. Phasellus laoreet, velit non mollis
          semper, nunc dui accumsan orci, consequat accumsan libero quam ac est.
          Pellentesque habitant morbi tristique senectus et netus et malesuada
          fames ac turpis egestas. Phasellus ac turpis neque. Class aptent
          taciti sociosqu ad litora torquent per conubia nostra, per inceptos
          himenaeos. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Integer venenatis feugiat eros aliquam convallis. Donec tincidunt eros
          sed ligula tincidunt, sit amet tristique purus pulvinar. Donec maximus
          nunc vitae vestibulum cursus. Phasellus laoreet, velit non mollis
          semper, nunc dui accumsan orci, consequat accumsan libero quam ac est.
          Pellentesque habitant morbi tristique senectus et netus et malesuada
          fames ac turpis egestas. Phasellus ac turpis neque. Class aptent
          taciti sociosqu ad litora torquent per conubia nostra, per inceptos
          himenaeos. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Integer venenatis feugiat eros aliquam convallis. Donec tincidunt eros
          sed ligula tincidunt, sit amet tristique purus pulvinar. Donec maximus
          nunc vitae vestibulum cursus. Phasellus laoreet, velit non mollis
          semper, nunc dui accumsan orci, consequat accumsan libero quam ac est.
          Pellentesque habitant morbi tristique senectus et netus et malesuada
          fames ac turpis egestas. Phasellus ac turpis neque. Class aptent
          taciti sociosqu ad litora torquent per conubia nostra, per inceptos
          himenaeos. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Integer venenatis feugiat eros aliquam convallis. Donec tincidunt eros
          sed ligula tincidunt, sit amet tristique purus pulvinar. Donec maximus
          nunc vitae vestibulum cursus. Phasellus laoreet, velit non mollis
          semper, nunc dui accumsan orci, consequat accumsan libero quam ac est.
          Pellentesque habitant morbi tristique senectus et netus et malesuada
          fames ac turpis egestas. Phasellus ac turpis neque. Class aptent
          taciti sociosqu ad litora torquent per conubia nostra, per inceptos
          himenaeos.
        </span>
        <Dialog.Root>
          <Dialog.Trigger style={{ fontSize: "3.75rem" }}>Open</Dialog.Trigger>
          <Dialog.Content style={{ backgroundColor: "#0891b2" }}>
            <Dialog.Header>
              <Dialog.Title style={{ color: "#fee2e2" }}>Dialog</Dialog.Title>
              <Dialog.Description style={{ fontSize: "0.875rem" }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
                venenatis feugiat eros aliquam convallis. Donec tincidunt eros
                sed ligula tincidunt, sit amet tristique purus pulvinar. Donec
                maximus nunc vitae vestibulum cursus. Phasellus laoreet, velit
                non mollis semper, nunc dui accumsan orci, consequat accumsan
                libero quam ac est. Pellentesque habitant morbi tristique
                senectus et netus et malesuada fames ac turpis egestas.
                Phasellus ac turpis neque. Class aptent taciti sociosqu ad
                litora torquent per conubia nostra, per inceptos himenaeos.
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
                venenatis feugiat eros aliquam convallis. Donec tincidunt eros
                sed ligula tincidunt, sit amet tristique purus pulvinar. Donec
                maximus nunc vitae vestibulum cursus. Phasellus laoreet, velit
                non mollis semper, nunc dui accumsan orci, consequat accumsan
                libero quam ac est. Pellentesque habitant morbi tristique
                senectus et netus et malesuada fames ac turpis egestas.
                Phasellus ac turpis neque. Class aptent taciti sociosqu ad
                litora torquent per conubia nostra, per inceptos himenaeos.
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
                venenatis feugiat eros aliquam convallis. Donec tincidunt eros
                sed ligula tincidunt, sit amet tristique purus pulvinar. Donec
                maximus nunc vitae vestibulum cursus. Phasellus laoreet, velit
                non mollis semper, nunc dui accumsan orci, consequat accumsan
                libero quam ac est. Pellentesque habitant morbi tristique
                senectus et netus et malesuada fames ac turpis egestas.
                Phasellus ac turpis neque. Class aptent taciti sociosqu ad
                litora torquent per conubia nostra, per inceptos himenaeos.
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
                venenatis feugiat eros aliquam convallis. Donec tincidunt eros
                sed ligula tincidunt, sit amet tristique purus pulvinar. Donec
                maximus nunc vitae vestibulum cursus. Phasellus laoreet, velit
                non mollis semper, nunc dui accumsan orci, consequat accumsan
                libero quam ac est. Pellentesque habitant morbi tristique
                senectus et netus et malesuada fames ac turpis egestas.
                Phasellus ac turpis neque. Class aptent taciti sociosqu ad
                litora torquent per conubia nostra, per inceptos himenaeos.
              </Dialog.Description>
            </Dialog.Header>
          </Dialog.Content>
        </Dialog.Root>
      </>
    )
  },
})

export const SR = meta.story({
  render: () => {
    return (
      <>
        <Dialog.Root>
          <Dialog.Trigger>Open</Dialog.Trigger>
          <Dialog.Content closeIcon>
            <Dialog.Title>제목</Dialog.Title>
            <div tabIndex={0} role="document">
              <Dialog.Description>내용</Dialog.Description>
              <Dialog.Description asChild>
                <form onSubmit={(e) => e.preventDefault()}>
                  <TextField id="test" label="test" helperText="test중" />
                  <Dialog.Close asChild>
                    <Button type="submit">제출</Button>
                  </Dialog.Close>
                </form>
              </Dialog.Description>
            </div>
          </Dialog.Content>
        </Dialog.Root>
      </>
    )
  },
})
