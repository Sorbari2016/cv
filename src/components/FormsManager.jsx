import { useState } from "react";
import { formsManager } from "../utilities/utility.js";
import Form from "./Forms/Form.jsx";
import Review from "./Forms/Review.jsx";
import Main from "./Main.jsx";

const FormsManager = ({ savedData, onSave, onExit, onReset }) => {
  const [formIndex, setFormIndex] = useState(1);
  const [errorMessage, setErrorMessage] = useState("");
  const currentForm = formsManager.getFormById(formIndex); // derived
  const [isReviewing, setIsReviewing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    // prevent default behaviour
    e.preventDefault();

    const form = e.currentTarget;

    // check if form is validated
    if (!form.checkValidity()) {
      setErrorMessage("Some required fields are empty");
      return;
    }

    setErrorMessage("");

    // get form data
    const formData = new FormData(form);
    const newInfo = Object.fromEntries(formData.entries());
    onSave(formIndex, newInfo);
    setFormIndex((prevIndex) => prevIndex + 1);

    if (formIndex === formsManager.forms.length) {
      setIsReviewing(true);
    }
  };

  const handleCancel = () => {
    setErrorMessage("");
    setFormIndex((prevIndex) => prevIndex - 1);
  };

  // method to clear error after validation
  const handleClearError = () => {
    setErrorMessage("");
  };

  // render the Review component, if form index is bigger than the total forms
  if (formIndex > formsManager.forms.length) {
    // handle a form edit
    const handleEdit = (stepId) => {
      setFormIndex(stepId);
      setIsReviewing(false);
    };

    // create a method to handle start over
    const handleStartOver = (stepIndex) => {
      setFormIndex(stepIndex);

      onReset(stepIndex);
    };

    // handle submit within review
    const handleSubmit = (e) => {
      e.preventDefault();

      // get data
      const reveiewForm = e.currentTarget;
      const CVdata = new FormData(reveiewForm);

      // toggle isLoading state
      setIsLoading(true);

      // create a custom name of the pdf document
      const { name: fullName } = savedData[1];
      const originalTitle = document.title;

      // register a one-time 'afterprint' listener before calling windpw.print()
      window.addEventListener(
        "afterprint",
        () => {
          document.title = originalTitle;
        },
        { once: true },
      );

      // check document title before actually printing
      document.title = `${fullName.trim().replace(/\s+/g, "_")}_CV`;

      setTimeout(() => {
        // set confirmation toast
        setShowToast(true);
        setTimeout(() => {
          window.print(); // Native Print-to-PDF using your @media print CSS

          // restore state & title
          document.title = originalTitle;
          setIsLoading(false);
          setShowToast(false);
        }, 3000);
      }, 2000);
    };

    return (
      <Review
        savedData={savedData}
        onEditStep={handleEdit}
        onSubmit={handleSubmit}
        onLoading={isLoading}
        showToast={showToast}
        onReset={() => handleStartOver(1)}
      />
    );
  }

  if (!formIndex) onExit(); // let the Main component control the return to homepage

  return (
    <Form
      key={formIndex}
      title={currentForm.title}
      formControls={currentForm.controls}
      initialData={savedData[formIndex]}
      onFormSubmit={handleSubmit}
      onCancel={handleCancel}
      error={errorMessage}
      onClearError={handleClearError}
    />
  );
};

export default FormsManager;
