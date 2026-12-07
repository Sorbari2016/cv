import { useState } from "react";
import Hero from "./Hero";
import FormsManager from "./FormsManager";

const Main = () => {
  // stored the click state of the cta button
  const [isClicked, setIsClicked] = useState(false);
  const [information, setInformation] = useState({});

  // create method to handle cta button click
  const handleClick = () => {
    setIsClicked((prev) => !prev);
  };

  // handle form submission
  const handleSave = (stepIndex, newInfo) => {
    // save data
    setInformation((prevInfo) => ({
      ...prevInfo,
      [stepIndex]: newInfo,
    }));
  };

  // create a handle resetting of entire information
  const handleReset = (stepIndex) => {
    setInformation({});
  };

  return (
    <main>
      {isClicked ? (
        <FormsManager
          savedData={information}
          onSave={handleSave}
          onExit={() => setIsClicked(false)}
          onReset={handleReset}
        />
      ) : (
        <Hero onClick={handleClick} />
      )}
    </main>
  );
};

export default Main;
