
const display = document.getElementById('display');

let currentInput = '0'; // изначальная цифра
let previousInput = null; // то что было до нажатия оператора
let operator = null;
let shouldResetScreen = false; // флаг сброса экраана

// funct's
function updateDisplay() {
    let displayText = currentInput.toString();
    //обрезка текста если он слишком длинный
    if (displayText.length > 10) {
        displayText = displayText.substring(0, 10);
    }
    // . = , для вывода
    display.textContent = displayText.replace('.', ',');
}

function appendNumber(number)
{
    if (currentInput === '0' || shouldResetScreen)
    {
        currentInput = number;
        shouldResetScreen = false;
    }
    else
    {
        currentInput += number;
    }
}

function appendDecimal(){
    if (shouldResetScreen){
        currentInput = '0';
        shouldResetScreen = false;
    }
    if (!currentInput.includes('.')){
        currentInput += '.';
    }
}

function setOperator(op) {
    if (operator !== null) calculate();
    previousInput = currentInput;
    operator = op;
    shouldResetScreen = true;
}

// функция вычисления
function calculate(){
    if (operator === null || shouldResetScreen) return;

    const expression = `${previousInput} ${operator} ${currentInput}`;

    try{
        let result = eval(expression);

        // проверка деления на 0
        if(!isFinite(result) || isNaN(result)) {
            alert("ошибка");
            clearAll();
            return;
        }

        // округление некорректных знч.
        result = Math.round(result * 100000000) / 100000000;

        currentInput = result.toString();
        operator = null;
    }
    catch (error) {
        alert("Ошибка вычисления");
        clearAll();
    }
}

function clearAll() {
    currentInput = '0';
    previousInput = null;
    operator = null;
    shouldResetScreen = false;
}

function toggleSign(){
    currentInput = eval(`${currentInput} * -1`).toString();
}

function percentage() {
    currentInput = eval(`${currentInput} / 100`).toString();
}

// Обработчик событий
document.querySelector('.buttons-grid').addEventListener('click', (event) => {
    const target = event.target;
    if (!target.matches('button')) return;

    const action = target.dataset.action;
    const number = target.dataset.number;

    if (number !== undefined) {
        appendNumber(number);
        updateDisplay();
        return;
    }
    if (action === 'operator') {
        setOperator(target.dataset.value);
        return;
    }
    if (action === 'calculate') {
        calculate();
        updateDisplay();
        shouldResetScreen = true;
        return;
    }
    if (action === 'clear') {
        clearAll();
        updateDisplay();
        return;
    }
    if (action === 'decimal') {
        appendDecimal();
        updateDisplay();
        return;
    }
    if (action === 'sign') {
        toggleSign();
        updateDisplay();
        return;
    }
    if (action === 'percent') {
        percentage();
        updateDisplay();
        return;
    }
});
