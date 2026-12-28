import { createSlotRecipeContext } from "@styled-system/jsx"
import { avatarRecipe } from "@styled-system/recipes"
import { Avatar as AvatarPrimitive } from "radix-ui"

const { withContext, withProvider } = createSlotRecipeContext(avatarRecipe)

/**
 * 사람, 팀, 프로젝트 등을 대표하는 이미지나 이니셜을 원형으로 표시합니다.
 *
 * @usage 게시글의 작성자, 작업의 담당자, 프로젝트의 참여자 등을 표시할 때 사용합니다.
 */
export const Root = withProvider(AvatarPrimitive.Root, "root")

/**
 * @prop {string} [src] - 표시할 이미지의 주소입니다.
 * @prop {string} [alt] - 이미지를 대신해 읽을 문구입니다.
 */
export const Image = withContext(AvatarPrimitive.Image, "image")

/** @prop {React.ReactNode} [children] - 이미지를 표시할 수 없을 때 그 자리에 보여 줄 내용입니다. */
export const Fallback = withContext(AvatarPrimitive.Fallback, "fallback")
