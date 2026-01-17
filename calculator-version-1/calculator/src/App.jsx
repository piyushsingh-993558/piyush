import styles from "./App.module.css";
import Display from "./components/Display";
import ButtonsContainer from "./components/ButtonsContainer";
import { useState } from "react";

function App() {
// setcalVal is a function provided by React to update calVal and tell React to re-render the component.
  const [calVal, setcalVal] = useState("");
  // calVal stores calculator display value

  const onButtonClick = (buttonText) => {

    if (buttonText === 'c') {
      // clear display
      setcalVal("");
    }
    else if (buttonText === '=') {
      // evaluate expression
     const result=eval(calVal);
     setcalVal(result);
    }
    else {
      const newDisplayValue = calVal + buttonText;
      setcalVal(newDisplayValue);
      // ❌ earlier mistakes:
      // setCalVal(neDisplayVaalue)
    }
  };

  return (
    <> 
      <div className={styles.calculator}>
        
        <Display displayValue={calVal}></Display>
        {/* displayValue is passed as prop */}

        <ButtonsContainer onButtonClick={onButtonClick}></ButtonsContainer>
        {/* parent gives function, child calls it */}

      </div>
    </>
  );
}

export default App;
