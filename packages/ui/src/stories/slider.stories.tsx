import * as Slider from "@/component/slider"

import preview from "../../.storybook/preview"

const meta = preview.meta({
  title: "Base/Slider",
})

export const Primary = meta.story({
  render: () => {
    return (
      <Slider.Root
        defaultValue={[50, 100]}
        max={100}
        step={2}
        style={{ width: "100px" }}
      >
        <Slider.Track>
          <Slider.Range />
        </Slider.Track>
        <Slider.Thumb aria-label="volume" />
      </Slider.Root>
    )
  },
})
