
import { useId } from "react";

interface FormInputProps {
  label: string;
  name: string;
  value: string;
  type?: "text" | "email";
  error?: string;
  required?: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
}

export default function FormInput({
  label,
  name,
  value,
  type = "text",
  error,
  required = false,
  onChange,
  onBlur
}: FormInputProps) {

  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="form-field">

      <label htmlFor={id}>
        {label}
        {required && " *"}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        value={value}
        required={required}
        className={error ? "input-error" : ""}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={event =>
          onChange(event.target.value)
        }
        onBlur={onBlur}
      />

      {error && (
        <span
          id={errorId}
          className="error-message"
        >
          {error}
        </span>
      )}

    </div>
  );
}
