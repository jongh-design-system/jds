import { defineSlotRecipe } from "../../../panda/component"

export const toastRecipe = defineSlotRecipe({
  className: "toast",
  description:
    "사용자의 응답이 필요 없는 안내나 작업 결과를 짧은 메시지로 보여 줍니다.",
  bestPractices: {
    do: ["‘링크를 복사했어요’처럼 무슨 일이 있었는지 한 문장으로 알립니다."],
    avoid: [
      "자동으로 사라지는 Toast에서 실행 취소나 재시도를 유도하지 않습니다. Toast는 닫기 버튼만 제공합니다.",
      "사용자가 꼭 확인해야 하는 정보를 Toast로만 전달하지 않습니다.",
    ],
  },
  slots: ["viewport", "root", "badge", "message", "close"],
  base: {
    viewport: {
      position: "fixed",
      bottom: "[0]",
      insetInline: "[0]",
      zIndex: "1001",
      display: "flex",
      justifyContent: "center",
      paddingLeft: "[max(1rem,env(safe-area-inset-left))]",
      paddingRight: "[max(1rem,env(safe-area-inset-right))]",
      paddingBottom: "[calc(1.5rem + env(safe-area-inset-bottom))]",
      pointerEvents: "none",
    },
    root: {
      position: "relative",
      display: "flex",
      justifyContent: "center",
      minW: "[min(100%,12.625rem)]",
      maxW: "[min(100%,19.125rem)]",
      px: "10",
      py: "4",
      rounded: "r5",
      boxShadow: "s2",
      pointerEvents: "auto",

      _before: {
        content: '""',
        position: "absolute",
        inset: "[0]",
        rounded: "inherit",
        borderWidth: "[1px]",
      },

      "&:has([data-slot=badge])": {
        pt: "[26px]",
        _before: {
          maskImage:
            "radial-gradient(circle at 50% 0, transparent 20.5px, black 21.5px)",
        },
      },

      "&[data-type=default]": {
        color: "fg.informative.contrast",
        _before: {
          bg: "bg.informative.weak",
          borderColor: "stroke.informative.weak",
        },
      },
      "&[data-type=success]": {
        color: "fg.positive.contrast",
        _before: {
          bg: "bg.positive.weak",
          borderColor: "stroke.positive.weak",
        },
      },
      "&[data-type=error]": {
        color: "fg.critical.contrast",
        _before: {
          bg: "bg.critical.weak",
          borderColor: "stroke.critical.weak",
        },
      },

      "&[data-state=closing]": {
        pointerEvents: "none",
        transitionProperty: "none",
        opacity: 0,
        "@media (prefers-reduced-motion: no-preference)": {
          animationName: "fadeOut",
          animationDuration: "d3",
          animationTimingFunction: "exit",
        },
      },
    },
    badge: {
      position: "absolute",
      top: "[-17px]",
      display: "grid",
      placeItems: "center",
      w: "[34px]",
      h: "[34px]",
      rounded: "full",
      color: "fg.neutral.inverted",
      transformOrigin: "center 80%",

      "&[data-type=default]": {
        bg: "bg.informative.solid",
      },
      "&[data-type=success]": {
        bg: "bg.positive.solid",
      },
      "&[data-type=error]": {
        bg: "bg.critical.solid",
      },

      "@media (prefers-reduced-motion: no-preference)": {
        transitionProperty: "transform, opacity",
        transitionDuration: "d6",
        transitionTimingFunction: "[cubic-bezier(0.2, 0.8, 0.35, 1.6)]",
        _starting: {
          opacity: 0,
          transform: "translateY(7px) scale(0.68)",
        },

        "&[data-type=success]": {
          "& [data-part=check]": {
            transitionProperty: "stroke-dashoffset",
            transitionDuration: "d4",
            transitionDelay: "d2",
            transitionTimingFunction: "enter",
            _starting: { strokeDashoffset: 1 },
          },
          "& [data-part=rays]": {
            color: "fg.positive",
            animationName: "fadeIn",
            animationDirection: "alternate",
            animationIterationCount: "2",
            animationDuration: "d3",
            animationDelay: "d2",
            animationTimingFunction: "enter",
          },
        },
        "&[data-type=error]": {
          transitionDuration: "d4",
          transitionTimingFunction: "enter",
          _starting: { transform: "translateY(4px) scale(0.88)" },
        },
      },
    },
    message: {
      position: "relative",
      minW: "[0]",
      textStyle: "t4.medium",
      textAlign: "center",
      textWrap: "balance",
      wordBreak: "keep-all",
      overflowWrap: "anywhere",
    },
    close: {
      position: "absolute",
      top: "[0]",
      right: "[0]",
      display: "grid",
      placeItems: "center",
      w: "[2.75rem]",
      h: "[2.75rem]",
      padding: "2",
      rounded: "full",
      backgroundClip: "content-box",
      cursor: "pointer",
      opacity: "0.8",
      outline: "2px solid transparent",
      outlineOffset: "[-6px]",

      _focusVisible: {
        outlineColor: "stroke.focus.ring",
      },
      "@media (hover: hover) and (pointer: fine)": {
        _hover: {
          bgColor: "bg.transparent.selected",
          opacity: 1,
        },
      },
      _active: {
        bgColor: "bg.transparent.selected.pressed",
      },
    },
  },
})
