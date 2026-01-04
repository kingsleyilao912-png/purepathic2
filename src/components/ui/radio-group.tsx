import * as React from "react"
import { cn } from "../../lib/utils"

interface RadioGroupProps {
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

const RadioGroup: React.FC<RadioGroupProps> = ({ value, onValueChange, children, className }) => {
  return (
    <div className={cn("space-y-2", className)}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            checked: value === child.props.value,
            onChange: () => onValueChange?.(child.props.value)
          } as any);
        }
        return child;
      })}
    </div>
  );
}

interface RadioGroupItemProps {
  value: string;
  id: string;
  checked?: boolean;
  onChange?: () => void;
}

const RadioGroupItem: React.FC<RadioGroupItemProps> = ({ value, id, checked, onChange }) => {
  return (
    <input
      type="radio"
      value={value}
      id={id}
      checked={checked}
      onChange={onChange}
      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
    />
  );
}

export { RadioGroup, RadioGroupItem }