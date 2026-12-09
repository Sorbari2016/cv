import { createCamelCase, formsManager } from "../../utilities/utility.js";
import editIcon from "../../assets/icons/edit-icon.png";
import addressIcon from "../../assets/icons/address-icon.png";
import emailIcon from "../../assets/icons/email-icon.png";
import phoneIcon from "../../assets/icons/phone-icon.png";
import startOverIcon from "../../assets/icons/start-over-icon.png";
import deleteIcon from "../../assets/icons/delete-icon.png";
import { useEffect, useState } from "react";
import { addIcon } from "./AddButton.jsx";
import removeIcon from "../../assets/icons/cross.png";

const Review = ({
  savedData = {},
  onEditStep,
  onSubmit,
  isLoading,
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

  // change the destructuring for experiences
  const experiences = Array.isArray(savedData[4]) ? savedData[4] : [];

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

          {/* experiences */}
          <section className="experience">
            <h4 className="section-title">Experience</h4>
            <ul className="experience-list">
              {experiences.length > 0 ? (
                experiences.map((exp, index) => (
                  <li key={index} className="experience-item">
                    <div className="job">
                      <span className="job-title">
                        {exp.title || "Job Title"}
                        {(exp.startDate || exp.endDate) && (
                          <>
                            {" "}
                            • {exp.startDate || "?"} -{" "}
                            {exp.endDate || "Present"}
                          </>
                        )}
                      </span>
                    </div>
                    <div className="company">
                      <span className="company-name">
                        {exp.company || "Company"}
                      </span>
                    </div>
                    <div className="responsibilities">
                      {exp.responsibilities || "No responsibilities listed."}
                    </div>
                  </li>
                ))
              ) : (
                <li className="experience-item">No experience added yet.</li>
              )}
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
            const isArraySection = Array.isArray(sectionData);

            return (
              <section key={section.id} className="review-section">
                <div className="review-section-header">
                  <h2>{section.title}</h2>
                  {!isLoading && !isArraySection && (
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

                {isArraySection ? (
                  <>
                    {sectionData.length > 0 ? (
                      sectionData.map((item, idx) => (
                        <dl
                          key={idx}
                          className="review-details experience-group"
                        >
                          {section.controls.map((control) => {
                            const key = createCamelCase(control.label);
                            const value = item[key];
                            return (
                              <div key={key} className="review-item">
                                {control.label === "Company" ? (
                                  <>
                                    <div className="review-item-header">
                                      <dt>{control.label}</dt>
                                      <dd>{value || <em>Not provided</em>}</dd>
                                    </div>
                                    {!isLoading && (
                                      <div className="review-action">
                                        <button
                                          type="button"
                                          className="btn btn-edit"
                                          onClick={() => onEditStep(section.id)}
                                        >
                                          <img
                                            src={removeIcon}
                                            alt="remove icon"
                                            width={18}
                                            height={18}
                                          />
                                          Remove
                                        </button>
                                        <button
                                          type="button"
                                          className="btn btn-edit"
                                          onClick={() => onEditStep(section.id)}
                                        >
                                          <img
                                            src={editIcon}
                                            alt=""
                                            width={18}
                                            height={18}
                                          />
                                          Edit
                                        </button>
                                      </div>
                                    )}
                                  </>
                                ) : (
                                  <>
                                    <dt>{control.label}</dt>
                                    <dd>{value || <em>Not provided</em>}</dd>
                                  </>
                                )}
                              </div>
                            );
                          })}
                        </dl>
                      ))
                    ) : (
                      <p>
                        <em>No experiences added.</em>
                      </p>
                    )}
                    <div className="review-section-footer">
                      <button className="btn btn-add-exp" type="button">
                        <img
                          src={addIcon}
                          alt="add icon"
                          height={18}
                          width={18}
                        />
                        Add More
                      </button>
                    </div>
                  </>
                ) : (
                  <dl className="review-details">
                    {section.controls.map((control) => {
                      const key = createCamelCase(control.label);
                      const value = sectionData[key];
                      const isFile = value instanceof File;
                      return (
                        <div key={key} className="review-item">
                          <dt>{control.label}</dt>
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
                )}
              </section>
            );
          })}

          <div className="final-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onReset}
              disabled={isLoading}
            >
              <img
                src={startOverIcon}
                alt="repeat icon"
                width={18}
                height={18}
              />
              Start Over
            </button>

            <button
              type="button"
              className="btn btn-danger"
              onClick={() => onEditStep(0)}
              disabled={isLoading}
            >
              <img src={deleteIcon} alt="repeat icon" width={18} height={18} />
              Delete
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? "Generating PDF..." : "Download PDF"}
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
