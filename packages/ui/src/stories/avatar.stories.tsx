import * as Avatar from "@/component/avatar"

import preview from "../../.storybook/preview"

const meta = preview.meta({
  title: "Base/Avatar",
})

export const Primary = meta.story({
  args: {},
  render: () => {
    return (
      <Avatar.Root>
        <Avatar.Image
          src="https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSDvLC5bOMlnrUBoojLDYnfS0S8G6kuUgQfcFq6d60TsnCmfNGimIc4pIgCmTHdnLaIgxGHBcdNeJ6FAoE"
          alt="프로필 이미지"
        />
      </Avatar.Root>
    )
  },
})

export const Fallback = meta.story({
  args: {},
  render: () => {
    return (
      <Avatar.Root>
        <Avatar.Image src="" alt="" />
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar.Root>
    )
  },
})
