// window.alert(`This is web alert.`);

document.getElementById('myH1').textContent = `This is my JS header.`;
document.getElementById('myP').textContent = `This is my JS paragraph.`;

function myGPA() {
    let x = 3;
    let y = 5;
    let z = 7;
    let gpa = (x * y * z) / 3 / 10;

    console.log(`Data type of your GPA(${gpa}) is a:`, typeof gpa);
}

function myPrompt() {
    // commented
    let prompt_ = window.prompt("What's on your mind ? ");
    document.getElementById('mySpan').textContent = prompt_;

    console.log(prompt_);
}

function myUserName() {
    document.getElementById('submitUserName').onclick = function () {
        let userName = document.getElementById('inputUserName').value;
        document.getElementById('myH2').textContent = `Hello ${userName}`;

        console.log(userName);
    };
}

function myAge() {
    // commented
    let age = window.prompt('How old are you?');
    console.log(age, typeof age);
    age = Number(age);
    age += 1;

    console.log(age, typeof age);
}

function checkType() {
    let x = '__PROTOTYPE__*';
    x = Number(x);
    console.log(x, typeof x);
    x = String(x);
    console.log(x, typeof x);
    x = Boolean(x);
    console.log(x, typeof x);
}

function constantsCheck() {
    const pi = Math.PI;
    let radius;
    let circumFerence;

    document.getElementById('inputRadius').onclick = function () {
        // radius = window.prompt("Enter the radius of a circle");
        radius = document.getElementById('inputRadius').value;
        radius = Number(radius);
        circumFerence = 2 * pi * radius;
        document.getElementById('headerRadius').textContent =
            `The Radius is: ${circumFerence}`;
        console.log(circumFerence);
    };
}

function myCounter() {
    const decreaseBtn = document.getElementById('decreaseBtn');
    const resetBtn = document.getElementById('resetBtn');
    const increaseBtn = document.getElementById('increaseBtn');
    const labelCounter = document.getElementById('labelCounter');
    let count = 0;

    decreaseBtn.onclick = function () {
        count--;
        labelCounter.textContent = count;
    };

    resetBtn.onclick = function () {
        count = 0;
        labelCounter.textContent = count;
    };

    increaseBtn.onclick = function () {
        count++;
        labelCounter.textContent = count;
    };
}

function getRandomNum() {
    let min = 0;
    let max = 1000;
    let randomNum;

    const labels = document.getElementsByClassName('labelGetRandomNum');
    const btnGetRandomNum = document.getElementById('btnGetRandomNum');

    btnGetRandomNum.onclick = function () {
        for (let i = 0; i < labels.length; i++) {
            randomNum = Math.floor(Math.random() * max) + min;
            labels[i].textContent = randomNum;
        }
    };

    console.log(randomNum);
}

function getChecked() {
    const myCheckBox = document.getElementById('myCheckBox');

    const masterCardBtn = document.getElementById('masterCardBtn');
    const payPalBtn = document.getElementById('payPalBtn');
    const visaBtn = document.getElementById('visaBtn');
    const mySubmit = document.getElementById('mySubmit');

    const subResult = document.getElementById('subResult');
    const paymentResult = document.getElementById('paymentResult');

    mySubmit.onclick = function () {
        if (myCheckBox.checked) {
            subResult.textContent = 'You are subscribed!';
        } else {
            subResult.textContent = 'You are not subscribed.';
        }

        if (masterCardBtn.checked) {
            paymentResult.textContent = 'You are paying with MasterCard!';
        } else if (payPalBtn.checked) {
            paymentResult.textContent = 'You are paying with PayPal!';
        } else if (visaBtn.checked) {
            paymentResult.textContent = 'You are paying with Visa!';
        }
    };
}

function mapArr() {
    const usersArr = [
        { id: 0, name: 'Bob', age: 28, status: true },
        { id: 1, name: 'Joe', age: 19, status: false },
        { id: 2, name: 'Bill', age: 37, status: true },
        { id: 3, name: 'Ellie', age: 46, status: false },
    ];
    function addNewUser(newUser) {
        usersArr.push(newUser);
        console.log(usersArr);
    }
    addNewUser({ id: 4, name: 'Moroe', age: 55, status: true });
    function getUsers(user) {
        return [user.id, user.name, user.age, user.status];
    }
    console.log(usersArr.map(getUsers));
}

function stringParams() {
    let userName = ' Venedictus ';
    let leftSpace = ' leftSpace';
    let lrightSpace = 'rightSpace ';
    let someLargeWord = 'LOHANTAELEMALOCCA';
    let repeatMe = '*_repeat_me_*';
    let telPhone = '-123-456-7890-';
    let email = 'labubu@gmail.com';

    console.log(leftSpace.trimStart());
    console.log(lrightSpace.trimEnd());
    console.log(userName.trim().toUpperCase());
    console.log(someLargeWord.toLowerCase());
    console.log(repeatMe.repeat(5));
    console.log(repeatMe.startsWith('*'));
    console.log(repeatMe.endsWith('_'));
    console.log(repeatMe.includes('_', '*'));
    console.log(telPhone.replace('-', '+'));
    console.log(telPhone.replaceAll('-', '+'));
    console.log(telPhone.padStart(20, '0'));
    console.log(telPhone.padEnd(20, '0'));

    console.log(userName.charAt(4));
    console.log(userName.indexOf('i'));
    console.log(userName.lastIndexOf('c'));
    console.log(userName.length);

    console.log(email.slice(0, 7));
    console.log(email.slice(0, email.indexOf('@')));
    console.log(email.slice(email.indexOf('@')));
    console.log(email.slice(email.indexOf('@') + 1));
}

function chainingMethods() {
    // let username = window.prompt("Enter your username: ");
    let username = ' kenny_loom ';
    username =
        username.trim().charAt(0).toUpperCase() +
        username.trim().slice(1).toLocaleLowerCase();

    console.log(username);
}

function logOps() {
    let temp = 0;
    let age = 21;
    let isBoss = true;
    let name = 'Vencho';

    if (age < 21) {
        console.log(`You are not old enough, ${name}.`);
    } else {
        console.log(`Come in, ${name}.`);
    }

    if (isBoss) {
        console.log('Come in, Boss.');
    } else if (!isBoss && age >= 21) {
        console.log('Come in, Bro.');
    }

    if (temp < -30 || temp > 30) {
        console.log('Weather is BAD.');
    } else {
        console.log('Weather is GOOD.');
    }
}

function strictEqu() {
    let age = 21;
    let isBoss = true;
    let name = 'Vencho';
    let pi = 3.14159;

    let userNameChekc =
        name === 'Vencho' ? `Hello, ${name}.` : 'Please, confirm identity.';
    let ageCheck =
        age == 21
            ? `You are old enough, ${name}.`
            : `You are not old enough, ${name}.`;
    let statusCheck =
        isBoss !== true
            ? 'Welcome to the slave cave, brother.'
            : 'Good day, Master...';
    let piCheck = pi == 3.14159 ? 'Yes' : 'No';

    console.log(userNameChekc, ageCheck, statusCheck, piCheck);
}

