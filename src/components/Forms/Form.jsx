import InputControl from "./InputComponent";
import SaveButton from "./SaveButton";
import GoBackButton from "./GoBackButton";
import { useState } from "react";
import { createCamelCase } from "../../utilities/utility";

const Form = ({ title, formControls }) => {
  // manage input state here
  const [inputVal, setInputVal] = useState(
    formControls.reduce((accumulator, controller) => {
      accumulator[createCamelCase(controller.label)] = "";
      return accumulator;
    }, {}),
  );

  // store valid, & error message state
  const [validMessage, setValidMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // validate form data

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setInputVal((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // handle form submission
  const handleSave = (e) => {
    // prevent default behaviour
    e.preventDefault();

    // check the form that is being submitted
  };

  return (
    <form action="/cvs" className="cv-form" noValidate onSubmit={handleSave}>
      <h2 className="form-title">{title}</h2>
      {formControls.map((control, index) => (
        <InputControl
          key={index}
          label={control.label}
          type={control.type}
          value={inputVal[createCamelCase(control.label)]}
          onChange={handleChange}
          validMessage={validMessage}
          errorMessage={errorMessage}
        />
      ))}
      <span className="form-action">
        <GoBackButton />
        <SaveButton />
      </span>
    </form>
  );
};

export default Form;
