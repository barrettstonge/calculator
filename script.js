

const body = document.body;

const container = document.querySelector('.mainContainer');

const numberButtons = document.createElement("div");
numberButtons.id = 'numberButtons';
numberButtons.className = 'numberButtons'
container.appendChild(numberButtons);




const one = document.createElement('button');
one.id = 'one';
one.className = 'nmbrButton';
one.innerHTML = '1'
one.value = 1;
numberButtons.appendChild(one);

const two = document.createElement('button');
two.id = 'two';
two.className = 'nmbrButton';
two.innerHTML = '2';
two.value = 2;
numberButtons.appendChild(two);

const three = document.createElement('button');
three.id = 'three';
three.className = 'nmbrButton';
three.innerHTML = "3";
three.value = 3;
numberButtons.appendChild(three);

const four = document.createElement('button');
four.id = 'four';
four.className = 'nmbrButton';
four.innerHTML = '4'; 
four.value = 4;
numberButtons.appendChild(four);

const five = document.createElement('button');
five.id = 'five';
five.className = 'nmbrButton';
five.innerHTML = '5';
five.value = 5;
numberButtons.appendChild(five);

const six = document.createElement('button');
six.id = 'six';
six.className = 'nmbrButton';
six.innerHTML = '6';
six.value = 6;
numberButtons.appendChild(six);

const seven = document.createElement('button');
seven.id = "seven";
seven.className = 'nmbrButton';
seven.innerHTML = '7';
seven.value = 7;
numberButtons.appendChild(seven);

const eight = document.createElement('button');
eight.id = 'eight';
eight.className = 'nmbrButton';
eight.innerHTML = "8";
eight.value = 8;
numberButtons.appendChild(eight);

const nine = document.createElement('button');
nine.id = 'nine';
nine.className = 'nmbrButton';
nine.innerHTML = '9';
nine.value = 9;
numberButtons.appendChild(nine);

const zero = document.createElement('button');
zero.id = 'zero';
zero.className = 'nmbrButton';
zero.innerHTML = '0';
zero.value = 0;
numberButtons.appendChild(zero);

const decimal = document.createElement('button');
decimal.id = 'decimal';
decimal.className = 'decimal';
decimal.innerHTML = '.';
numberButtons.appendChild(decimal);

const operatorButtons = document.createElement("div");
operatorButtons.id = 'operatorButtons';
operatorButtons.className = 'buttonOp';
container.appendChild(operatorButtons);

const clear = document.createElement('button');
clear.id = 'clear';
clear.className = 'clear';
clear.innerHTML = 'CLEAR';
operatorButtons.appendChild(clear);

const backSpace = document.createElement('button');
backSpace.id = 'delete';
backSpace.className = 'delete';
backSpace.innerHTML = 'DEL';
operatorButtons.appendChild(backSpace);

const plus = document.createElement('button');
plus.id = 'plus';
plus.className = 'buttonOp'
plus.innerHTML = '+';
operatorButtons.appendChild(plus);

const minus = document.createElement('button');
minus.id = 'minus';
minus.className = 'buttonOp';
minus.innerHTML = '-';
operatorButtons.appendChild(minus);

const multiply = document.createElement('button');
multiply.id = 'multiply';
multiply.className = 'buttonOp';
multiply.innerHTML = '*';
operatorButtons.appendChild(multiply);

const divide = document.createElement('button');
divide.id = 'divide';
divide.classList = 'buttonOp';
divide.innerHTML = '/';
operatorButtons.appendChild(divide);

const equals = document.createElement('button');
equals.id = 'equals';
equals.className = 'equals';
equals.innerHTML = '=';
operatorButtons.appendChild(equals);




let result = document.createElement("span");
result.id = "result";


display.appendChild(result);



const buttons = document.querySelectorAll('.mainContainer');

const maxDigits = 11;

const nmbrButton = document.querySelectorAll('.nmbrButton');
const opButton = document.querySelectorAll('.buttonOp');


let a = '';
let b = '';
let currentOperator = '';
let nextValueShouldResetDisplay = false;