function whileLoop() {
    // commented
    let loggedIn = false; // switch to see functionality
    let userName;
    let password;

    while (loggedIn) {
        userName = window.prompt('Enter your name, please.');
        password = window.prompt('Enter your password, please.');

        if (userName === 'Vencho' && password === '12345') {
            loggedIn = true; //! <-
            console.log('You are logged in.');
        } else {
            console.log('Invalid credentials.');
        }
    }
    /*
        do {
            password = window.prompt("Enter your password, please.");
        } while (!loggedIn)
    */
    console.log(`Here you go again, ${userName}`);
}

function forLoop() {
    for (let i = 0; i < 11; i++) {
        if (i === 0) {
            // remove 0 from stack
            continue;
        } else if (i === 11) {
            break;
        } else {
            console.log(i);
        }
    }

    for (let j = 10; j > 0; j--) {
        console.log(j);
    }
}

function guessNumGame() {
    // commented
    let guess;
    let attempts = 0;

    const _r = Math.random();

    const min = 1;
    const max = 100;
    const answer = Math.floor(_r * (max - min + 1) + min);

    do {
        guess = window.prompt(`Guess the number between ${min} - ${max}.`);
        guess = Number(guess);

        if (isNaN(guess)) {
            window.alert(`Please enter a valid number.`);
        } else if (guess < min || guess > max) {
            window.alert(`Please enter a valid number.`);
        } else {
            attempts++;
            if (guess < answer) {
                window.alert(`TOO LOW!`);
            } else if (guess > answer) {
                window.alert(`TOO HIGH!`);
            } else if (guess === answer) {
                window.alert(`CORRECT!`);
            }
        }
    } while (answer !== guess);

    window.alert(
        `The answer is: ${answer}! It took you #${attempts} attempts to guess.`,
    );
    console.log(
        `The answer is: ${answer}! It took you #${attempts} attempts to guess.`,
    );
}

function tempConvert(event) {
    // event.preventDefault();
    const tempInput = document.getElementById('tempInput');
    const cel_fah_radio = document.getElementById('cel_fah_radio');
    const fah_cel_radio = document.getElementById('fah_cel_radio');
    const tempResult = document.getElementById('tempResult');
    let temp;

    if (cel_fah_radio.checked) {
        temp = Number(tempInput.value);
        temp = (temp * 9) / 5 + 32;
        tempResult.textContent = `You selected Celsius -> Fahrenheit = ${temp.toFixed(1)}°F`;
        console.log(`Celsius -> Fahrenheit = ${temp.toFixed(1)}°F`);
    } else if (fah_cel_radio.checked) {
        temp = Number(tempInput.value);
        temp = (5 / 9) * (temp - 32);
        tempResult.textContent = `You selected Fahrenheit -> Celsius = ${temp.toFixed(1)}°C`;
        console.log(`Fahrenheit -> Celsius = ${temp.toFixed(1)}°C`);
    } else {
        tempResult.textContent = 'Select a unit.';
    }
}

function funcParams(username, age, a, b, c, d, e) {
    function quack(a, b, c, d, e) {
        return ((a + b) * (c - d)) / e;
    }
    function kek(z, x, y) {
        return z * (x / y);
    }
    console.log(
        `Hello, ${username}, you are ${age} years old. Can you resolve this -> ((${a} + ${b}) * (${c} - ${d})) / ${e} = ${quack(3, 7, 8, 2, 10)}`,
    );
    console.log(`${kek(3, 5, 7)}`);

    function isEven(num) {
        if (num % 2 === 0) {
            console.log(`${num} is even -> ${true}`);
        } else {
            console.log(`${num} is not even -> ${false}`);
        }
        return num;
    }
    console.log(`${isEven(3)}`);

    function isEvenTernary(num) {
        return num % 2 === 0
            ? `${num} is even -> ${true}`
            : `${num} is not even -> ${false}`;
    }
    console.log(`${isEvenTernary(8)}`);

    function isValidEmail(email) {
        let emailStatus = false;
        if (email.includes('@')) {
            emailStatus = true;
            console.log(`Your ${email} e-mail is valid -> ${emailStatus}`);
        } else {
            console.log(`Your ${email} e-mail is valid -> ${emailStatus}`);
        }
        return email;
    }
    console.log(`${isValidEmail('ololo@Jkawai.com')}`);
}

function arrStruct() {
    let persons = ['Fighter', 'Megaman', 'Batman', 'Atlant', 'Gector'];
    persons.sort();
    persons[4] = 'Achilles';
    persons.push('Agamemnon');
    persons.sort().reverse();

    console.log(persons.indexOf('Agamemnon'));

    for (let i = 0; i < persons.length; i++) {
        console.log(persons[i]);
    }
    // shortcut
    for (let person of persons) {
        console.log(person);
    }
    // vice-versa
    for (let j = persons.length - 1; j >= 0; j--) {
        console.log(persons[j]);
    }

    const armory = [
        { id: 0, name: 'Assault rifle M-16', Cartridge: 5.56 * 45 },
        { id: 1, name: 'Dynamite', Cartridge: null },
        {
            id: 2,
            name: 'Full-body armor with kinetic augmentation',
            Cartridge: null,
        },
        { id: 3, name: 'Beretta M-9', Cartridge: '9x19mm Parabellum' },
    ];
    armory.pop();
    armory.unshift({
        id: 3,
        name: 'Beretta M-9',
        Cartridge: '9x19mm Parabellum',
    });
    armory.shift();

    console.log(persons);
    console.log(armory);
}

function spreadArr() {
    let notEvenNumbers = [7, 3, 9, 1, 5];
    let evenNumbers = [8, 4, 6, 2];
    let numbers = [...notEvenNumbers, ...evenNumbers];
    let sortedNumbers = numbers.sort();
    let min = Math.min(...sortedNumbers);
    let max = Math.max(...sortedNumbers);
    let quote = 'Venedictus is the Best!';
    let letters = [...quote];
    let gatherBack = letters.join('_');
    let persons = ['Fighter', 'Megaman', 'Batman', 'Atlant', 'Gector'];
    let pets = ['SuperDoggo', 'Dogmeat', 'MissKitty', 'PussInBoots', 'Lol!'];

    let newTeam = [...persons, ...pets, 'Venedictus', 'Chester'];
    console.log(newTeam);

    console.log(sortedNumbers);
    console.log(min);
    console.log(max);
    console.log(quote);
    console.log(letters);
    console.log(gatherBack);
}

