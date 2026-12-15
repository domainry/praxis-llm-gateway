import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, MoreHorizontal, PanelRightClose, X } from "lucide-react";
import React, {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import { createPortal } from "react-dom";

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

let activeGatewayInspectors = 0;
const INSPECTOR_WIDTH_KEY = "praxis.console.inspectorWidth";

function readStoredInspectorWidth(): number | undefined {
  try {
    const raw = window.localStorage.getItem(INSPECTOR_WIDTH_KEY);
    if (!raw) return undefined;
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) return Math.min(720, Math.max(340, Math.round(parsed)));
  } catch {}
  return undefined;
}

function writeStoredInspectorWidth(width: number): void {
  try {
    window.localStorage.setItem(INSPECTOR_WIDTH_KEY, String(width));
  } catch {}
}

export function InspectorPane({ open, title, description, collapseLabel, onClose, children }: {
  open: boolean;
  title: string;
  description?: string;
  collapseLabel: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const paneRef = useRef<HTMLElement>(null);
  const [resizing, setResizing] = useState(false);

  useEffect(() => {
    if (!open) return;
    activeGatewayInspectors += 1;
    document.documentElement.dataset.praxisInspectorOpen = "true";
    const stored = readStoredInspectorWidth();
    if (stored) document.documentElement.style.setProperty("--praxis-inspector-width", `${stored}px`);
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) return;
      onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      activeGatewayInspectors = Math.max(0, activeGatewayInspectors - 1);
      if (activeGatewayInspectors === 0) delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [open, onClose]);

  function startResize(event: React.MouseEvent<HTMLDivElement>) {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = paneRef.current?.getBoundingClientRect().width || readStoredInspectorWidth() || 460;
    let latestWidth = startWidth;
    setResizing(true);
    function onMouseMove(moveEvent: MouseEvent) {
      latestWidth = Math.min(720, Math.max(340, Math.round(startWidth + (startX - moveEvent.clientX))));
      document.documentElement.style.setProperty("--praxis-inspector-width", `${latestWidth}px`);
    }
    function onMouseUp() {
      setResizing(false);
      writeStoredInspectorWidth(latestWidth);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    }
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  }

  function resetWidth() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px");
    writeStoredInspectorWidth(460);
  }

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <aside ref={paneRef} className="praxis-inspector-pane pm-inspector" role="complementary" aria-label={title}>
      <div
        className="praxis-inspector-resizer"
        role="separator"
        aria-orientation="vertical"
        data-resizing={resizing ? "true" : undefined}
        onMouseDown={startResize}
        onDoubleClick={resetWidth}
      />
      <div className="pm-dialog-heading">
        <div>
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
        <button type="button" className="pm-collapse-btn" onClick={onClose} aria-label={collapseLabel}>
          <PanelRightClose aria-hidden="true" size={16} />
          <span>{collapseLabel}</span>
        </button>
      </div>
      <div className="pm-dialog-body">{children}</div>
    </aside>,
    document.body,
  );
}

export interface RowActionItem {
  key: string;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: "default" | "primary" | "danger";
}

export function RowActions({ actions, moreLabel, maxInline = 3 }: { actions: RowActionItem[]; moreLabel: string; maxInline?: number }) {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inline = actions.slice(0, maxInline);
  const overflow = actions.slice(maxInline);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onScroll() { setOpen(false); }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open]);

  function toggleMenu(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (open) { setOpen(false); return; }
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect && (rect.width > 0 || rect.height > 0)) {
      setMenuStyle({ position: "fixed", top: rect.bottom + 4, right: Math.max(8, window.innerWidth - rect.right) });
    } else {
      setMenuStyle(undefined);
    }
    setOpen(true);
  }

  return (
    <div
      ref={rootRef}
      className="pm-row-actions"
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") event.stopPropagation(); }}
    >
      {inline.map((action) => (
        <button
          key={action.key}
          type="button"
          disabled={action.disabled}
          className={`pm-row-action-btn${action.variant && action.variant !== "default" ? ` pm-row-action-btn--${action.variant}` : ""}`}
          onClick={(event) => { event.stopPropagation(); action.onClick(); }}
        >
          {action.label}
        </button>
      ))}
      {overflow.length > 0 && (
        <div className="pm-row-actions-more">
          <button
            ref={triggerRef}
            type="button"
            className="pm-row-action-btn pm-row-action-btn--icon"
            aria-label={moreLabel}
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={toggleMenu}
          >
            <MoreHorizontal aria-hidden="true" size={15} />
          </button>
          {open && (
            <div className="pm-row-actions-menu" role="menu" style={menuStyle}>
              {overflow.map((action) => (
                <button
                  key={action.key}
                  type="button"
                  role="menuitem"
                  disabled={action.disabled}
                  className={`pm-row-actions-item${action.variant === "danger" ? " pm-row-actions-item--danger" : ""}`}
                  onClick={(event) => { event.stopPropagation(); setOpen(false); action.onClick(); }}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
