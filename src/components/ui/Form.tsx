import React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export function Label({
  className,
  required,
  children,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement> & { required?: boolean }) {
  return (
    <label
      className={cn(
        "block text-[12.5px] font-medium tracking-[0.02em] text-forest",
        className
      )}
      {...props}
    >
      {children}
      {required && (
        <span className="ml-1 text-terracotta-text" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

const fieldBase =
  "w-full rounded-[2px] border border-rule-strong bg-ivory-warm px-3.5 text-[16px] sm:text-[15px] text-charcoal placeholder:text-ink-subtle/75 transition-colors duration-150 hover:border-forest/50 focus:border-forest focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-terracotta-text disabled:cursor-not-allowed disabled:bg-ivory-muted disabled:text-ink-muted aria-[invalid=true]:border-status-danger";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(fieldBase, "h-11", className)}
    {...props}
  />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, rows = 4, ...props }, ref) => (
  <textarea
    ref={ref}
    rows={rows}
    className={cn(fieldBase, "py-3 leading-relaxed resize-y", className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <div className="relative">
    <select
      ref={ref}
      className={cn(fieldBase, "h-11 appearance-none pr-10 cursor-pointer", className)}
      {...props}
    >
      {children}
    </select>
    <ChevronDown
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
    />
  </div>
));
Select.displayName = "Select";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
  description?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    return (
      <label
        htmlFor={inputId}
        className={cn(
          "flex cursor-pointer items-start gap-3 select-none",
          props.disabled && "cursor-not-allowed opacity-60",
          className
        )}
      >
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded-[2px] border border-rule-strong accent-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-text"
          {...props}
        />
        <span className="flex flex-col">
          <span className="text-[14px] leading-snug text-charcoal">{label}</span>
          {description && (
            <span className="mt-0.5 text-[12.5px] leading-relaxed text-ink-muted">
              {description}
            </span>
          )}
        </span>
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";

export function FieldHint({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <p id={id} className="text-[12.5px] leading-relaxed text-ink-muted">
      {children}
    </p>
  );
}

export function FieldError({
  id,
  children,
}: {
  id?: string;
  children?: React.ReactNode;
}) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="text-[12.5px] font-medium text-status-danger">
      {children}
    </p>
  );
}

export function FormField({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={htmlFor} required={required}>
        {label}
      </Label>
      {children}
      {hint && !error && <FieldHint id={`${htmlFor}-hint`}>{hint}</FieldHint>}
      {error && <FieldError id={`${htmlFor}-error`}>{error}</FieldError>}
    </div>
  );
}