function restArr() {
    function openList(...lifeBeing) {
        console.log(lifeBeing);
    }
    let human = 'Human';
    let animal = 'Animal';
    let persons = ['Fighter', 'Megaman', 'Batman', 'Atlant', 'Gector'];
    let pets = ['SuperDoggo', 'Dogmeat', 'MissKitty', 'PussInBoots', 'Lol!'];

    openList(human, animal, persons, pets, ...persons, ...pets);

    function getAll(...all) {
        return all;
    }

    const all = getAll(human, animal, persons, pets, ...persons, ...pets);
    console.log(all);

    function sumNum(...nums) {
        let sum = 0;
        for (let num of nums) {
            sum += num;
        }
        return sum;
    }

    const total = sumNum(165, 32, 505);
    console.log(`My total is $${total}`);

    function getAverageSumNum(...nums) {
        let sum = 0;
        for (let num of nums) {
            sum += num;
        }
        return sum / nums.length;
    }

    const average = getAverageSumNum(75, 43, 62, 98);
    console.log(`My average is ±${average}`);
}

function callbackFunc() {
    hello(goodbye);

    function hello(callback) {
        console.log('Hello!');
        callback();
    }
    function wait() {
        console.log('Wait!');
    }
    function leave() {
        console.log('Leave!');
    }
    function goodbye() {
        console.log('Goodbye!');
    }

    wait();
    leave();
    goodbye();

    sum(displayResult, 6, 9);

    function sum(callback, x, y) {
        let result = x + y;
        callback(result);
    }
    function displayResult(result) {
        document.getElementById('callbackHeader').textContent = result;
        console.log(result);
    }
}

function forEachFunc() {
    let numbers = [1, 2, 3, 4, 5];
    let persons = ['fighter', 'megaman', 'batman', 'atlant', 'gector'];

    numbers.forEach(cube);
    // numbers.forEach(square);
    // numbers.forEach(triple);
    // numbers.forEach(double);
    numbers.forEach(display);

    persons.forEach(capitalize);
    // persons.forEach(upperCase);
    persons.forEach(display);

    function double(element, index, array) {
        array[index] = element * 2;
    }

    function triple(element, index, array) {
        array[index] = element * 3;
    }

    function square(element, index, array) {
        array[index] = Math.pow(element, 2);
    }

    function cube(element, index, array) {
        array[index] = Math.pow(element, 3);
    }

    function upperCase(element, index, array) {
        array[index] = element.toUpperCase();
    }

    function capitalize(element, index, array) {
        array[index] = element.charAt(0).toUpperCase() + element.slice(1);
    }

    function display(element) {
        console.log(element);
    }
}

