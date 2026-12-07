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
  // remove getControl methods, as it is not really need!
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

const formsManager = new FormsManager();
// General Information
formsManager.addForm("General Information");
formsManager.addFormControl(1, "Name", "text");
formsManager.addFormControl(1, "Email", "email");
formsManager.addFormControl(1, "Phone", "text");
formsManager.addFormControl(1, "Address", "text");

// Summary form
formsManager.addForm("Summary");
formsManager.addFormControl(2, "Photo", "file");
formsManager.addFormControl(2, "Summary", "textarea");

// Education & Training
formsManager.addForm("Education & Training");
formsManager.addFormControl(3, "School", "text");
formsManager.addFormControl(3, "Degree", "text");
formsManager.addFormControl(3, "Discipline", "text");
formsManager.addFormControl(3, "Year of Completion", "date");

// Work History / Professional Experience
formsManager.addForm("Work History | Professional Experience");
formsManager.addFormControl(4, "Company", "text");
formsManager.addFormControl(4, "Title", "text");
formsManager.addFormControl(4, "Responsibilities", "textarea");
formsManager.addFormControl(4, "Start Date", "date");
formsManager.addFormControl(4, "End Date", "date");

// Create a method to make a string of words camelCase
const createCamelCase = (str) => {
  return str
    .trim() // Removes accidental spaces at the start or end
    .toLowerCase()
    .replace(/^[a-z]|\s+([a-z])/g, (match, group1) =>
      group1 ? group1.toUpperCase() : match.toLowerCase(),
    );
};

export { formsManager, createCamelCase };
