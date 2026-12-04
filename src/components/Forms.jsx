import { useState } from "react";
import { forms } from "../utilities/utility.js";
import Form from "./Forms/Form.jsx";
import Review from "./Forms/Review.jsx";
import Main from "./Main.jsx";

const Forms = ({ savedData, onSave }) => {
  const [formIndex, setFormIndex] = useState(1);
  const [errorMessage, setErrorMessage] = useState("");
  const currentForm = forms.getFormById(formIndex); // derived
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

    if (formIndex === 3) {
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

  // render the review element if we get to the last form
  if (formIndex > 3) {
    // handle a form edit
    const handleEdit = (stepId) => {
      setFormIndex(stepId);
      setIsReviewing(false);
    };

    // handle submit within review
    const handleSubmit = (e) => {
      e.preventDefault();

      // get data
      const reveiewForm = e.currentTarget;
      const CVdata = new FormData(reveiewForm);

      // save data
      onSave(CVdata);
      // toggle isLoading state
      setIsLoading(true);

      // create a custom name of the pdf document
      const { name: fullName } = savedData[1];
      const originalTitle = document.title;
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
        setToast={showToast}
      />
    );
  }

  // render the main element if try to go back from the first form
  if (formIndex < 1) return <Main />;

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

export default Forms;