function mapFunc() {
    const numbers = [1, 2, 3, 4, 5];

    const student = ['SpOngeBob', 'paTricK', 'squidWard', 'gaRRy'];

    const dates = ['2016-07-08', '2019-10-01', '2023-10-08', '2026-11-19'];
    const foramttedDates = dates.map(formatDates);
    console.log(foramttedDates);

    const squares = numbers.map(square);
    console.log(squares);
    const cubes = numbers.map(cube);
    console.log(cubes);

    const upperCases = student.map(upperCase);
    console.log(upperCases);
    const lowerCases = student.map(lowerCase);
    console.log(lowerCases);

    function square(element) {
        return Math.pow(element, 2);
    }
    function cube(element) {
        return Math.pow(element, 3);
    }

    function upperCase(element) {
        return element.toUpperCase();
    }
    function lowerCase(element) {
        return element.toLowerCase();
    }

    function formatDates(element) {
        const parts = element.split('-');
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
}

function filterFunc() {
    let numbers = [1, 2, 3, 4, 5];
    const ages = [18, 17, 16, 25, 43, 10, 68, 72];
    const students = ['SpOngeBob', 'paTricK', 'squidWard', 'gaRRy'];

    function isEven(element) {
        return element % 2 == 0;
    }

    function isOdd(element) {
        return element % 2 == 1;
    }

    function ageCheck(element) {
        return element >= 18
            ? console.log(`${element} - you are too YOUNG.`)
            : console.log(`${element} - you are old ENOUGH.`);
    }

    function shortName(element) {
        return element.length <= 7
            ? console.log(`${element} - SHORT name.`)
            : console.log(`${element} - LONG name.`);
    }

    const evenNums = numbers.filter(isEven);
    console.log(evenNums);

    const oddNums = numbers.filter(isOdd);
    console.log(oddNums);

    const agechecker = ages.filter(ageCheck);
    console.log(agechecker);

    const namesLength = students.filter(shortName);
    console.log(namesLength);
}

function reduceFunc() {
    const prices = [1, 3, 5, 7, 9, 11, 13];
    const totalSum = prices.reduce(sumNum);
    const totalMulti = prices.reduce(multiNum);

    const grades = [75, 24, 64, 10, 28, 69];
    const maxGrade = grades.reduce(getMaxGrade);
    const minGrade = grades.reduce(getMinGrade);

    console.log(`$${totalSum.toFixed(2)}`);
    console.log(`$${totalMulti.toFixed(2)}`);
    console.log(`Maximal grade is: ${maxGrade}`);
    console.log(`Minimal grade is: ${minGrade}`);

    function sumNum(accumulator, element) {
        return accumulator + element;
    }

    function multiNum(prevValue, nextValue) {
        return prevValue * nextValue;
    }

    function getMaxGrade(previous_accum, next_val) {
        return Math.max(previous_accum, next_val);
    }

    function getMinGrade(previous_accum, next_val) {
        return Math.min(previous_accum, next_val);
    }
}

function declarExpressFunc() {
    const hello = function () {
        console.log('Functional expression in 1.5 sec');
    };

    const numbers = [1, 2, 3, 4, 5, 6];
    const squares = numbers.map(square);
    const cube = numbers.map(function (element) {
        return Math.pow(element, 3);
    });
    const quadros = numbers.map(element => {
        return Math.pow(element, 4);
    });
    const numsBucket = [...squares, ...cube, ...quadros];
    const evenNums = numsBucket
        .filter(function (element) {
            return element % 2 === 0;
        })
        .sort((a, b) => a - b);
    const oddNums = numsBucket
        .filter(element => {
            return element % 2 !== 0;
        })
        .sort((a, b) => a - b);
    const accumulatedEvens = evenNums.reduce((accum, next) => {
        return accum + next;
    });
    const accumulatedOdds = oddNums.reduce((accum, next) => {
        return accum + next;
    });
    console.log(`Square numbers: ${squares}`);
    console.log(`Cube numbers: ${cube}`);
    console.log(`Quadros numbers: ${quadros}`);
    console.log(
        `Sorted Spread even numbers: ${evenNums} = ${accumulatedEvens}`,
    );
    console.log(`Sorted Spread odd numbers: ${oddNums} = ${accumulatedOdds}`);

    // hello();
    setTimeout(hello, 1500);

    setTimeout(function () {
        console.log('Another one in 2.3 sec!');
    }, 2300);

    function square(element) {
        return Math.pow(element, 2);
    }
}

function objectFunc() {
    const employee = {
        id: 1,
        gpa: 4.5,
        age: 42,
        first_name: 'SpongeBob',
        last_name: 'Squarepants',
        date_of_birth: '1984/11/02',
        isEmployed: true,
        isWorking: function () {
            return this.isEmployed
                ? 'Hi! I am working right now!'
                : 'I am off today...';
        },
        favouriteFood: 'Krabsburger',
        eat: function () {
            return `I am eating my favourite ${this.favouriteFood}!`;
        },
    };

    console.log(`Status of employement: [${employee.isEmployed}] - ${employee.isWorking()} / ${employee.eat()}
        Employee: ${employee.first_name} ${employee.last_name} 
        is ${employee.age} years old, 
        his GPA is ${employee.gpa} and 
        he is the number #${employee.id} in our Krasty Krabs!
        `);
}

function contructorFunc() {
    function Transformer(specie, side, planet, age, battery, energy, weapon) {
        (this.specie = specie),
            (this.side = side),
            (this.planet = planet),
            (this.age = age),
            (this.battery = battery),
            (this.energy = energy),
            (this.weapon = weapon),
            (this.assume = function () {
                return 'I am assuming control.';
            });
    }

    const autobot = new Transformer(
        'Sentinel',
        'Autobots',
        'Cybertron',
        14523,
        'Exponential repulsators',
        'Energon',
        'Plasma-busters',
    );
    console.log(autobot);
    console.log(autobot.assume());
}

function classFunc() {
    class Transformer {
        constructor(
            specie,
            side,
            planet,
            age,
            battery,
            energy,
            weapon,
            status,
        ) {
            (this.specie = specie),
                (this.side = side),
                (this.planet = planet),
                (this.age = age),
                (this.battery = battery),
                (this.energy = energy),
                (this.weapon = weapon),
                (this.status = status),
                (this.assume = function () {
                    return 'I am assuming control.';
                });
        }

        get rank() {
            return (this.age / 2) * Math.PI;
        }

        command() {
            return 'Form up, Autobots!.';
        }

        displayTransformer() {
            // custom class method
            console.log(`Parameters: 
            Specie: ${this.specie},
            Side: ${this.side},
            Homeworld: ${this.planet},
            Age: [${this.age}],
            Battery type: ${this.battery},
            Energy base: ${this.energy},
            Primary weapon: ${this.weapon},
            Status: [${this.status ? 'Active' : 'Watch mode'}],
            Command phrase: "${this.assume()} ${this.command()}",
            Rank: ${this.rank.toFixed(0)}`);
        }
    }

    const autobot = new Transformer(
        'Sentinel',
        'Autobots',
        'Cybertron',
        14523,
        'Exponential repulsators',
        'Energon',
        'Plasma-busters',
        true,
    );
    console.log(autobot);
    console.log(autobot.assume());
    autobot.displayTransformer();
}

function staticMethodFunc() {
    class MathUtils {
        static PI = Math.PI;

        static getDiameter(radius) {
            return radius * 2;
        }

        static getCircumference(radius) {
            return 2 * this.PI * radius;
        }
    }

    class User {
        static userCount = 0; // static methos mean it belongs to orignal/Parent class only, no child/exaplary can"t use it.

        constructor(username) {
            (this.username = username), User.userCount++;
        }

        static getUserCount() {
            // static methos mean it belongs to orignal/Parent class only, no child/exaplary can"t use it.
            return console.log(`Current amount of user: ${User.userCount}`);
        }

        sayHello() {
            return console.log(`Hello, my username: ${this.username}!`);
        }
    }

    console.log(MathUtils.getDiameter(4));
    console.log(MathUtils.getCircumference(6));

    const user_1 = new User('SpongeBob');
    user_1.sayHello();
    const user_2 = new User('Patrick');
    user_2.sayHello();
    const user_3 = new User('Sandy');
    user_3.sayHello();
    User.getUserCount();
}

function inheritanceFunc() {
    class Animal {
        constructor(name, age) {
            this.name = name;
            this.age = age;
        }
        alive = true;

        move(speed) {
            return console.log(
                `This ${this.name} moves at a speed of ${speed}m/p/h`,
            );
        }

        eat() {
            return console.log(`This ${this.name} is eating.`);
        }

        sleep() {
            return console.log(`This ${this.name} is sleeping.`);
        }
    }

    class Rabbit extends Animal {
        constructor(name, age, runSpeed) {
            super(name, age);
            this.runSpeed = runSpeed;
        }

        static name = 'Rabbit'; // static methos mean it belongs to orignal/Parent class only, no child/exaplary can"t use it.

        run() {
            console.log(`This ${this.name} is running.`);
            super.move(56);
        }
    }

    class Fish extends Animal {
        constructor(name, age, swimDeep) {
            super(name, age);
            this.swimDeep = swimDeep;
        }
        name = 'Fish';

        swim() {
            console.log(`This ${this.name} is swimming.`);
            super.move(89);
        }
    }

    class Hawk extends Animal {
        constructor(name, age, flyHeight) {
            super(name, age);
            this.flyHeight = flyHeight;
        }

        fly() {
            console.log(`This ${this.name} is flying.`);
            super.move(112);
        }
    }

    const rabbit = new Rabbit('Rabbit'); // explicit name assignment because of static method
    rabbit.eat();
    rabbit.sleep();
    rabbit.run();

    const fish = new Fish('_', 2, 50);
    fish.eat();
    fish.sleep();
    fish.swim();
    console.log(
        `Name: ${fish.name}, Age: ${fish.age}, Swim Deep: ${fish.swimDeep}`,
    );

    const hawk = new Hawk('Robert', 1.5, 400);
    hawk.eat();
    hawk.sleep();
    hawk.fly();
    console.log(
        `Name: ${hawk.name}, Age: ${hawk.age}, Fly Height: ${hawk.flyHeight}`,
    );
}

function setGetFunc() {
    class Rectangle {
        constructor(width, height) {
            this.width = width;
            this.height = height;
        }

        set width(newWidth) {
            if (newWidth > 0) {
                this._width = newWidth;
            } else {
                console.error('Width must be positive number.');
            }
        }
        get width() {
            return `${this._width.toFixed(1)}cm`;
        }

        set height(newHeight) {
            if (newHeight > 0) {
                this._height = newHeight;
            } else {
                console.error('Height must be positive number.');
            }
        }
        get height() {
            return `${this._height.toFixed(1)}cm`;
        }

        get area() {
            return `${(this._width * this._height).toFixed(1)}cmˆ2`;
        }
    }

    class Person {
        constructor(first_name, last_name, age) {
            this.first_name = first_name;
            this.last_name = last_name;
            this.age = age;
        }

        set first_name(new_first_name) {
            if (
                typeof new_first_name === 'string' &&
                new_first_name.length > 0
            ) {
                this._first_name = new_first_name;
            } else {
                console.error('New First name must be non-empty string');
            }
        }

        get first_name() {
            return this._first_name;
        }

        set last_name(new_last_name) {
            if (typeof new_last_name === 'string' && new_last_name.length > 0) {
                this._last_name = new_last_name;
            } else {
                console.error('New Last name must be non-empty string');
            }
        }

        get last_name() {
            return this._last_name;
        }

        set age(new_age) {
            if (typeof new_age === 'number' && new_age >= 0) {
                this._age = new_age;
            } else {
                console.error('Age must be non-negative number');
            }
        }

        get age() {
            return this._age;
        }

        get full_name() {
            return this._first_name + ' ' + this._last_name;
        }
    }

    const rectangle = new Rectangle(32, 52);
    console.log(
        `Width = ${rectangle.width} * Height = ${rectangle.height} = Area result is ${rectangle.area}`,
    );

    const person = new Person('Patrick', 'Star', 36);
    console.log(person.full_name, person.age);
}

function destructuringFunc() {
    let a = 1;
    let b = 2;

    [a, b] = [b, a];
    console.log(a, b);

    const persons = ['fighter', 'megaman', 'batman', 'atlant', 'gector'];

    [persons[0], persons[4]] = [persons[4], persons[0]];
    console.log(persons);

    const [firstPerson, secondPerson, thirdPerson, ...restPersons] = persons;
    console.log(
        firstPerson,
        secondPerson,
        thirdPerson,
        `Rest of persons: ${restPersons}`,
    );

    const labubu = {
        first_name: 'Mihaela',
        last_name: 'Pounova',
        age: 24,
        profession: 'Visual Artist',
        hobby: 'CUDDLE ME!!!!!!!!!',
    };

    const marmot = {
        first_name: 'Venedykt',
        last_name: 'Mitishov',
        age: 29,
        profession: 'Software engineer',
        hobby: 'ragebaiting my Labubu',
    };

    const { first_name, last_name, age, profession, hobby } = labubu;
    console.log(
        first_name,
        last_name,
        age,
        profession,
        hobby,
        (bestWomenInTheWorld = true),
    );

    function displayMarmot({ first_name, last_name, age, profession, hobby }) {
        console.log(`Name: ${first_name} ${last_name}`);
        console.log(`Age: ${age}`);
        console.log(`Stuff: ${profession}, ${hobby}`);
    }
    displayMarmot(marmot);
}

function nestedObjFunc() {
    const personObj = {
        fullName: 'SpongeBob Squarepants',
        age: 29,
        isStudent: false,
        isEmployed: true,
        hobbies: ['karate', 'jellyfishing', 'cooking'],
        address: {
            street: '124 Conch str.',
            city: 'Bikini Bottom',
            country: 'Int. Water',
        },
    };
    for (i in personObj.hobbies) {
        console.log(personObj.hobbies[i]);
    }
    for (i in personObj.address) {
        console.log(personObj.address[i]);
    }

    class Person {
        constructor(name, age, ...address) {
            this.name = name;
            this.age = age;
            this.address = new Address(...address);
        }
    }

    class Address {
        constructor(street, city, country) {
            this.street = street;
            this.city = city;
            this.country = country;
        }
    }

    const personClass = new Person(
        'Johnny Boy',
        25,
        '838 BoomBum str.',
        'Chetkiy Town',
        'Kakashoiniya',
    );
    console.log(personClass);
}

function arrayOfObjects() {
    const fruits = [
        {
            id: 1, // 0
            name: 'Apple',
            color: 'Red',
            calories: 52,
            price: 2.5,
        },
        {
            id: 2,
            name: 'Banana',
            color: 'Yellow',
            calories: 89,
            price: 3.2,
        },
        {
            id: 3,
            name: 'Orange',
            color: 'Orange',
            calories: 47,
            price: 2.8,
        },
        {
            id: 4,
            name: 'Kiwi',
            color: 'Brown',
            calories: 61,
            price: 5.5,
        },
        {
            id: 5,
            name: 'Strawberry',
            color: 'Red',
            calories: 32,
            price: 8.9,
        },
    ];
    const newFruitt = {
        id: 6,
        name: 'Pineapple',
        color: 'Yellow',
        calories: 52,
        price: 4.7,
    };
    fruits.push(newFruitt);
    fruits.push({
        id: 7,
        name: 'Cherry',
        color: 'Darkred',
        calories: 22,
        price: 5.5,
    });
    console.log(fruits);

    // fruits.pop();
    // fruits.splice(3, 2);
    const sliced = fruits.slice(0, 3);
    console.log(sliced);

    console.log(fruits[0].id, fruits[0].name);
    console.log(fruits[3].id, fruits[3].color);
    console.log(fruits[4].id, fruits[4].price); // comment it in case if section above uncommetned, to avoid error

    fruits.forEach(fruit => {
        fruit.id++, (fruit.price /= 2);
    });

    const fruitsNames = fruits.map(fruit => fruit.name);
    console.log(fruitsNames);
    const fruitsColors = fruits.map(fruit => fruit.color);
    console.log(fruitsColors);

    const filteredFruits = fruits.filter(fruit => fruit.color === 'Yellow');
    console.log(filteredFruits);

    const lowCaloriesFruits = fruits.filter(fruit => fruit.calories < 50);
    console.log(lowCaloriesFruits);
    const highCaloriesFruits = fruits.filter(fruit => fruit.calories >= 50);
    console.log(highCaloriesFruits);

    const maxFruit = fruits.reduce((accumulator, element) => {
        return element.calories > accumulator.calories ? element : accumulator;
    });
    console.log(maxFruit);
    const minFruit = fruits.reduce((accumulator, element) => {
        return element.calories < accumulator.calories ? element : accumulator;
    });
    console.log(minFruit);
}

function sortFunc() {
    let numbers = [1, 12, 43, 2, 9, 5, 35, 65, 343, 72];

    numbers.sort((a, b) => a - b);
    console.log(numbers);

    numbers.sort((a, b) => b - a);
    console.log(numbers);

    const people = [
        {
            first_name: 'Venedykt',
            last_name: 'Mitishov',
            age: 29,
            profession: 'Software engineer',
            hobby: 'ragebaiting my Labubu',
        },
        {
            first_name: 'Joe',
            last_name: 'Doe',
            age: 38,
            profession: 'Builder',
            hobby: 'swimming',
        },
        {
            first_name: 'Henry',
            last_name: 'Mitchell',
            age: 55,
            profession: 'Manager of bullshit',
            hobby: 'making everyon mad',
        },
    ];

    // people.sort((a, b) => a.age - b.age);
    // console.log(people);
    people.sort((a, b) => b.age - a.age);
    console.log(people);

    // people.sort((a, b) => a.last_name.localeCompare(b.last_name, "en"));
    // console.log(people);
}

function shuffleArrFunc() {
    const cards = [
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
        '10',
        'J',
        'Q',
        'K',
        'A',
    ];
    shuffle(cards);
    // Fisher-Yates algorithm
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const random = Math.floor(Math.random() * (i + 1));
            [array[i], array[random]] = [array[random], array[i]];
        }
    }
    console.log(cards);
}

