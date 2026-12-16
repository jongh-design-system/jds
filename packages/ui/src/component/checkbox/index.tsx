import { cx } from "@styled-system/css"
import {
  checkboxRecipe,
  type CheckboxRecipeVariantProps,
} from "@styled-system/recipes"
import { useComposedRefs, useControllableState } from "radix-ui/internal"
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useEffect,
  useId,
  useRef,
} from "react"

type CheckboxInputProps = Omit<ComponentPropsWithoutRef<"input">, "size"> & {
  indeterminate?: boolean
  onCheckedChange?: (checked: boolean) => void
}

type CheckboxLabelProps = {
  label?: string
}

export type CheckboxProps = CheckboxInputProps &
  CheckboxRecipeVariantProps &
  CheckboxLabelProps

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (props, ref) => {
    const [variantProps, componentProps] =
      checkboxRecipe.splitVariantProps(props)

    const { label, indeterminate, onCheckedChange, onChange, ...inputProps } =
      componentProps

    const {
      root,
      label: labelClassName,
      input,
      text,
    } = checkboxRecipe(variantProps)

    const [isChecked, setIsChecked] = useControllableState<boolean>({
      prop: inputProps.checked,
      defaultProp: inputProps.defaultChecked ?? false,
      onChange: onCheckedChange,
    })

    const inputRef = useRef<HTMLInputElement>(null)

    const initialChecked = useRef(isChecked)

    const id = useId()

    // indeterminate는 HTML 속성으로 설정할 수 없어 Checkbox가 prop 변경을 input의 DOM 프로퍼티에 직접 반영한다.
    // https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/indeterminate
    // oxlint-disable-next-line custom/no-direct-use-effect
    useEffect(
      function syncIndeterminate() {
        if (!inputRef.current) {
          return
        }
        inputRef.current.indeterminate = indeterminate ?? false
      },
      [indeterminate],
    )

    // reset은 form에서 발생하므로 Checkbox가 자신의 체크 상태를 초기화하려면 소속 form을 구독해야 한다.
    // https://react.dev/learn/synchronizing-with-effects#subscribing-to-events
    // oxlint-disable-next-line custom/no-direct-use-effect
    useEffect(
      function subscribeToFormReset() {
        const form = inputRef.current?.form
        if (form) {
          const reset = () => setIsChecked(initialChecked.current)
          form.addEventListener("reset", reset)
          return function unsubscribeFromFormReset() {
            form.removeEventListener("reset", reset)
          }
        }
      },
      [setIsChecked],
    )

    const composedRefs = useComposedRefs(ref, inputRef)

    return (
      <div className={root}>
        <label htmlFor={`checkbox-${id}`} className={labelClassName}>
          <input
            type="checkbox"
            id={`checkbox-${id}`}
            className={cx(input, "peer")}
            ref={composedRefs}
            onChange={(e) => {
              setIsChecked(e.currentTarget.checked)
              onChange?.(e)
            }}
            checked={isChecked}
            data-state={
              indeterminate
                ? "indeterminate"
                : isChecked
                  ? "checked"
                  : "unchecked"
            }
            data-indeterminate={indeterminate ? "" : undefined}
            {...inputProps}
          />
          <span className={text}>{label}</span>
        </label>
      </div>
    )
  },
)

Checkbox.displayName = "Checkbox"
