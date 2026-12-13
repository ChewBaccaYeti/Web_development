// Bubble Sort starter: the visualization is ready; implementing a pass is your exercise.

const bubbleValuesInput = document.getElementById('bubble-values');
const bubbleCanvas = document.getElementById('bubble-canvas');
const bubbleStatus = document.getElementById('bubble-status');
const bubbleValues = [];
const bubbleSample = '8, 3, 5, 1, 7';

function parseBubbleValues(input) {
    // Split the input at commas, then convert each part to a number.
    const parts = input.split(',').map(part => part.trim());

    // Reject empty values and infinity (for example, "2,,5" or "Infinity").
    if (parts.some(part => part === '')) return null;

    const values = parts.map(Number);
    return values.every(Number.isFinite) ? values : null;
}

function renderBubbleValues(values) {
    // Draw one bar per value; relative height represents the value.
    bubbleCanvas.replaceChildren();

    if (values.length === 0) {
        bubbleCanvas.textContent = 'The array is empty.';
        return;
    }

    const bars = document.createElement('div');
    bars.className = 'sorting-bars';

    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const valueRange = maxValue - minValue || 1;

    values.forEach((value, index) => {
        const bar = document.createElement('div');
        const relativeHeight = 48 + ((value - minValue) / valueRange) * 200;

        bar.className = 'sorting-bar';
        bar.style.height = `${relativeHeight}px`;
        bar.textContent = String(value);
        bar.title = `Index ${index}, value ${value}`;

        const position = document.createElement('span');
        position.className = 'sorting-index';
        position.textContent = `[${index}]`;
        bar.append(position);
        bars.append(bar);
    });

    bubbleCanvas.append(bars);
}

function loadBubbleValues() {
    // Parse the input without changing the current visualization on failure.
    const nextValues = parseBubbleValues(bubbleValuesInput.value);

    if (nextValues === null) {
        bubbleStatus.textContent =
            'Enter comma-separated numbers with no empty values.';
        return false;
    }

    bubbleValues.splice(0, bubbleValues.length, ...nextValues);
    renderBubbleValues(bubbleValues);
    bubbleStatus.textContent = `Items: ${bubbleValues.length}. Click "Run one pass".`;
    return true;
}

function performBubbleSortPass(values) {
    let swapped = false;

    // TODO: loop through adjacent pairs.
    // If values[index] is greater than the next value, swap them
    // and set swapped to true. Stay within the array bounds.

    return swapped;
}

document
    .getElementById('bubble-load')
    .addEventListener('click', loadBubbleValues);

document.getElementById('bubble-reset').addEventListener('click', () => {
    // Restore the sample values and draw them again.
    bubbleValuesInput.value = bubbleSample;
    loadBubbleValues();
});

document.getElementById('bubble-pass').addEventListener('click', () => {
    // Load edited input first; stop if validation fails.
    if (bubbleValuesInput.value !== bubbleValues.join(', ')) {
        if (!loadBubbleValues()) return;
    }

    const swapped = performBubbleSortPass(bubbleValues);
    renderBubbleValues(bubbleValues);
    bubbleStatus.textContent = swapped
        ? 'Pass complete. Check which adjacent values were swapped.'
        : 'Pass complete. Add comparisons and swaps to performBubbleSortPass.';
});

loadBubbleValues();