function closureFunc() {
    function outer() {
        //? parent func
        let nums = [1, 2, 3, 4, 5];
        function inner() {
            //! <- closure
            console.log(nums);
        }
        inner();
    }
    outer();

    function createCounter() {
        let count = 0;

        function increment() {
            count++;
            console.log(`Count increased: ${count}`);
        }

        return { increment };
    }

    const counter = createCounter();

    counter.increment();

    function createGame() {
        let score = 0;

        function increaseScore(points) {
            score += points;
            console.log(`Score has been increased +${score}pts`);
        }

        function decreaseScore(points) {
            score -= points;
            console.log(`Score has been decreased -${score}pts`);
        }

        function getScore() {
            return score;
        }

        return { increaseScore, decreaseScore, getScore };
    }

    const game = createGame();

    game.increaseScore(6);
    game.increaseScore(11);
    game.decreaseScore(4);
    console.log(`The final score is ${game.getScore()}pts`);
}

function setTimeoutFunc() {
    // commented
    // let btn = document.getElementById("startTimeoutBtnId");
    function sayHello() {
        setTimeout(window.alert('Say Hello!'), 3000);
    }
    sayHello();
    const timeoutId_1 = setTimeout(window.alert('Say Hello!'), 3000);
    clearTimeout(timeoutId_1);

    let timeoutId_2;
    function startTimer() {
        // id="startTimeoutBtnId"
        timeoutId_2 = setTimeout(() => {
            window.alert('TIMER CLICKED', 4000);
        });
    }
    function clearTimer() {
        // id="clearTimeoutBtnId"
        clearTimeout(timeoutId_2);
    }
    startTimer();
    clearTimer();
}

