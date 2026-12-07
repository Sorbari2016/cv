import { createCamelCase, formsManager } from "../../utilities/utility.js";
import editIcon from "../../assets/icons/edit-icon.png";
import addressIcon from "../../assets/icons/address-icon.png";
import emailIcon from "../../assets/icons/email-icon.png";
import phoneIcon from "../../assets/icons/phone-icon.png";
import startOverIcon from "../../assets/icons/start-over-icon.png";
import deleteIcon from "../../assets/icons/delete-icon.png";
import { useEffect, useState } from "react";

const Review = ({
  savedData = {},
  onEditStep,
  onSubmit,
  onLoading,
  showToast,
  onReset,
}) => {
  // safe destructuring with defaults
  const {
    name = "",
    email = "",
    phone = "",
    address = "",
  } = savedData[1] || {};
  const { photo = null, summary = "" } = savedData[2] || {};
  const {
    school = "",
    degree = "",
    discipline = "",
    yearOfCompletion = "",
  } = savedData[3] || {};
  const {
    title = "",
    company = "",
    responsibilities = "",
    startDate = "",
    endDate = "",
  } = savedData[4] || {};

  const [photoUrl, setPhotoUrl] = useState(null);

  // we use createObjectURL, & revokeObjectURL in in retrieving or rendering photos in File object format
  useEffect(() => {
    if (photo instanceof File) {
      const objectUrl = URL.createObjectURL(photo); // createObjectURL creates a temporary URL representing that file
      setPhotoUrl(objectUrl);
      return () => URL.revokeObjectURL(objectUrl); // revokeObjectURL the removes temporary URL created, so that too memory isnt used
    }
    setPhotoUrl(typeof photo === "string" ? photo : null);
  }, [photo]);

  return (
    <div className="review">
      {/*left-side, preview */}
      <div className="document-preview">
        <article className="cv-page">
          <section className="basic-info">
            {photoUrl && (
              <div className="photo-container">
                <img
                  src={photoUrl}
                  alt={name || "Candidate photo"}
                  className="candidate-img"
                />
              </div>
            )}
            <div className="section-details">
              <h1 className="candidate-name">{name || "Your Name"}</h1>
              <ul className="contact-list">
                <li className="contact-item">
                  <img src={addressIcon} alt="" className="icon" />
                  <span>{address}</span>
                </li>
                <li className="contact-item">
                  <img src={phoneIcon} alt="" className="icon" />
                  <a href={`tel:${phone}`}>{phone}</a>
                </li>
                <li className="contact-item">
                  <img src={emailIcon} alt="" className="icon" />
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              </ul>
            </div>
          </section>

          <hr />

          <section className="summary">
            <h4 className="section-title">Summary</h4>
            <p className="summary-text">{summary}</p>
          </section>

          <section className="education">
            <h4 className="section-title">Education</h4>
            <div className="section-details">
              <div className="school">
                <span className="school-name">{school || "—"}</span>
              </div>
              <div className="degree">
                <span className="degree-title">{`${degree || "—"} in ${discipline}`}</span>
              </div>
              <div className="year-of-completion">
                {yearOfCompletion || "—"}
              </div>
            </div>
          </section>

          <section className="experience">
            <h4 className="section-title">Experience</h4>
            <ul className="experience-list">
              <li className="experience-item">
                <div className="job">
                  <span className="job-title">
                    {title || "Job Title"}
                    {(startDate || endDate) && (
                      <>
                        {" "}
                        • {startDate || "?"} - {endDate || "Present"}
                      </>
                    )}
                  </span>
                </div>
                <div className="company">
                  <span className="company-name">{company || "Company"}</span>
                </div>
                <div className="responsibilities">
                  {responsibilities || "No responsibilities listed."}
                </div>
              </li>
            </ul>
          </section>
        </article>
      </div>

      {/* right-side, review form */}
      <div className="review-pane">
        <form className="review-form" onSubmit={onSubmit}>
          <header className="review-header">
            <h1>Review &amp; Submit</h1>
            <p>Please check your details below before generating your CV.</p>
          </header>

          {formsManager.forms.map((section) => {
            const sectionData = savedData[section.id] || {};

            return (
              <section key={section.id} className="review-section">
                <div className="review-section-header">
                  <h2>{section.title}</h2>
                  {!onLoading && (
                    <button
                      type="button"
                      className="btn btn-edit"
                      onClick={() => onEditStep(section.id)}
                    >
                      <img src={editIcon} alt="" width={18} height={18} />
                      Edit
                    </button>
                  )}
                </div>

                <dl className="review-details">
                  {section.controls.map((control) => {
                    const key = createCamelCase(control.label);
                    const value = sectionData[key];
                    const isFile = value instanceof File; // check if data instance of File
                    return (
                      <div key={key} className="review-item">
                        <dt>{control.label}</dt>
                        {/* render conditionally, if a file or not */}
                        <dd>
                          {isFile ? (
                            <span>{value.name}</span>
                          ) : value ? (
                            value
                          ) : (
                            <em>Not provided</em>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </section>
            );
          })}

          <div className="final-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onReset}
              disabled={onLoading}
            >
              <img src={startOverIcon} alt="" width={18} height={18} />
              Start Over
            </button>

            <button
              type="button"
              className="btn btn-danger"
              onClick={() => onEditStep(0)}
              disabled={onLoading}
            >
              <img src={deleteIcon} alt="" width={18} height={18} />
              Delete
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={onLoading}
            >
              {onLoading ? "Generating PDF..." : "Download PDF"}
            </button>
          </div>
        </form>
        {showToast && (
          <div className={`toast show`}>
            Your CV is ready! Save as PDF in the print dialog.
          </div>
        )}
      </div>
    </div>
  );
};

export default Review;
