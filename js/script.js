
const operators = document.getElementById("operators");
const controllers = document.getElementById("controllers");
// Get a reference to the numbers div
const numbersDiv = document.getElementById("numbers");
// Get a reference to the display element
const displayElement = document.getElementById("display");

const operatorSymbols = ["+", "-", "*", "/", "="];


// operatorSymbols.forEach(symbol => {
//     const button = document.createElement("button"); //Create the buttons

//     button.textContent = symbol; //Set the button's text 
//     button.classList.add("operator-btn");
   
//     operators.appendChild(button); //Add the buttons to the Operator DIV
// });
//State variables for operators
let firstNumber = null;
let currentOperator = null;
let shouldResetDisplay = false;


// Function to auto-size text in display
function autoSizeText() {
    const display = displayElement;
    const container = display.parentElement; // Get the calculator body container
    const maxWidth = container.offsetWidth - 16; // Account for padding
    const maxHeight = 80; // Your display height
    let fontSize = 50; // Starting font size (matches your CSS)
    const minFontSize = 30; // Minimum readable font size
    
    // Reset to max size first
    display.style.fontSize = fontSize + 'px';
    
    // Gradually reduce font size until text fits
    while ((display.scrollWidth > maxWidth || display.scrollHeight > maxHeight) && fontSize > minFontSize) {
        fontSize -= 2; // Reduce by 2px each time
        display.style.fontSize = fontSize + 'px';
    }
}


operatorSymbols.forEach(symbol => {
    const button = document.createElement("button");
    button.textContent = symbol;
    button.classList.add("operator-btn");
    
    button.addEventListener("click", () => {
        if (symbol === "=") {
            // Perform calculation
            if (firstNumber !== null && currentOperator && displayElement.textContent) {
                const secondNumber = parseFloat(displayElement.textContent);
                let result;
                
                switch (currentOperator) {
                    case "+":
                        result = firstNumber + secondNumber;
                        break;
                    case "-":
                        result = firstNumber - secondNumber;
                        break;
                    case "*":
                        result = firstNumber * secondNumber;
                        break;
                    case "/":
                        if (secondNumber === 0) {
                            result = "Error";
                        } else {
                            result = firstNumber / secondNumber;
                        }
                        break;
                }
                
                displayElement.textContent = result;
                autoSizeText();
                firstNumber = null;
                currentOperator = null;
                shouldResetDisplay = true;
            }
        } else {
            // Handle operators (+, -, *, /)
            if (displayElement.textContent && !shouldResetDisplay) {
                firstNumber = parseFloat(displayElement.textContent);
                currentOperator = symbol;
                shouldResetDisplay = true;
            }
        }
    });

    operators.appendChild(button);
});







// Use a for loop to create number buttons 0 through 9
for (let i = 0; i < 10; i++) {
  // Create a new button element
  const button = document.createElement("button");

  // Set the button's text content to the current number
  button.textContent = i;

  // Add a class for styling (optional)
  button.classList.add("number-btn");

            // // Add an event listener to the button
            // button.addEventListener("click", () => {
            //     // Get current display value (or empty string if none)
            //     const currentValue = displayElement.textContent || '';
                
            //     // Append the clicked number to the display
            //     displayElement.textContent = currentValue + i.toString();
                
            //     // Optional: log for debugging
            //     console.log(`Number "${i}" was clicked. Display now: ${displayElement.textContent}`);
    // Add an event listener to the button
button.addEventListener("click", () => {
    if (shouldResetDisplay) {
        // Start a new number after operator was clicked
        displayElement.textContent = i.toString();
        shouldResetDisplay = false; // Reset the flag after starting new number
    } else {
        // Get current display value (or empty string if none)
        const currentValue = displayElement.textContent || '';
        
        // Append the clicked number to the display
        displayElement.textContent = currentValue + i.toString();
    }        

  });

  // Append the new button to the numbers div
  numbersDiv.appendChild(button);
  autoSizeText();
}





const clearBtn = document.createElement("button");
clearBtn.textContent = "C";
clearBtn.style.fontSize = "24px";
clearBtn.style.padding = "10px";
clearBtn.style.backgroundColor = "red";
clearBtn.style.color = "white";
clearBtn.style.border = "none";
clearBtn.style.borderRadius = "5px";
clearBtn.style.width = "95%"
clearBtn.style.margin = "10px auto";
clearBtn.style.cursor = "pointer";
clearBtn.addEventListener("click", () => {
displayElement.textContent = "";
// Reset to default font size
displayElement.style.fontSize = "50px";

});

controllers.appendChild(clearBtn);



