function getLineNumber() {
    const stack = new Error().stack;
    const callerLine = stack.split('\n')[2];
    const match = callerLine.match(/:(\d+):(\d+)\)?$/);
    return match ? match[1] : 'unknown';
}

const fruits = ['Apple', 'Banana', 'Orange', 'Kiwi', 'Mango'];

function grow(arr) {
    const result = arr.reduce((acc, next) => {
        return acc * next;
    });
    return result;
}
console.log(`Line #${getLineNumber()}:`, grow([2, 4, 6]));

function findAverage(array) {
    let red_nums = array.reduce((acc, next) => {
        return (acc + next) / array.length;
    });
    console.log(`Line #${getLineNumber()}:`, red_nums);
    return 0;
}
findAverage([1, 2]);

function stringToArray(string) {
    return string.split(' ');
}
console.log(
    `Line #${getLineNumber()}:`,
    stringToArray('This is an example string for separation.'),
);

function high(x) {
    let splitted = x.split(' ');
    let highestWord = '';
    let highestScore = 0;

    for (const sp of splitted) {
        let currentScore = 0;
        const lowerWord = sp.toLowerCase();
        for (let i = 0; i < sp.length; i++) {
            currentScore += lowerWord.charCodeAt(i) - 96;
            console.log(currentScore);
        }
        if (currentScore > highestScore) {
            highestScore = currentScore;
            highestWord = sp;
        }
    }
    return highestWord;
}
console.log(
    `Line #${getLineNumber()}:`,
    high('This is an example string for separation'),
);

function highShort(s) {
    let as = s
        .split(' ')
        .map(s => [...s].reduce((a, b) => a + b.charCodeAt(0) - 96, 0));
    return s.split(' ')[as.indexOf(Math.max(...as))];
}
console.log(
    `Line #${getLineNumber()}:`,
    highShort('This is an example string for separation'),
);

function charCodeFunc() {
    return 'Samuel sucks balls'.charCodeAt(7);
}
console.log(charCodeFunc());

function getCount(str) {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    let vowed = '';
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (vowels.includes(char)) {
            vowed += char;
        }
    }
    return vowed.length;
}
console.log(`Line #${getLineNumber()}:`, getCount('abracadabra'));

function getFirstChar(array) {
    return array.map(item => item[0]);
}
console.log(getFirstChar(fruits));

function len(head) {
    let items = [];

    for (let i = 0; i < head.length; i++) {
        head[i];
    }

    items = [...head];

    if (items.length < 0) {
        return null;
    }

    return items.length;
}
console.log(len([1, 2, 3, 4, 5]));

function length(head) {
    if (head === null) {
        return 0;
    }

    let count = 0;
    let curr = head;

    while (curr !== null) {
        count++;
        curr = curr.next;
    }
    return count;
} // console.log(length([1, 2, 3, 4, 5, 6, 7, 8, 9]));

function length(head) {
    if (head == null) return 0;
    return 1 + length(head.next);
}

function indexOf(head, value) {
    if (head === null) {
        return -1;
    }

    let count = 0;
    let curr = head;

    while (curr !== null) {
        if (curr.data === value) {
            return count;
        } else {
            curr = curr.next;
            count++;
        }
    }
    return -1;
} // console.log(indexOf());