nmbrButton.forEach((button) => {
  button.addEventListener('click', (event) => {
     if (nextValueShouldResetDisplay) {
      result.innerText = '';
      nextValueShouldResetDisplay = false;
    }

    const currentDigits = display.textContent.replace(/[^0-9]/g, '').length;
    if (currentDigits < maxDigits && (Number(event.target.value) === 0 || Number(event.target.value) < 10 )) {

      return result.innerText += event.target.value;
    };
   
  

  })
});

document.addEventListener("keydown", (event) => {
  if (nextValueShouldResetDisplay) {
      result.innerText = '';
      nextValueShouldResetDisplay = false;
    }
  
    if (event.code.startsWith("Digit") || event.code.startsWith("Numpad")) {
      const digit = event.code.replace(/^(Digit|Numpad)/, "");
      const currentDigits = display.textContent.replace(/[^0-9]/g, '').length;
      if (currentDigits < maxDigits &&/^[0-9]$/.test(digit)) {
        return result.innerText += digit;
      }
  }
});


  backSpace.addEventListener('click', (event) => {
    if (event.target.textContent === 'DEL')
      return result.innerText = display.innerText.slice(0, -1);
  })
;

document.addEventListener("keydown", (event) => {
  if (event.key === "Delete" || event.key === "Backspace") {
    return result.innerText = display.innerText.slice(0, -1);
  }});




  clear.addEventListener('click', (event) => {
    if (event.target.textContent === 'CLEAR') { result.innerText = ''; a = ''; b = ''; currentOperator = ''; nextValueShouldResetDisplay = true; }
  })
;

const operators = ['+', '-', '*', '/'];

opButton.forEach((button) => {
  button.addEventListener('click', (event) => {
    const clickedOp = event.target.textContent;
    if (!operators.includes(clickedOp)) return;

     if (currentOperator !== '' && nextValueShouldResetDisplay) {
      currentOperator = clickedOp;
      return;
    }

    if (currentOperator === '') {
      if (result.textContent === '') return; 
      a = result.textContent;
      currentOperator = clickedOp;
      nextValueShouldResetDisplay = true;
    } 
        else if (a !== '' && result.textContent !== '') {
      b = result.textContent;
      const calculation = operate(parseFloat(a), parseFloat(b), currentOperator);
      
      result.innerText = calculation;
      a = calculation;
      b = '';
      currentOperator = clickedOp;
      nextValueShouldResetDisplay = true;

        }

    }
  ) 
}
  )
;

document.addEventListener('keydown', (event) => {
  
  if (operators.includes(event.key)) {
    event.preventDefault(); 
    const matchingButton = Array.from(opButton).find(
      (button) => button.textContent.trim() === event.key
    );
    if (matchingButton) {
      matchingButton.click();
    }
  }
});


  equals.addEventListener('click', () => {
  
    if (currentOperator === '' || a === '' || result.textContent === ''||nextValueShouldResetDisplay) return;

      b = result.textContent;
     
      

      console.log(a, b, currentOperator);

      const calculation = operate(parseFloat(a), parseFloat(b), currentOperator);
      result.innerText = calculation; 
      
      a = calculation ;
      currentOperator = '';
      nextValueShouldResetDisplay =true;
      console.log(a);
      
      
      console.log(currentOperator);



     


    }
  )
;

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === '=') {
    event.preventDefault(); 
    equals.click();
  }});

decimal.addEventListener('click', () => {
  if (nextValueShouldResetDisplay) {
    result.innerText = '';
    nextValueShouldResetDisplay = false;
  }

  if (!result.textContent.includes('.')) {
    result.innerText += '.';
  }});
  
  document.addEventListener('keydown', (event) => {
    if (event.key === '.') {
      event.preventDefault(); 
      decimal.click();
    }});








function operate(a, b, currentOperator) {
  if (currentOperator === '+') return Math.round((a + b) * 100000) / 100000;
  if (currentOperator === '-') return Math.round((a - b) * 100000) / 100000;
  if (currentOperator === '*') return Math.round((a * b) * 100000) / 100000;
  if (currentOperator === '/') {if (b === 0) return 'No Bueno';
    return Math.round((a / b) * 100000) / 100000;
  }
};




















