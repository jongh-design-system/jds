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

/**
 * 각 항목을 독립적으로 선택하거나 해제할 수 있습니다.
 *
 * @prop {boolean} [checked] - 선택 여부를 외부에서 관리할 때 `onCheckedChange`와 함께 사용합니다.
 * @prop {boolean} [defaultChecked] - 처음 표시할 때의 선택 여부만 지정합니다.
 * @prop {boolean} [disabled] - 사용자가 선택을 바꿀 수 없게 합니다.
 * @prop {React.ChangeEventHandler<HTMLInputElement>} [onChange] - 선택 여부와 함께 원래 입력 이벤트가 필요할 때 사용합니다.
 * @prop {string} [name] - 폼을 제출할 때 선택한 값을 담을 필드 이름입니다.
 * @prop {string | number | readonly string[]} [value] - 선택한 항목의 제출 값입니다. 선택 여부는 `checked`로 지정합니다.
 * @prop {boolean} [required] - 이 항목을 선택해야 폼을 제출할 수 있습니다.
 *
 * @usage 동의 여부를 묻거나 여러 선택지 중 해당하는 항목을 모두 고를 때 사용합니다.
 * @usage 선택하기 전에도 체크할 자리를 분명히 보여 주려면 `square`를 사용합니다. `ghost`는 테두리 없이 체크 표시의 색으로 선택 여부를 구분합니다.
 * @usage 여러 항목을 한 번에 선택하거나 해제하려면 목록에 ‘전체 선택’ 체크박스를 둘 수 있습니다.
 * 이때 ‘전체 선택’을 체크하면 모든 항목이 선택되고, 체크를 풀면 모두 해제되도록 연결합니다.
 * 개별 항목의 선택이 바뀌면 ‘전체 선택’의 표시도 바꿉니다.
 * 선택한 항목이 없으면 `unchecked`, 일부만 선택했으면 `indeterminate`, 모두 선택했으면 `checked`로 표시합니다.
 * @state `unchecked` — 항목을 선택하지 않은 상태입니다.
 * @state `checked` — 항목을 선택한 상태입니다.
 * @state `indeterminate` — 선택한 항목과 선택하지 않은 항목이 섞여 있음을 가로선(−)으로 표시합니다.
 * @alternative 목록을 펼쳐 여러 항목 중 하나만 고르게 하려면 Select (base-select)를 사용합니다.
 */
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
