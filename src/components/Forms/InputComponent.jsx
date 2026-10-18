import { useState } from "react";
import { createCamelCase } from "../../utilities/utility";

const InputControl = ({ label, type, value, onChange }) => {
  const [error, setError] = useState("");
  const [isValidated, setIsValidated] = useState(false);

  // use camelCase for labels that contain more than one word
  let nameValue = createCamelCase(label);

  // handle validation using Constraint validation API
  const handleValidation = (e) => {
    const field = e.target;
    const fieldLabel = field
      ? field.id[0].toUpperCase() + field.id.slice(1)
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
      <label htmlFor={label}>
        <span className="required-indicator">* </span>
        {label}:
        <input
          type={type}
          id={nameValue}
          name={nameValue}
          value={value}
          onChange={onChange}
          onBlur={handleValidation}
          required
        />
        {/* conditionally render info elements */}
        {isValidated && !error && <span className="valid-indicator">✔️</span>}
      </label>
      {error && <small className="error-message">{error}</small>}
    </div>
  );
};

export default InputControl;
