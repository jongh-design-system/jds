import {
  motion,
  type MotionProps,
  useReducedMotion,
  type Variants,
} from "motion/react"
import {
  Children,
  type ElementType,
  isValidElement,
  memo,
  type PropsWithChildren,
  type ReactNode,
  useMemo,
} from "react"

type SplitBy = "words" | "chars" | "lines"

type AnimationType = "fadeUp" | "fadeDown" | "fadeLeft" | "fadeRight"

interface AnimateTextProps extends MotionProps {
  children?: ReactNode
  by?: SplitBy
  as?: ElementType
  animation?: AnimationType
  staggerDelay?: number
  itemDelay?: number
  duration?: number
  className?: string
}

const animationVariants = {
  fadeUp: {
    hidden: {
      opacity: 0,
      y: 30,
    },
    show: {
      opacity: 1,
      y: 0,
    },
  },
  fadeDown: {
    hidden: {
      opacity: 0,
      y: -30,
    },
    show: {
      opacity: 1,
      y: 0,
    },
  },
  fadeLeft: {
    hidden: {
      opacity: 0,
      x: 30,
    },
    show: {
      opacity: 1,
      x: 0,
    },
  },
  fadeRight: {
    hidden: {
      opacity: 0,
      x: -30,
    },
    show: {
      opacity: 1,
      x: 0,
    },
  },
} as const

const createContainerVariants = (staggerDelay: number, itemDelay: number) => ({
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: itemDelay,
    },
  },
})

function extractTextFromChildren(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children)
  }
  if (Array.isArray(children)) {
    return children.map(extractTextFromChildren).join(" ")
  }
  if (isValidElement<PropsWithChildren>(children)) {
    return extractTextFromChildren(children.props.children)
  }
  return ""
}

export function AnimateTextBase({
  children,
  by = "lines",
  as = "div",
  animation = "fadeLeft",
  staggerDelay = 0.035,
  itemDelay = 0,
  duration = 0.8,
  className,
  initial = "hidden",
  animate = "show",
  ...rest
}: AnimateTextProps) {
  const MotionContainer = useMemo(() => motion.create(as), [as])
  const shouldReduceMotion = useReducedMotion()

  const selectedAnimationVariant = animationVariants[animation]

  const itemVariants: Variants = {
    hidden: selectedAnimationVariant.hidden,
    show: {
      ...selectedAnimationVariant.show,
      transition: {
        duration,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  const containerVariants = createContainerVariants(staggerDelay, itemDelay)

  const renderLineItems = () => {
    const nodes = Children.toArray(children)
    return nodes.map((nodeContent, index) => {
      const key = `line-item-${index}`
      if (!isValidElement(nodeContent)) {
        return null
      } //for type safety
      return (
        <motion.div
          key={key}
          variants={itemVariants}
          {...(nodeContent.props || {})}
          aria-hidden="true"
        />
      )
    })
  }

  const renderItems = (by: SplitBy) => {
    const segment = extractTextFromChildren(children)
    if (typeof segment !== "string" || !segment) {
      return null
    }
    if (by === "chars") {
      const nodes = segment.split("")

      return nodes?.map((nodeContent, index) => {
        const key = `segment-char-${index}`

        return (
          <motion.span aria-hidden="true" key={key} variants={itemVariants}>
            {nodeContent}
          </motion.span>
        )
      })
    }

    if (by === "words") {
      const nodes = segment.split(/(\s+)/)

      return nodes?.map((nodeContent, index) => {
        const key = `segment-word-${index}`
        if (nodeContent.trim() === "") {
          return (
            <span aria-hidden="true" key={key}>
              {nodeContent}
            </span>
          )
        }

        return (
          <motion.span
            aria-hidden="true"
            key={key}
            variants={itemVariants}
            style={{
              display: "inline-block",
            }}
          >
            {nodeContent}
          </motion.span>
        )
      })
    }
  }

  return (
    <MotionContainer
      aria-label={extractTextFromChildren(children)}
      variants={containerVariants}
      initial={shouldReduceMotion ? false : initial}
      animate={shouldReduceMotion ? undefined : animate}
      className={className}
      {...rest}
    >
      {by === "lines" ? renderLineItems() : renderItems(by)}
    </MotionContainer>
  )
}

/**
 * 문구를 줄, 단어 또는 글자 단위로 나누어 순서대로 보여 줍니다.
 *
 * @usage 문장을 하나씩 보여 주려면 `by="lines"`로 지정하고 각 문장을 별도의 요소로 감쌉니다.
 * 화면이 좁아져 한 문장이 두 줄로 나뉘어도 두 줄이 함께 나타납니다.
 * @usage 띄어쓰기 단위로 보여 주려면 `by="words"`, 한 글자씩 보여 주려면 `by="chars"`로 지정하고 문자열을 전달합니다.
 * @alternative 오류 안내처럼 사용자가 곧바로 읽고 대응해야 하는 문구는 처음부터 전체를 보여 줍니다.
 */
export const AnimateText = memo(AnimateTextBase)
