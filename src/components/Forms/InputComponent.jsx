import { useState } from "react";
import { createCamelCase } from "../../utilities/utility";

const InputControl = ({ label, type, value, onChange }) => {
  const [error, setError] = useState("");
  const [isValidated, setIsValidated] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // use camelCase for labels that contain more than one word
  let nameValue = createCamelCase(label);

  // handle validation using Constraint validation API
  const handleValidation = (e) => {
    const field = e.target;
    const fieldLabel = field
      ? field
          .closest("label")
          .textContent.match(/[A-Za-z]+(?:\s+[A-Za-z]+)*/)?.[0]
      : "Field";
    const validity = field.validity;

    let message = "";

    if (validity.valueMissing) {
      message = `${fieldLabel} is required`;
    } else if (validity.typeMismatch) {
      message = `Please enter a valid ${fieldLabel}`;
    } else if (validity.tooShort) {
      message = `${fieldLabel} is too short`;
    } else if (validity.tooLong) {
      message = `${fieldLabel} is too long`;
    } else if (validity.patternMismatch) {
      message = `${fieldLabel} does not match the required pattern`;
    }

    // update state instead of manually directly manipulating domo
    setError(message);
    setIsValidated(true);
  };

  return (
    <div className="form-item">
      <label htmlFor={nameValue}>
        <span className="required-indicator">* </span>
        {label}:
        {type === "textarea" ? (
          <textarea
            name={nameValue}
            value={value || ""}
            id={nameValue}
            onBlur={handleValidation}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            rows={isFocused ? 3 : 1}
            required
          ></textarea>
        ) : (
          <input
            type={type}
            id={nameValue}
            name={nameValue}
            value={value || ""}
            onBlur={handleValidation}
            onChange={onChange}
            required
          />
        )}
        {/* conditionally render info elements */}
        {isValidated && !error && <span className="valid-indicator">✔️</span>}
      </label>
      {error && <small className="error-message">{error}</small>}
    </div>
  );
};

export default InputControl;
