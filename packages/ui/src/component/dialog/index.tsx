import { css } from "@styled-system/css"
import { createSlotRecipeContext } from "@styled-system/jsx"
import { dialogRecipe } from "@styled-system/recipes"
import { Dialog } from "radix-ui"
import { forwardRef } from "react"

import IconXLine from "@/icon/generated/IconXLine"
import { Icon } from "@/icon/Icon"

const { withContext, withRootProvider } = createSlotRecipeContext(dialogRecipe)

/**
 * 현재 화면 위에 별도의 창을 열어 사용자가 한 가지 작업에 집중할 수 있게 합니다.
 *
 * @usage 변경 사항을 버릴지 결정해야 하는 경우처럼 응답을 받기 전까지 배경 화면의 조작을 막으려면 모달로 엽니다.
 * @usage 무엇을 결정해야 하는지 제목에 적고, 선택에 따른 결과를 본문에 설명합니다.
 * 작성한 내용이 사라지는 경우라면 ‘계속 작성하기’와 ‘변경 사항 버리기’처럼 결과가 드러나는 문구로 선택지를 구분합니다.
 * @alternative 화면의 특정 항목을 보면서 그 자리에서 값을 고르려면 Popover (base-popover)를 사용합니다.
 * @alternative 응답을 받을 필요 없이 작업 결과만 잠시 알리려면 Toast (base-toast)를 사용합니다.
 */
export const Root = withRootProvider(Dialog.Root)

export const Portal = withContext(Dialog.Portal, "portal")

export const Overlay = withContext(Dialog.Overlay, "overlay")

export const Header = withContext("div", "header")

const CloseIcon = withContext(Dialog.Close, "close")

export const Close = Dialog.Close //pure logic for close dialog

export const ContentPrimitive = forwardRef<
  React.ElementRef<typeof Dialog.Content>,
  React.ComponentPropsWithoutRef<typeof Dialog.Content> & {
    closeIcon?: boolean
  }
>(({ children, closeIcon = true, ...props }, ref) => (
  <Portal>
    <Overlay />
    <Dialog.Content ref={ref} {...props}>
      {children}
      {closeIcon && (
        <CloseIcon aria-label="Close Dialog">
          <Icon svg={IconXLine} size={24} />
          <span className={css({ srOnly: true })}>Close</span>
        </CloseIcon>
      )}
    </Dialog.Content>
  </Portal>
))

export const Content = withContext(ContentPrimitive, "content")

export const Trigger = withContext(Dialog.Trigger, "trigger")

export const Footer = withContext("div", "footer")

export const Title = withContext(Dialog.Title, "title")

export const Description = withContext(Dialog.Description, "description")
