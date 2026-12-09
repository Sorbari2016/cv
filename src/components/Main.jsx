import { useState } from "react";
import Hero from "./Hero";
import FormsManager from "./FormsManager";

const Main = () => {
  // stored the click state of the cta button
  const [isClicked, setIsClicked] = useState(false);
  const [information, setInformation] = useState({});

  console.log(information);

  // create method to handle cta button click
  const handleClick = () => {
    setIsClicked((prev) => !prev);
  };

  // handle form submission
  const handleSave = (stepIndex, newInfo) => {
    // save data
    setInformation((prevInfo) => {
      // check if we are saving for the experience step
      if (String(stepIndex) === "4") {
        const existingExperiences = prevInfo[stepIndex] || []; // store previous experience or an empty array
        return {
          ...prevInfo,
          [stepIndex]: [...existingExperiences, newInfo],
        };
      }

      // default behaviour for step 1 - 3
      return {
        ...prevInfo,
        [stepIndex]: newInfo,
      };
    });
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
