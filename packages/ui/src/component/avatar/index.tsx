import { createSlotRecipeContext } from "@styled-system/jsx"
import { avatarRecipe } from "@styled-system/recipes"
import { Avatar as AvatarPrimitive } from "radix-ui"

const { withContext, withProvider } = createSlotRecipeContext(avatarRecipe)

/**
 * 프로필 사진으로 사람이나 계정을 구분합니다.
 *
 * @usage 여러 사람이 참여하는 대화에서 누가 쓴 글인지 빠르게 파악하도록 작성자 이름 옆에 사진을 표시할 수 있습니다.
 * @usage 사진이 없거나 불러오지 못할 때를 대비해 `Avatar.Fallback`에 이름이나 이니셜을 넣습니다.
 * 이니셜만으로 사람을 구분하기 어렵다면 옆에 이름도 함께 표시합니다.
 */
export const Root = withProvider(AvatarPrimitive.Root, "root")

export const Image = withContext(AvatarPrimitive.Image, "image")

export const Fallback = withContext(AvatarPrimitive.Fallback, "fallback")
