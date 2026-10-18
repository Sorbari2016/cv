import { useState } from "react";
import { createCamelCase } from "../../utilities/utility";

const InputControl = ({
  label,
  type,
  value,
  onChange,
  validMessage,
  errorMessage,
}) => {
  // use camelCase for labels that contain more than one word
  let nameValue = createCamelCase(label);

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
          required
        />
        <span className="valid-indicator">{validMessage}</span>
      </label>
      <small className="error-message">{errorMessage}</small>
    </div>
  );
};

export default InputControl;
