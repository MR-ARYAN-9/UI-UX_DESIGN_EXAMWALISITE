'use client'

import * as React from 'react'

export interface RadioGroupItemProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string
  value: string
}

export const RadioGroupItem = React.forwardRef<
  HTMLInputElement,
  RadioGroupItemProps
>(({ id, value, className, ...props }, ref) => (
  <input
    ref={ref}
    type="radio"
    id={id}
    value={value}
    className="w-4 h-4 cursor-pointer"
    {...props}
  />
))
RadioGroupItem.displayName = 'RadioGroupItem'

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  onValueChange?: (value: string) => void
  value?: string
  defaultValue?: string
}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ onValueChange, value, defaultValue, children, ...props }, ref) => {
    const [selectedValue, setSelectedValue] = React.useState(
      value || defaultValue || ''
    )

    React.useEffect(() => {
      if (value !== undefined) {
        setSelectedValue(value)
      }
    }, [value])

    const handleChange = (newValue: string) => {
      setSelectedValue(newValue)
      onValueChange?.(newValue)
    }

    return (
      <div
        ref={ref}
        role="radiogroup"
        {...props}
      >
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child as React.ReactElement<any>, {
              onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                handleChange(e.target.value)
                child.props.onChange?.(e)
              },
              checked: selectedValue === child.props.value,
            })
          }
          return child
        })}
      </div>
    )
  }
)
RadioGroup.displayName = 'RadioGroup'
