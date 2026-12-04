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
// General Information
forms.addForm("General Information");
forms.addFormControl(1, "Name", "text");
forms.addFormControl(1, "Email", "email");
forms.addFormControl(1, "Phone", "text");
forms.addFormControl(1, "Address", "text");

// Summary form
forms.addForm("Summary");
forms.addFormControl(2, "Photo", "file");
forms.addFormControl(2, "Summary", "textarea");

// Education & Training
forms.addForm("Education & Training");
forms.addFormControl(3, "School", "text");
forms.addFormControl(3, "Degree", "text");
forms.addFormControl(3, "Year of Completion", "date");

// Work History / Professional Experience
forms.addForm("Work History | Professional Experience");
forms.addFormControl(4, "Company", "text");
forms.addFormControl(4, "Title", "text");
forms.addFormControl(4, "Responsibilities", "textarea");
forms.addFormControl(4, "Start Date", "date");
forms.addFormControl(4, "End Date", "date");

// Create a method to make a string of words camelCase
const createCamelCase = (str) => {
  return str
    .trim() // Removes accidental spaces at the start or end
    .toLowerCase()
    .replace(/^[a-z]|\s+([a-z])/g, (match, group1) =>
      group1 ? group1.toUpperCase() : match.toLowerCase(),
    );
};

export { forms, createCamelCase };