// ES6 Modules
function esModulesFunc() {
    // commented
    // import { PI, getCircumference, getArea, getVolume } from "./js_practices/MathUtils.js"
    console.log(PI);
    const circumFerence = getCircumference(6);
    console.log(circumFerence);
    const area = getArea(8);
    console.log(area);
    const volume = getVolume(4);
    console.log(volume);
}

function errorHandlingFunc() {
    try {
        console.log('Trying here.');
    } catch (error) {
        console.log('Catching error here.');
        console.error(error);
    } finally {
        console.log('Will be executed anyways.');
    }
    console.log('You have reached the end of error handler.');

    try {
        const dividend = Number(window.prompt('Enter a dividend: '));
        const divisor = Number(window.prompt('Enter a divisor: '));

        if (divisor == 0) {
            throw new Error("You can't divide by zero (0) !");
        }
        if (isNaN(dividend) || isNaN(divisor)) {
            throw new Error('Divident and divisor type must be a number!');
        }

        const result = dividend / divisor;
        console.log(result);
    } catch (error) {
        console.error(error);
    }
    console.log('You have reached the end of error handler.');
}

function DOMFunc() {
    // DOM - Document Object Model
    console.group('Group log', document);
    console.log(document);
    console.dir(document);
    console.dirxml(document);
    console.info('Info log', document);
    console.profile('Profile log', document);
    // console.table(document)

    const username = '';
    const welcomeMssg = document.getElementById('welcomeMssg');
    welcomeMssg.textContent += username === '' ? 'Быдло ебанное' : username;
}

function elementSelectorsFunc() {
    const fruits = document.getElementsByClassName('fruits');
    const colors = ['green', 'yellow', 'red'];

    fruits[0].textContent = 'Apple';
    // fruits[0].style.backgroundColor = "green";
    fruits[1].textContent = 'Banana';
    // fruits[1].style.backgroundColor = "yellow";
    fruits[2].textContent = 'Strawberry';
    // fruits[2].style.backgroundColor = "red";

    Array.from(fruits).forEach((fruit, index) => {
        fruit.style.backgroundColor = colors[index];
    });
}

function DOMNavigationFunc() {
    // .nextElementSibling
    // .previousElementSibling
    // .parentElement
    // .children
    const fruits = ['Apple', 'Banana', 'Orange', 'Kiwi', 'Mango'];
    // const vegetables = ["Onion", "Tomatoes", "Potatoes", "Cucumber", "Carrot"]

    const parentNode = document.getElementById('DOMNavDiv');
    const ul = document.createElement('ul');

    fruits.forEach(fruit => {
        let li = document.createElement('li');
        li.textContent = fruit;

        ul.appendChild(li);
    });

    parentNode.appendChild(ul);

    ul.id = 'DOMNavUList';

    const ulElements = document.querySelectorAll('#DOMNavUList');

    ulElements.forEach(ulElement => {
        const firstElement = ulElement.firstElementChild;
        const lastElement = ulElement.lastElementChild;
        if (firstElement) {
            firstElement.style.backgroundColor = 'red';
        }
        if (lastElement) {
            lastElement.style.backgroundColor = 'green';
        }
    });
}

function addAndChangeHTMLFunc() {
    // #1 create the element
    const newH1 = document.createElement('h1');

    // #2 add attr/props
    newH1.textContent = 'I am appended h1 element!';
    newH1.style.color = 'blue';

    // #3 append element to the DOM
    // document.body.prepend(newH1);
    const js_container = document.querySelector('.JS_container');
    js_container.append(newH1);

    // #4 select id=boxes
    const boxDiv = document.querySelector('.boxDiv');
    // document.getElementById("box1").append(newH1);
    // const box3 = document.getElementById("box3");
    // boxDiv.insertBefore(newH1, box3);

    // by index
    const boxD = document.querySelectorAll('.boxD');
    boxDiv.insertBefore(newH1, boxD[1]);
}

function mouseEvents() {
    const mouseEventsDiv = document.getElementById('mouseEventsDiv');
    const mouseEventsBtn = document.getElementById('mouseEventsBtn');

    mouseEventsBtn.addEventListener('click', event => {
        mouseEventsDiv.style.backgroundColor = 'tomato';
        mouseEventsDiv.textContent = 'OUCH! 😭';
    });

    mouseEventsBtn.addEventListener('mouseover', event => {
        mouseEventsDiv.style.backgroundColor = 'yellow';
        mouseEventsDiv.textContent = "DON'T DO IT! 🥴";
    });

    mouseEventsBtn.addEventListener('mouseout', event => {
        mouseEventsDiv.style.backgroundColor = 'lightgreen';
        mouseEventsDiv.textContent = 'TOUCH ME AGAIN! 🤨';
    });

    document.addEventListener('keydown', event => {
        mouseEventsDiv.style.backgroundColor = 'lightblue';
        mouseEventsDiv.textContent = '😵';
    });

    document.addEventListener('keyup', event => {
        mouseEventsDiv.style.backgroundColor = 'purple';
        mouseEventsDiv.textContent = '🫩';
    });

    const moveAmount = 10;
    let x = 0;
    let y = 0;

    document.addEventListener('keydown', event => {
        if (event.key.startsWith('Arrow')) {
            event.preventDefault(); // for scrolling

            switch (event.key) {
                case 'ArrowUp':
                    y -= moveAmount;
                    break;
                case 'ArrowDown':
                    y += moveAmount;
                    break;
                case 'ArrowLeft':
                    x -= moveAmount;
                    break;
                case 'ArrowRight':
                    x += moveAmount;
                    break;
            }

            mouseEventsDiv.style.top = `${y}px`;
            mouseEventsDiv.style.left = `${x}px`;
        }
    });
}

