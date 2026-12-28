import { createSlotRecipeContext } from "@styled-system/jsx"
import { sliderRecipe } from "@styled-system/recipes"
import { Slider as SliderPrimitive } from "radix-ui"

const { withContext, withProvider } = createSlotRecipeContext(sliderRecipe)

/**
 * 손잡이를 움직여 정해진 범위 안에서 값을 조절하거나 구간을 지정합니다.
 *
 * @usage 음량처럼 변화를 바로 확인하며 적당한 값을 찾을 때는 손잡이 하나로 조절합니다.
 * @usage 가격 범위처럼 하한과 상한을 따로 정할 때는 손잡이를 두 개 둡니다. 각 손잡이가 가리키는 값과 단위를 함께 보여 줍니다.
 * @alternative 원하는 수치를 이미 알고 있어 정확히 입력하는 편이 빠르다면 TextField (base-textfield)를 사용합니다.
 */
export const Root = withProvider(SliderPrimitive.Root, "root")

export const Track = withContext(SliderPrimitive.Track, "track")

export const Range = withContext(SliderPrimitive.Range, "range")

/** @prop {string} [aria-label] - 손잡이가 조절하는 값의 이름입니다. 구간을 지정할 때는 하한과 상한을 구분합니다. */
export const Thumb = withContext(SliderPrimitive.Thumb, "thumb")
