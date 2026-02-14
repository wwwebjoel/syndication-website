import { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, forwardRef } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
  as: "textarea";
};

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  as: "select";
  options: { value: string; label: string }[];
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className={className}>
        <label htmlFor={inputId} className="block text-sm font-medium text-navy-700 mb-1">
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className="w-full px-4 py-3 rounded-lg border border-navy-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-colors"
          {...props}
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

export const Textarea = forwardRef<HTMLTextAreaElement, Omit<TextareaProps, "as">>(
  ({ label, error, className = "", id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className={className}>
        <label htmlFor={inputId} className="block text-sm font-medium text-navy-700 mb-1">
          {label}
        </label>
        <textarea
          ref={ref}
          id={inputId}
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-navy-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-colors resize-none"
          {...props}
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export const Select = forwardRef<HTMLSelectElement, Omit<SelectProps, "as">>(
  ({ label, error, options, className = "", id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className={className}>
        <label htmlFor={inputId} className="block text-sm font-medium text-navy-700 mb-1">
          {label}
        </label>
        <select
          ref={ref}
          id={inputId}
          className="w-full px-4 py-3 rounded-lg border border-navy-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-colors bg-white"
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";