function hideElFunc() {
    const hideElBtn = document.getElementById('hideElBtn');
    const hideElImg = document.getElementById('hideElImg');

    hideElBtn.addEventListener('click', event => {
        if (hideElImg.style.visibility === 'hidden') {
            hideElBtn.textContent = 'Hide';
            hideElImg.style.visibility = 'visible';
        } else {
            hideElBtn.textContent = 'Show';
            hideElImg.style.visibility = 'hidden';
        }
    });
}

function nodeListFunc() {
    let nodeBtns = document.querySelectorAll('.nodeBtn');
    const list = document.querySelector('.nodeList');
    const newItem = document.createElement('li');

    nodeBtns.forEach(btn => {
        btn.style.backgroundColor = 'green';
        btn.textContent += ' 😭';
    });

    nodeBtns.forEach(btn => {
        btn.addEventListener('click', event => {
            if (event.target.style.backgroundColor === 'green') {
                event.target.style.backgroundColor = 'burlywood';
            } else {
                event.target.style.backgroundColor = 'green';
            }
        });

        btn.addEventListener('mouseover', event => {
            event.target.textContent = 'HELLDIVAAAA!';
            event.target.style.backgroundColor = 'goldenrod';
        });

        btn.addEventListener('mouseout', event => {
            event.target.textContent = 'ELIMINATED';
            event.target.style.backgroundColor = 'red';
        });
    });

    //? Creating new node
    // 1 STEP
    const newNodeBtn = document.createElement('button');
    // 2 STEP
    newNodeBtn.textContent = 'Imposter!';
    // 3 STEP
    newNodeBtn.classList.add('nodeBtn');
    // 4 STEP
    newItem.appendChild(newNodeBtn);
    list.appendChild(newItem);

    //! Remove an element

    // nodeBtns.forEach(btn => {
    //     btn.addEventListener("click", event => {
    //         event.target.remove()
    //         nodeBtns = document.querySelectorAll(".nodeBtn")
    //         console.log(nodeBtns)
    //     })
    // })
}

function classListFunc() {
    const classListBtn = document.getElementById('classListBtn');

    classListBtn.addEventListener('click', event => {
        event.target.classList.toggle('enabled');
    });

    // classListBtn.addEventListener("click", event => {
    //     event.target.classList.replace("enabled", "disabled")
    // classListBtn.setAttribute("disabled")
    // })

    classListBtn.addEventListener('click', event => {
        if (event.target.classList.contains('disabled')) {
            event.target.textContent += ' ENABLED 🤨';
        } else {
            event.target.classList.replace('enabled', 'disabled');
        }
    });

    classListBtn.addEventListener('mouseover', event => {
        event.target.classList.add('hover');
    });

    classListBtn.addEventListener('mouseout', event => {
        event.target.classList.remove('hover');
    });
}

function callbackHellFunc() {
    // commented
    function task1(callback) {
        setTimeout(() => {
            console.log('Task #1 completed.');
            callback();
        }, 2000);
    }
    function task2(callback) {
        setTimeout(() => {
            console.log('Task #2 completed.');
            callback();
        }, 1500);
    }
    function task3(callback) {
        setTimeout(() => {
            console.log('Task #3 completed.');
            callback();
        }, 3000);
    }
    function task4(callback) {
        setTimeout(() => {
            console.log('Task #4 completed.');
            callback();
        }, 1000);
    }

    // task1()
    // task2()
    // task3()
    // task4()
    // console.log("All tasks completed.")

    task1(() => {
        task2(() => {
            task3(() => {
                task4(() => {
                    console.log('All tasks completed.');
                });
            });
        });
    });
}

myGPA();
// myPrompt();
myUserName();
// myAge();
checkType();
constantsCheck();
myCounter();
getRandomNum();
getChecked();
mapArr();
stringParams();
chainingMethods();
logOps();
strictEqu();
// whileLoop();
forLoop();
// guessNumGame();
tempConvert(onclick);
funcParams('Venedykt', 29, 3, 7, 8, 2, 10);
arrStruct();
spreadArr();
restArr();
callbackFunc();
forEachFunc();
mapFunc();
filterFunc();
reduceFunc();
declarExpressFunc();
objectFunc();
contructorFunc();
classFunc();
staticMethodFunc();
inheritanceFunc();
setGetFunc();
destructuringFunc();
nestedObjFunc();
arrayOfObjects();
sortFunc();
shuffleArrFunc();
closureFunc();
// setTimeoutFunc();
// esModulesFunc();
// errorHandlingFunc();
DOMFunc();
elementSelectorsFunc();
DOMNavigationFunc();
addAndChangeHTMLFunc();
mouseEvents();
hideElFunc();
nodeListFunc();
classListFunc();
// callbackHellFunc();
console.clear();

