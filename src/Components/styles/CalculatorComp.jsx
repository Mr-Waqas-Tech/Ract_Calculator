
import { useState } from "react"
import "./CalculatorComp.css"

const CalculatorComp = () => {

    const [display, setDisplay] = useState("0");

    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);

    const [operator, setOperator] = useState("");
    const [isOperatorSelected, setIsOperatorSelected] = useState(false);

    // Number Logic
    const handleNumbers = (numb) => {

        if (!isOperatorSelected) {

            setNum1(prev => prev * 10 + numb);

            setDisplay(prev =>
                prev === "0" ? String(numb) : prev + numb
            );

        } else {

            setNum2(prev => prev * 10 + numb);

            setDisplay(prev => prev + numb);

        }
    }

    // Operator Logic
    const handleOperator = (opr, symbol) => {

        if (isOperatorSelected || num1 === 0) {
            return;
        }

        setOperator(opr);
        setIsOperatorSelected(true);

        setDisplay(prev => prev + " " + symbol + " ");

    }

    // Equal Logic
    const handleEquals = () => {

        if (!isOperatorSelected) {
            return;
        }

        let result = 0;

        if (operator === "+") {
            result = num1 + num2;
        }

        else if (operator === "-") {
            result = num1 - num2;
        }

        else if (operator === "*") {
            result = num1 * num2;
        }

        else if (operator === "/") {

            if (num2 === 0) {
                setDisplay("Cannot divide by zero");
                return;
            }

            result = (num1 / num2).toFixed(2);
        }

        setDisplay(String(result));

    }

    // Clear Logic
    const handleClear = () => {

        setDisplay("0");
        setNum1(0);
        setNum2(0);
        setOperator("");
        setIsOperatorSelected(false);

    }

    return (
        <>
            <main>

                <div className="Calculator-container">

                    <div className="value-box">
                        <h1>{display}</h1>
                    </div>

                    <div className="button-container">

                        <button onClick={handleClear} className="btn button1">C</button>

                        <button onClick={() => handleOperator("/", "/")} className="btn">÷</button>

                        <button onClick={() => handleOperator("*", "*")} className="btn">×</button>

                        <button onClick={() => handleOperator("-", "-")} className="btn">−</button>

                    </div>

                    <div className="button-container">

                        <button onClick={() => handleNumbers(7)} className="btn1">7</button>
                        <button onClick={() => handleNumbers(8)} className="btn1">8</button>
                        <button onClick={() => handleNumbers(9)} className="btn1">9</button>

                        <button onClick={() => handleOperator("+", "+")} className="btn1 button2">+</button>

                    </div>

                    <div className="button-container">

                        <button onClick={() => handleNumbers(4)} className="btn1">4</button>
                        <button onClick={() => handleNumbers(5)} className="btn1">5</button>
                        <button onClick={() => handleNumbers(6)} className="btn1">6</button>
                        <button onClick={() => handleNumbers(1)} className="btn1">1</button>

                    </div>

                    <div className="button-container">

                        <button onClick={() => handleNumbers(2)} className="btn1">2</button>
                        <button onClick={() => handleNumbers(3)} className="btn1">3</button>
                        <button onClick={() => handleNumbers(0)} className="btn1">0</button>
                        <button onClick={() => handleNumbers(0)} className="btn1">0</button>

                    </div>

                    <div>

                        <button className="assignment-oprator" onClick={handleEquals}>=</button>

                    </div>

                </div>

            </main>
        </>
    )
}

export default CalculatorComp
