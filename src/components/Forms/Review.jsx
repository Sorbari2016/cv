import { createCamelCase, forms } from "../../utilities/utility.js";
import editIcon from "../../assets/icons/edit-icon.png";

export default function Review({ savedData = {}, onEditStep, onSubmit }) {
  return (
    <form className="review-form" onSubmit={onSubmit}>
      <h1>Review &amp; Submit</h1>
      <p>Please check your details below before generating your CV.</p>

      {/* loop through all form definitions to render each section */}
      {forms.forms.map((section) => {
        const sectionData = savedData[section.id] || {};

        return (
          <section key={section.id} className="review-section">
            <div className="review-section-header">
              <h2>{section.title}</h2>
            </div>

            <dl className="review-details">
              {section.controls.map((control) => {
                const key = createCamelCase(control.label);
                return (
                  <div key={key} className="review-item">
                    <dt>{control.label}:</dt>
                    <dd>{sectionData[key] || "Not provided"}</dd>
                  </div>
                );
              })}
            </dl>
            <div className="review-action">
              <button
                type="button"
                className="btn btn-edit"
                onClick={() => onEditStep(section.id)}
                style={{ backgroundColor: "transparent", border: "none" }}
              >
                <img
                  src={editIcon}
                  alt="edit icon"
                  width={"24px"}
                  height={"24px"}
                />
              </button>
            </div>
          </section>
        );
      })}

      <div className="final-actions">
        <button
          type="button"
          className="btn btn-review"
          onClick={() => onEditStep(1)}
        >
          Start Over
        </button>
        <button type="submit" className="btn btn-submit">
          Generate CV
        </button>
      </div>
    </form>
  );
}
