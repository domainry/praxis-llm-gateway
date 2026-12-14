import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, X } from "lucide-react";
import React, {
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";

const EMPTY_SELECT_VALUE = "__praxis_empty__";

export interface SelectOptionItem {
  value: string | number;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectOptionProps {
  value: string | number;
  disabled?: boolean;
  children?: ReactNode;
}

export function SelectOption(_props: SelectOptionProps) {
  return null;
}

interface ParsedSelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

function encodeSelectValue(value: string | number | readonly string[] | undefined): string | undefined {
  if (value === undefined) return undefined;
  const text = Array.isArray(value) ? String(value[0] ?? "") : String(value);
  return text === "" ? EMPTY_SELECT_VALUE : text;
}

function decodeSelectValue(value: string): string {
  return value === EMPTY_SELECT_VALUE ? "" : value;
}

function normalizeSelectOptions(items: SelectOptionItem[] | undefined, children: ReactNode): ParsedSelectOption[] {
  if (items && items.length > 0) {
    return items.map((item) => ({
      value: String(item.value),
      label: item.label,
      disabled: item.disabled,
    }));
  }
  const options: ParsedSelectOption[] = [];
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    if (child.type === React.Fragment) {
      const fragmentProps = child.props as { children?: ReactNode };
      options.push(...normalizeSelectOptions(undefined, fragmentProps.children));
      return;
    }
    if (child.type === "option" || child.type === SelectOption) {
      const optionProps = child.props as {
        value?: string | number;
        disabled?: boolean;
        children?: ReactNode;
      };
      const rawValue = optionProps.value !== undefined
        ? String(optionProps.value)
        : typeof optionProps.children === "string" || typeof optionProps.children === "number"
          ? String(optionProps.children)
          : "";
      options.push({
        value: rawValue,
        label: optionProps.children ?? rawValue,
        disabled: optionProps.disabled,
      });
    }
  });
  return options;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" }>(
  function Button({ className = "", variant = "secondary", ...props }, ref) {
    return <button ref={ref} className={`pm-button pm-button--${variant} ${className}`.trim()} {...props} />;
  },
);

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`pm-input ${className}`.trim()} {...props} />;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  options?: SelectOptionItem[];
  onValueChange?: (value: string) => void;
  placeholder?: string;
}

export function Select({
  className = "",
  value,
  defaultValue,
  onChange,
  onValueChange,
  disabled,
  required,
  name,
  id,
  placeholder,
  options: optionItems,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  title,
  tabIndex,
  autoFocus,
}: SelectProps) {
  const options = normalizeSelectOptions(optionItems, children);
  const encodedValue = encodeSelectValue(value);
  const encodedDefaultValue = encodeSelectValue(defaultValue);

  function handleValueChange(next: string) {
    const decoded = decodeSelectValue(next);
    onValueChange?.(decoded);
    if (onChange) {
      const event = {
        target: { value: decoded, name: name ?? "" },
        currentTarget: { value: decoded, name: name ?? "" },
      } as ChangeEvent<HTMLSelectElement>;
      onChange(event);
    }
  }

  return (
    <SelectPrimitive.Root
      value={encodedValue}
      defaultValue={encodedDefaultValue}
      onValueChange={handleValueChange}
      disabled={disabled}
      required={required}
      name={name}
    >
      <SelectPrimitive.Trigger
        id={id}
        className={`pm-input pm-select ${className}`.trim()}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        aria-invalid={ariaInvalid}
        title={title}
        tabIndex={tabIndex}
        autoFocus={autoFocus}
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon className="pm-select-icon">
          <ChevronDown aria-hidden="true" size={15} />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content className="pm-select-content" position="popper" sideOffset={4}>
          <SelectPrimitive.Viewport className="pm-select-viewport">
            {options.map((option, index) => {
              const itemValue = encodeSelectValue(option.value) ?? EMPTY_SELECT_VALUE;
              return (
                <SelectPrimitive.Item
                  key={`${itemValue}-${index}`}
                  value={itemValue}
                  disabled={option.disabled}
                  className="pm-select-item"
                >
                  <SelectPrimitive.ItemIndicator className="pm-select-indicator">
                    <Check aria-hidden="true" size={14} />
                  </SelectPrimitive.ItemIndicator>
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              );
            })}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

export function Badge({ tone, children }: { tone: "success" | "warning" | "danger" | "neutral"; children: ReactNode }) {
  return <span className={`pm-badge pm-badge--${tone}`}>{children}</span>;
}

export function TableLink({ children, onClick }: { children: ReactNode; onClick(): void }) {
  return <button type="button" className="pm-table-link" onClick={onClick}>{children}</button>;
}

export const Dialog = DialogPrimitive.Root;
export const AlertDialog = AlertDialogPrimitive.Root;
export const AlertDialogCancel = AlertDialogPrimitive.Cancel;

export function DialogContent({ title, description, closeLabel, kind = "modal", children }: {
  title: string;
  description: string;
  closeLabel: string;
  kind?: "modal" | "drawer";
  children: ReactNode;
}) {
  return <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="pm-overlay" />
    <DialogPrimitive.Content className={kind === "drawer" ? "pm-drawer" : "pm-modal"}>
      <div className="pm-dialog-heading">
        <div>
          <DialogPrimitive.Title>{title}</DialogPrimitive.Title>
          <DialogPrimitive.Description>{description}</DialogPrimitive.Description>
        </div>
        <DialogPrimitive.Close className="pm-icon-button" aria-label={closeLabel}><X aria-hidden="true" size={18} /></DialogPrimitive.Close>
      </div>
      <div className="pm-dialog-body">{children}</div>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>;
}

export function AlertDialogContent({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <AlertDialogPrimitive.Portal>
    <AlertDialogPrimitive.Overlay className="pm-overlay" />
    <AlertDialogPrimitive.Content className="pm-alert">
      <AlertDialogPrimitive.Title>{title}</AlertDialogPrimitive.Title>
      <AlertDialogPrimitive.Description>{description}</AlertDialogPrimitive.Description>
      {children}
    </AlertDialogPrimitive.Content>
  </AlertDialogPrimitive.Portal>;
}
