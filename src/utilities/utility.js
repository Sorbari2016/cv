// Create a template
class FormControl {
  constructor(label, type) {
    this.label = label;
    this.type = type;
  }
}

class Form {
  constructor(id, title) {
    this.id = id;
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

class FormsManager {
  constructor() {
    this.forms = [];
  }

  // get form
  getFormById(formId) {
    return this.forms.find((f) => f.id === formId);
  }

  addForm(title) {
    const forms = this.forms;
    let formId;

    if (forms.length === 0) {
      formId = 1;
    } else {
      const lastForm = forms[forms.length - 1];
      formId = lastForm.id + 1;
    }

    const newForm = new Form(formId, title);
    forms.push(newForm);
  }

  addFormControl(formId, label, type = "text") {
    // get form
    const form = this.getFormById(formId);

    if (!form) throw new Error("Form not found!");

    form.addControl(label, type);
  }
}

const forms = new FormsManager();
forms.addForm("General Information");
forms.addFormControl(1, "Name", "text");
forms.addFormControl(1, "Email", "email");
forms.addFormControl(1, "Phone", "text");

forms.addForm("Education & Training");
forms.addFormControl(2, "School", "text");
forms.addFormControl(2, "Degree", "text");
forms.addFormControl(2, "Year of Completion", "date");

forms.addForm("Work History | Professional Experience");
forms.addFormControl(3, "Company", "text");
forms.addFormControl(3, "Title", "text");
forms.addFormControl(3, "Responsibilities", "textarea");
forms.addFormControl(3, "Start Date", "date");
forms.addFormControl(3, "End Date", "date");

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
// function validateField(field, errEl, valEl) {
//   if (!field) {
//     console.warn("Element not found");
//     return false;
//   }

//   const label = field.id
//     ? field.id[0].toUpperCase() + field.id.slice(1)
//     : "Label";

//   // clear previous custom message
//   field.setCustomValidity("");

//   // built-in validity checks with custom messages
//   if (field.validity.valueMissing) {
//     field.setCustomValidity(`${label} is required`);
//   } else if (field.validity.typeMismatch) {
//     field.setCustomValidity(`Please enter a valid ${label}`);
//   } else if (field.validity.tooShort) {
//     field.setCustomValidity(`${label} is too short`);
//   } else if (field.validity.tooLong) {
//     field.setCustomValidity(`${label} is too long`);
//   } else if (field.validity.patternMismatch) {
//     field.setCustomValidity(`${label} does not match the required pattern`);
//   }

//   const isValid = field.checkValidity();

//   if (isValid) {
//     if (valEl) valEl.textContent = "✔";
//     if (errEl) {
//       errEl.classList.remove("error");
//       errEl.textContent = "";
//     }
//   } else {
//     if (valEl) valEl.textContent = "";
//     if (errEl) {
//       errEl.classList.add("error");
//       errEl.textContent = field.validationMessage;
//     }
//   }

//   return isValid;
// }

export { forms, createCamelCase };
