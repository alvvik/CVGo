import {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
} from "react";

type InputCustomProps =
  | (InputHTMLAttributes<HTMLInputElement> & {
      label?: string;
      icon?: ReactNode;
      type?: string;
    })
  | (TextareaHTMLAttributes<HTMLTextAreaElement> & {
      label?: string;
      icon?: ReactNode;
      type?: string;
    });

export default function InputCustom({
  label,
  icon,
  name,
  id,
  type,
  ...props
}: InputCustomProps) {
  const inputId = id || name || "input";
  const isTextarea = type === "textarea";

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-fluid-small font-semibold uppercase tracking-[0.08em] text-text/75"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {icon && <div className="absolute left-3.5 text-primary/80">{icon}</div>}

        {isTextarea ? (
          <textarea
            id={inputId}
            name={name}
            className={`min-h-[120px] w-full resize-y rounded-xl border border-primary/15 bg-white/80 px-3.5 py-3 text-text shadow-[0_8px_20px_rgba(24,143,236,0.06)] transition-all duration-200 placeholder:text-text/35 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10 ${
              icon ? "pl-11" : ""
            }`}
            {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            id={inputId}
            name={name}
            type={type as InputHTMLAttributes<HTMLInputElement>["type"]}
            className={`w-full rounded-xl border border-primary/15 bg-white/80 px-3.5 py-3 text-text shadow-[0_8px_20px_rgba(24,143,236,0.06)] transition-all duration-200 placeholder:text-text/35 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10 ${
              icon ? "pl-11" : ""
            }`}
            {...(props as InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
      </div>
    </div>
  );
}
