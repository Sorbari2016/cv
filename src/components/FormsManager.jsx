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
  const [isAddingExperience, setIsAddingExperience] = useState(false);

  // track if we are on the experience step, derived
  const isExperienceStep = formIndex === formsManager.forms.length;

  const handleAdd = () => {
    setIsAddingExperience(true);
  };

  const handleSave = () => {
    setIsAddingExperience(false);
  };

  const handleSubmit = (e) => {
    // prevent default behaviour
    e.preventDefault();

    // get form, & form data
    const form = e.currentTarget;
    const formData = new FormData(form);
    const newInfo = Object.fromEntries(formData.entries());

    // check if all input in the current form are completely empty
    const isFormCompletelyEmpty = Object.values(newInfo).every(
      (val) => typeof val === "string" && val.trim() === "",
    );

    // check if user already has experience
    const hasExp = Array.isArray(savedData[4]) && savedData[4].length;

    // allow skipping on exp step, if there is atleast 1 exp
    if (
      isExperienceStep &&
      !isAddingExperience &&
      hasExp &&
      isFormCompletelyEmpty
    ) {
      setErrorMessage("");
      setFormIndex((prevIndex) => prevIndex + 1);
      return;
    }

    // check if form is validated
    if (!form.checkValidity() && savedData[4]?.length > 0) {
      setErrorMessage("Some required fields are empty");
      return;
    }

    // clear error message, & save info
    setErrorMessage("");
    onSave(formIndex, newInfo);

    // check if trying to add an experience
    if (isAddingExperience) {
      setIsAddingExperience(false);
      setFormIndex(formsManager.forms.length);
    } else {
      setFormIndex((prevIndex) => prevIndex + 1);
    }

    if (formIndex > formsManager.forms.length) {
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
        isLoading={isLoading}
        showToast={showToast}
        onReset={() => handleStartOver(1)}
      />
    );
  }

  if (!formIndex) onExit(); // let the Main component control the return to homepage

  // get count of experience
  const experienceCount = Array.isArray(savedData[4]) ? savedData[4].length : 0;

  return (
    <Form
      key={`${formIndex}-${experienceCount}`}
      title={currentForm.title}
      formControls={currentForm.controls}
      initialData={isExperienceStep ? {} : savedData[formIndex]}
      onFormSubmit={handleSubmit}
      onCancel={handleCancel}
      error={errorMessage}
      onClearError={handleClearError}
      onAdd={handleAdd}
      onSave={handleSave}
    />
  );
};

export default FormsManager;
