//1
function greet(name) {
    return `Привет, ${name}!`;
}

//2
function sum(a, b) {
    return a + b;
}

//3
function showMessage() {
    alert("Функция сработала!");
}

document.addEventListener('DOMContentLoaded', function() {
    
    //4
    const btn1 = document.getElementById('btn1');
    btn1.addEventListener('click', function() {
        alert("Кнопка нажата!");
    });

    //5
    const hoverDiv = document.getElementById('hover-div');
    hoverDiv.addEventListener('mouseover', function() {
        this.style.color = 'red';
    });
    hoverDiv.addEventListener('mouseout', function() {
        this.style.color = 'black';
    });

    //6
    let counter = 0;
    const counterBtn = document.getElementById('counter-btn');
    const counterResult = document.getElementById('counter-result');
    counterBtn.addEventListener('click', function() {
        counter++;
        counterResult.textContent = `Кликов: ${counter}`;
    });

    //7
    const textInput = document.getElementById('text-input');
    const textOutput = document.getElementById('text-output');
    textInput.addEventListener('input', function() {
        textOutput.textContent = this.value || 'Ваш текст появится здесь';
    });

    //8
    function showAlert(msg) {
        alert(msg);
    }
    const alertBtn = document.getElementById('alert-btn');
    alertBtn.addEventListener('click', function() {
        showAlert('Привет! Это сообщение из функции showAlert()');
    });

    //9
    const classToggle = document.getElementById('class-toggle');
    classToggle.addEventListener('click', function() {
        if (this.classList.contains('blue')) {
            this.classList.remove('blue');
            this.classList.add('red');
        } else {
            this.classList.remove('red');
            this.classList.add('blue');
        }
    });

    //10
    const sumBtn = document.getElementById('sum-btn');
    const sumResult = document.getElementById('sum-result');
    sumBtn.addEventListener('click', function() {
        const num1 = parseFloat(document.getElementById('num1').value) || 0;
        const num2 = parseFloat(document.getElementById('num2').value) || 0;
        const result = num1 + num2;
        sumResult.textContent = `Результат: ${result}`;
    });

    //11
    function createBox(color) {
        const box = document.createElement('div');
        box.className = 'colored-box';
        box.style.backgroundColor = color;
        document.getElementById('box-container').appendChild(box);
    }
    document.getElementById('red-box-btn').addEventListener('click', function() {
        createBox('#e74c3c');
    });
    document.getElementById('green-box-btn').addEventListener('click', function() {
        createBox('#2ecc71');
    });
    document.getElementById('blue-box-btn').addEventListener('click', function() {
        createBox('#3498db');
    });

    //12
    const list = document.getElementById('list');
    list.addEventListener('click', function(event) {
        if (event.target.tagName === 'LI') {
            alert(event.target.textContent);
        }
    });

    //13
    let timerInterval;
    let timerValue = 0;
    const timerResult = document.getElementById('timer-result');
    const startBtn = document.getElementById('start-btn');
    const stopBtn = document.getElementById('stop-btn');
    
    startBtn.addEventListener('click', function() {
        if (!timerInterval) {
            timerInterval = setInterval(function() {
                timerValue++;
                timerResult.textContent = timerValue;
            }, 1000);
        }
    });
    
    stopBtn.addEventListener('click', function() {
        clearInterval(timerInterval);
        timerInterval = null;
    });

    //14
    const validateBtn = document.getElementById('validate-btn');
    const emailInput = document.getElementById('email-input');
    validateBtn.addEventListener('click', function() {
        const email = emailInput.value;
        if (email.includes('@')) {
            alert('Email принят');
        } else {
            alert('Ошибка: Email должен содержать символ @');
        }
    });

    //15
    let randomNumber = Math.floor(Math.random() * 10) + 1;
    let attempts = 0;
    const guessInput = document.getElementById('guess-input');
    const guessBtn = document.getElementById('guess-btn');
    const restartBtn = document.getElementById('restart-btn');
    const guessResult = document.getElementById('guess-result');
    const attemptsResult = document.getElementById('attempts-result');
    
    guessBtn.addEventListener('click', function() {
        const userGuess = parseInt(guessInput.value);
        
        if (!userGuess || userGuess < 1 || userGuess > 10) {
            guessResult.textContent = 'Введите число от 1 до 10!';
            return;
        }
        
        attempts++;
        attemptsResult.textContent = `Попыток: ${attempts}`;
        
        if (userGuess === randomNumber) {
            guessResult.textContent = `🎉 Угадал! Число было ${randomNumber}. Попыток: ${attempts}`;
            guessBtn.disabled = true;
            guessInput.disabled = true;
        } else if (userGuess < randomNumber) {
            guessResult.textContent = '⬆️ Больше!';
        } else {
            guessResult.textContent = '⬇️ Меньше!';
        }
        
        guessInput.value = '';
    });
    
    restartBtn.addEventListener('click', function() {
        randomNumber = Math.floor(Math.random() * 10) + 1;
        attempts = 0;
        guessBtn.disabled = false;
        guessInput.disabled = false;
        guessResult.textContent = 'Попробуйте угадать число от 1 до 10';
        attemptsResult.textContent = 'Попыток: 0';
        guessInput.value = '';
    });

    document.getElementById('btn-task1').addEventListener('click', function() {
        const result = greet('Said');
        console.log(result);
        document.getElementById('result1').textContent = result;
    });

    document.getElementById('btn-task2').addEventListener('click', function() {
        const result = sum(5, 10);
        console.log('5 + 10 =', result);
        document.getElementById('result2').textContent = `5 + 10 = ${result}`;
    });

    document.getElementById('btn-task3').addEventListener('click', showMessage);
});