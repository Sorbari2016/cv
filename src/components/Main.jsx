import { useState } from "react";
import Hero from "./Hero";
import Forms from "./Forms";

const Main = () => {
  // stored the click state of the cta button
  const [isClicked, setIsClicked] = useState(false);
  const [information, setInformation] = useState({});

  // create method to handle cta button click
  const handleClick = () => {
    setIsClicked((prev) => !prev);
  };

  console.log(information);

  // handle form submission
  const handleSave = (stepIndex, newInfo) => {
    console.log(stepIndex);
    // save data
    setInformation((prevInfo) => ({
      ...prevInfo,
      [stepIndex]: newInfo,
    }));
  };

  return (
    <main>
      {isClicked ? (
        <Forms savedData={information} onSave={handleSave} />
      ) : (
        <Hero onClick={handleClick} />
      )}
    </main>
  );
};

export default Main;
