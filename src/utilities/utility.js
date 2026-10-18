// Create a template
class FormControl {
  constructor(label, type) {
    this.label = label;
    this.type = type;
  }
}

class Form {
  constructor(title) {
    this.title = title;
    this.controls = [];
  }

  addControl(label, type = "text") {
    if (!label) {
      throw new Error("Label is required");
    }

    let newControl = new FormControl(label, type);
    this.controls.push(newControl);
  }

  getControls() {
    return this.controls;
  }
}

// Create form properties
const generalInfo = new Form("General Information");
generalInfo.addControl("Name", "text");
generalInfo.addControl("Email", "email");
generalInfo.addControl("Phone", "text");

const educationalInfo = new Form("Educational Experience");
educationalInfo.addControl("School", "text");
educationalInfo.addControl("Degree", "text");
educationalInfo.addControl("Year of Completion", "date");

const experience = new Form("Work History | Professional Experience");
experience.addControl("Company", "text");
experience.addControl("Title", "text");
experience.addControl("Responsibilities", "textarea");
experience.addControl("Start Date", "date");
experience.addControl("End Date", "date");

// Create a method to make a string of words camelCase
const createCamelCase = (str) => {
  return str
    .trim() // Removes accidental spaces at the start or end
    .toLowerCase()
    .replace(/^[a-z]|\s+([a-z])/g, (match, group1) =>
      group1 ? group1.toUpperCase() : match.toLowerCase(),
    );
};

// Create validation methods
function validateField(field, errEl, valEl) {
  if (!field) {
    console.warn("Element not found");
    return false;
  }

  const label = field.id
    ? field.id[0].toUpperCase() + field.id.slice(1)
    : "Label";

  //  clear previous custom message
  field.setCustomValidity("");

  // built-in validity checks with custom messages
  if (field.validity.valueMissing) {
    field.setCustomValidity(`${label} is required`);
  } else if (field.validity.typeMismatch) {
    field.setCustomValidity(`Please enter a valid ${label}`);
  } else if (field.validity.tooShort) {
    field.setCustomValidity(`${label} is too short`);
  } else if (field.validity.tooLong) {
    field.setCustomValidity(`${label} is too long`);
  } else if (field.validity.patternMismatch) {
    field.setCustomValidity(`${label} does not match the required pattern`);
  }

  const isValid = field.checkValidity();

  //
  if (isValid) {
    if (valEl) valEl.textContent = "✔";
    if (errEl) {
      errEl.classList.remove("error");
      errEl.textContent = "";
    }
  } else {
    if (valEl) valEl.textContent = "";
    if (errEl) {
      errEl.classList.add("error");
      errEl.textContent = el.validationMessage;
    }
  }

  return isValid;
}

export { generalInfo, educationalInfo, experience, createCamelCase };
