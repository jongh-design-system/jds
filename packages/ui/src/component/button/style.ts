import { defineRecipe } from "../../../panda/component"

export const buttonRecipe = defineRecipe({
  className: "button",
  description: "저장, 삭제처럼 사용자가 요청한 동작을 실행합니다.",
  bestPractices: {
    do: [
      "같은 영역에 저장과 취소가 함께 있으면 주요 동작인 저장에 `primary`, 취소에 `secondary`를 사용합니다.",
      "버튼의 경계를 보여 주려면 `outline`, 배경과 테두리가 필요 없는 보조 동작에는 `ghost`를 사용합니다.",
      "비동기 작업이 진행되는 동안 `loading`을 켜고 버튼의 텍스트는 유지합니다.",
    ],
  },
  base: {
    alignItems: "center",
    cursor: "pointer",
    display: "inline-flex",
    flexShrink: 0,
    gap: "1",
    justifyContent: "center",
    minH: "[2.25rem]",
    rounded: "r1_5",
    textStyle: "t6.medium",
    transitionDuration: "pressed.scale",
    transitionProperty: "common",
    transitionTimingFunction: "pressed.scale",
    whiteSpace: "nowrap",
    "& svg": {
      flexShrink: 0,
    },
    _disabled: {
      cursor: "not-allowed",
      opacity: "0.5",
    },
    "&[data-loading]": {
      position: "relative",
      cursor: "progress",
      opacity: "1",
      "& > [data-slot=button-label]": {
        display: "inline-flex",
        alignItems: "inherit",
        gap: "inherit",
        opacity: "0",
      },
      "& > [data-slot=button-spinner]": {
        position: "absolute",
      },
    },
    _enabled: {
      _active: {
        transform: "scale(0.97)",
      },
    },
  },
  variants: {
    size: {
      sm: {
        h: "[2.25rem]",
        px: "3",
        py: "1.5",
        textStyle: "t2.bold",
        "& svg": {
          height: "[0.875rem]",
          width: "[0.875rem]",
        },
      },
      md: {
        h: "[2.5rem]",
        px: "4",
        py: "2",
        "& svg": {
          height: "[1rem]",
          width: "[1rem]",
        },
      },
      lg: {
        h: "[2.75rem]",
        px: "5",
        py: "2",
        "& svg": {
          height: "[1.25rem]",
          width: "[1.25rem]",
        },
      },
    },
    variant: {
      destructive: {
        bg: "bg.critical.solid",
        color: "fg.neutral.inverted",
        _enabled: {
          "@media (hover: hover) and (pointer: fine)": {
            _hover: {
              bg: "bg.critical.solid.pressed",
            },
          },
          "@media not all and (hover: hover) and (pointer: fine)": {
            _active: {
              bg: "bg.critical.solid.pressed",
            },
          },
        },
      },
      ghost: {
        bg: "bg.transparent",
        color: "fg.neutral",
        _enabled: {
          "@media (hover: hover) and (pointer: fine)": {
            _hover: {
              bg: "bg.transparent.selected",
            },
          },
          _active: {
            bg: "bg.transparent.selected.pressed",
          },
        },
      },
      link: {
        color: "fg.brand",
        textUnderlineOffset: "2",
        _enabled: {
          "@media (hover: hover) and (pointer: fine)": {
            _hover: {
              textDecoration: "underline",
            },
          },
        },
      },
      outline: {
        bg: "bg.layer",
        borderWidth: "[1px]",
        borderStyle: "solid",
        borderColor: "stroke.neutral.weak",
        color: "fg.neutral",
        _enabled: {
          "@media (hover: hover) and (pointer: fine)": {
            _hover: {
              bg: "bg.neutral.weak.pressed",
            },
          },
          "@media not all and (hover: hover) and (pointer: fine)": {
            _active: {
              bg: "bg.neutral.weak.pressed",
            },
          },
        },
      },
      primary: {
        bg: "bg.brand.solid",
        color: "fg.neutral.inverted",
        _enabled: {
          "@media (hover: hover) and (pointer: fine)": {
            _hover: {
              bg: "bg.brand.solid.pressed",
            },
          },
          "@media not all and (hover: hover) and (pointer: fine)": {
            _active: {
              bg: "bg.brand.solid.pressed",
            },
          },
        },
      },
      secondary: {
        bg: "bg.neutral.solid.muted",
        color: "fg.neutral.inverted",
        _enabled: {
          "@media (hover: hover) and (pointer: fine)": {
            _hover: {
              bg: "bg.neutral.solid.muted.pressed",
            },
          },
          "@media not all and (hover: hover) and (pointer: fine)": {
            _active: {
              bg: "bg.neutral.solid.muted.pressed",
            },
          },
        },
      },
    },
  },
  defaultVariants: {
    size: "md",
    variant: "primary",
  },
})
