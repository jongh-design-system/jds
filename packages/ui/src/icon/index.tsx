import type { ColorToken } from "@styled-system/types"
import type { ComponentPropsWithoutRef, ComponentType } from "react"

type SvgProps = ComponentPropsWithoutRef<"svg">

export type IconProps = Omit<
  SvgProps,
  "children" | "color" | "height" | "width"
> & {
  svg: ComponentType<SvgProps>
  size?: 12 | 16 | 20 | 24
  color?: Extract<ColorToken, `fg.${string}`>
}

/**
 * 동작이나 상태를 한눈에 알아볼 수 있도록 기호로 표현합니다.
 *
 * @usage 아이콘의 의미가 여러 가지로 해석될 수 있다면 동작이나 상태를 설명하는 문구를 함께 표시합니다.
 * @usage 버튼에 아이콘만 넣을 때는 버튼의 `aria-label`에 실행할 동작을 적습니다.
 * 화면 읽기 프로그램은 기본적으로 아이콘을 건너뛰고 버튼에 지정한 문구를 읽습니다.
 */
export const Icon = ({
  svg: Svg,
  size = 24,
  color,
  style,
  ...props
}: IconProps) => (
  <Svg
    aria-hidden="true"
    focusable="false"
    {...props}
    style={{
      ...style,
      color: color
        ? `var(--colors-${color.replaceAll(".", "-")})`
        : style?.color,
      height: size,
      width: size,
    }}
  />
)

export * from "./generated"