//! Exer
function exerFunc() {
    const fruits = [
        {
            id: 1, // 0
            name: 'Apple',
            color: 'Red',
            calories: 52,
            price: 2.5,
        },
        {
            id: 2,
            name: 'Banana',
            color: 'Yellow',
            calories: 89,
            price: 3.2,
        },
        {
            id: 3,
            name: 'Orange',
            color: 'Orange',
            calories: 47,
            price: 2.8,
        },
        {
            id: 4,
            name: 'Kiwi',
            color: 'Brown',
            calories: 61,
            price: 5.5,
        },
        {
            id: 5,
            name: 'Strawberry',
            color: 'Red',
            calories: 32,
            price: 8.9,
        },
    ];

    const oneMore = {
        id: 5,
        name: 'Strawberry',
        color: 'Red',
        calories: 32,
        price: 8.9,
    };

    for (fruit of fruits) {
        console.log([fruit.name, fruit.id]);
    }

    for (prop in oneMore) {
        console.log(prop, oneMore[prop]);
    }

    function fib(n) {
        if (n <= 1) return n;

        let prev = 0;
        let curr = 1;

        for (let i = 2; i <= n; i++) {
            [prev, curr] = [curr, prev + curr];
        }
        return curr;
    }

    function arrNums() {
        let arrNum = [];
        let fibRes = fib(256);
        arrNum.push(fibRes);

        arrNum.reduce((acc, n) => {
            return acc * n;
        });
        console.log(arrNum);
        return arrNum;
    }
    arrNums();

    function stackFunc() {
        class Stack {
            constructor() {
                this.items = [];
            }
            push(element) {
                this.items.push(element);
            }

            pop() {
                return this.items.pop();
            }

            peek() {
                return this.isEmpty()
                    ? null
                    : this.items[this.items.length - 1];
            }

            size() {
                return this.items.length;
            }

            isEmpty() {
                return this.items.length === 0;
            }
        }
        const stack = new Stack();
        stack.push(5), stack.push(30), stack.push(15), stack.pop(); // remove 15

        console.log(stack.isEmpty(), `Peek: ${stack.peek()}`, stack);
    }
    stackFunc();

    function queueFunc() {
        class Queue {
            constructor() {
                this.items = [];
            }

            enqueue(item) {
                this.items.push(item);
            }

            dequeue() {
                return this.items.shift();
            }

            peek() {
                return this.items[0];
            }

            size() {
                return this.items.length;
            }

            isEmpty() {
                return this.items.length === 0;
            }
        }

        const queue = new Queue();
        queue.enqueue(5);
        queue.enqueue(10);
        queue.enqueue(15);
        queue.dequeue();
        console.log(queue.isEmpty(), queue.peek(), queue.size());
    }
    queueFunc();

    function queueFunc() {
        class Queue {
            constructor() {
                this.elements = {};
                this.head = 0;
                this.tail = 0;
            }

            enqueue(element) {
                this.elements[this.tail] = element;
                this.tail++;
            }

            dequeue() {
                const item = this.elements[this.head];
                delete this.elements[this.head];
                this.head++;
                return item;
            }

            peek() {
                return this.elements[this.head];
            }

            get length() {
                return this.tail - this.head;
            }

            get isEmpty() {
                return this.length === 0;
            }
        }

        const q = new Queue();

        q.enqueue('a');
        q.enqueue('b');
        q.enqueue('c');

        console.log(q.elements);

        q.dequeue();
        console.log(q.peek());
        console.log(q.length);
        console.log(q.isEmpty);
    }
    queueFunc();

    function showLinkedList() {
        class Node {
            constructor(data = null) {
                this.data = data;
                this.next = null;
            }
        }

        class LinkedList {
            constructor() {
                this.head = null;
            }

            insertAtEnd(data) {
                if (!this.head) {
                    this.head = new Node(data);
                } else {
                    let current = this.head;
                    while (current.next) {
                        current = current.next;
                    }
                    current.next = new Node(data);
                }
            }

            insertAtBeggining(data) {
                const newNode = new Node(data);
                newNode.next = this.head;
                this.head = newNode;
            }

            insertAfter(prevNode, data) {
                if (!prevNode) {
                    return;
                }
                const newNode = new Node(data);
                newNode.next = prevNode.next;
                prevNode.next = newNode;
            }

            searchElement(data) {
                let current = this.head;
                while (current) {
                    if (current.data === data) {
                        return current;
                    }
                    current = current.next;
                }
                return null;
            }

            deleteNode(key) {
                let cur = this.head;
                if (cur && cur.data === key) {
                    this.head = cur.next;
                    cur = null;
                    return;
                }
                let prev = null;
                while (cur && cur.data !== key) {
                    prev = cur;
                    cur = cur.next;
                }
                if (cur === null) {
                    return;
                }
                prev.next = cur.next;
                cur = null;
            }
        }

        const llist = new LinkedList();
        llist.insertAtBeggining(5);
    }
    showLinkedList();

    function hashTableFunc() {
        const hashTable = new Map();

        hashTable.set('key', 'value');
        hashTable.set('name', 'Joe');
        hashTable.set('pet', 'dog');
        hashTable.set('hobby', 'riding');

        hashTable.delete('key');

        const hashValue = hashTable.get('pet');

        console.log(hashValue);
        console.log(hashTable);
    }
    hashTableFunc();

    let nums = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    function factorial(n) {
        if (n === 0) {
            return 1;
        } else {
            return n * factorial(n - 1);
        }
    }
    console.log(factorial(6), nums.map(factorial));

    function factorials(n) {
        console.log('Виклик функції factorial з n = ', n);
        if (n === 1) {
            console.log('Базовий випадок, n = 1, повернення 1');
            return 1;
        } else {
            const result = n * factorial(n - 1);
            console.log('Повернення результату для n = ', n, ': ', result);
            return result;
        }
    }
    console.log(factorials(5));

    function fibonacci(n) {
        if (n <= 1) {
            return n;
        } else {
            return fibonacci(n - 1) + fibonacci(n - 2);
        }
    }
    console.log(fibonacci(256));

    const myArray = [1, 2, 3, 4, 5, 6];
    myArray.map(x => x + 2);
    console.log(myArray);

    const myObject = { name: 'John', age: 25 };
    console.log(myObject['name']);

    myObject.age = 26;
    myObject.city = 'New York';

    myObject.garbage = 'garbage';
    delete myObject.garbage;

    // const mySet = ([1, 2, 3, 4, 5, 6])
    // mySet.add(7)
    // mySet.delete(1)
    // console.log(mySet)

    // const mySet2 = new Set([4, 5, 6, 7, 8]);

    // const myUnionSet = new Set([...mySet, ...mySet2])
    // console.log(myUnionSet)

    // const myIntersectionSet = new Set([...myUnionSet].filter(x => myUnionSet.has(x)))
    // console.log(myIntersectionSet)

    // const myDifferenceSet = new Set([...myUnionSet].filter(x => !myUnionSet.has(x)))
    // console.log(myDifferenceSet)

    // const mySymmetricSet = new Set([...mySet].filter(x => mySet.has(x)).concat([...mySet2].filter(y => !mySet2.has(y))))
    // console.log(mySymmetricSet)
} // exerFunc();

function protoFunc() {
    function Person(fname, lname, age, status, gender, interests) {
        this.name = {
            fname: fname,
            lname: lname,
        };
        this.age = age;
        this.status = status;
        this.gender = gender;
        this.interests = [...interests];
    }

    Person.prototype.job = 'Macho-Man';
    Person.prototype.exp = 38;

    const person_1 = new Person('Joe', 'Doe', 25, true, 'Male', [
        'boxing',
        'swimming',
    ]);
    console.log(person_1);

    Person.prototype = { exp: 57 };

    const person_2 = new Person('Mari', 'Polo', 22, false, 'Female', [
        'art',
        'music',
    ]);
    console.log(person_2);

    const person_3 = Object.create(Person);
    console.log(person_3, '>->->->->->->->', person_3.__proto__);

    console.log(Person.prototype);
    console.log(Object.prototype);
}
protoFunc();
