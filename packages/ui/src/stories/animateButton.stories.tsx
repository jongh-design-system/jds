import { AnimateButton } from "@/component/animateButton"

import preview from "../../.storybook/preview"

const meta = preview.meta({
  title: "Animation/AnimateButton",
  component: AnimateButton,
})

// 기본 스토리: hover 트리거와 함께 pulse 애니메이션을 보여줍니다.
export const Primary = meta.story({
  args: {
    children: "Hover Me!",
    animate: "pulse",
    trigger: "hover",
  },
})

// 클릭 트리거를 사용하는 스토리
export const ClickTrigger = meta.story({
  args: {
    children: "Click Me!",
    animate: "press",
    trigger: "click",
  },
})

export const Static = meta.story({
  args: {
    children: "Static",
    animate: "pulse",
    static: true,
  },
})

export const Disabled = meta.story({
  args: {
    children: "Disabled",
    animate: "pulse",
    disabled: true,
  },
})

// 모든 애니메이션 효과를 한번에 보여주는 스토리
export const AllAnimations = meta.story({
  args: {
    animate: "pulse",
    trigger: "hover",
    children: "Animation Example",
  },
  render: () => (
    <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
      <AnimateButton animate="pulse" trigger="hover">
        Pulse on Hover
      </AnimateButton>
      <AnimateButton animate="bounce" trigger="hover">
        Bounce on Hover
      </AnimateButton>
      <AnimateButton animate="shake" trigger="hover">
        Shake on Hover
      </AnimateButton>
      <AnimateButton animate="press" trigger="click">
        Press on Click
      </AnimateButton>
    </div>
  ),
})

// 초기 애니메이션을 보여주는 스토리
export const WithInitialAnimation = meta.story({
  args: {
    children: "Initial Animation",
    animate: "pulse",
    trigger: "hover",
    initialAnimation: "bounce",
  },
  parameters: {
    docs: {
      description: {
        story:
          "컴포넌트가 마운트될 때 bounce 애니메이션이 실행되고, hover 시에는 pulse 애니메이션이 실행됩니다.",
      },
    },
  },
})
