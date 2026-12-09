import InputControl from "./InputComponent.jsx";
import SaveButton from "./SaveButton";
import GoBackButton from "./GoBackButton";
import { useState } from "react";
import { createCamelCase } from "../../utilities/utility";
import { AddButton } from "../Forms/AddButton.jsx";

const Form = ({
  title,
  formControls,
  initialData = {},
  onFormSubmit,
  onCancel,
  error,
  onClearError,
  onAdd,
  onSave,
}) => {
  const [inputValue, setInputValue] = useState(() =>
    formControls.reduce((accumulator, controller) => {
      const key = createCamelCase(controller.label);
      accumulator[key] = initialData[key] || "";
      return accumulator;
    }, {}),
  );

  const handleChange = (e) => {
    // also get the form
    const { name, value, form } = e.target;

    setInputValue((prev) => ({
      ...prev,
      [name]: value,
    }));

    // clear error when all fields pass validation
    if (error && form?.checkValidity()) onClearError();
  };

  return (
    <form action="/cvs" className="cv-form" noValidate onSubmit={onFormSubmit}>
      <h2 className="form-title">{title}</h2>
      {formControls.map((control) => {
        const key = createCamelCase(control.label);
        return (
          <InputControl
            key={key}
            label={control.label}
            type={control.type}
            value={inputValue[key]}
            onChange={handleChange}
          />
        );
      })}
      {error && <small className="error-message">{error}</small>}
      <span className="form-action">
        <GoBackButton onCancel={onCancel} />
        <SaveButton onSave={onSave} />
        {title.startsWith("Work") ? <AddButton onAdd={onAdd} /> : null}
      </span>
    </form>
  );
};

export default Form;
