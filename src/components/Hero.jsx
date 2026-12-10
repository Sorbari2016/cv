import sampleCV from "../assets/images/clare_cv_sample.png";

const Hero = ({ onClick }) => {
  return (
    <div id="hero">
      <section className="left">
        <div className="headings">
          <p className="eyebrow">Free Online CV Builder</p>
          <h1>Build a resume that gets you hired, at no cost</h1>
        </div>
        <p className="subtitle">
          Get started in minutes — no credit card required.
        </p>
        <button className="btn-cta" onClick={onClick}>
          Create a New CV
        </button>
      </section>

      <section className="right">
        <div className="sample-container">
          <div className="sample">
            <img src={sampleCV} alt="Sample CV" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
