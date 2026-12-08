// Selection Sort starter: rendering is ready; implementing a pass is your exercise.

const selectionValuesInput = document.getElementById('selection-values');
const selectionCanvas = document.getElementById('selection-canvas');
const selectionStatus = document.getElementById('selection-status');
const selectionValues = [];
const selectionSample = '64, 25, 12, 22, 11';
let sortedBoundary = 0;

function parseSelectionValues(input) {
    // Split the input at commas, then convert each part to a number.
    const parts = input.split(',').map(part => part.trim());

    // Reject empty values and infinity (for example, "2,,5" or "Infinity").
    if (parts.some(part => part === '')) return null;

    const values = parts.map(Number);
    return values.every(Number.isFinite) ? values : null;
}

function renderSelectionValues(values, sortedCount) {
    // Draw one bar per value and color the sorted prefix differently.
    selectionCanvas.replaceChildren();

    if (values.length === 0) {
        selectionCanvas.textContent = 'The array is empty.';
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
        if (index < sortedCount) bar.className += ' sorted';
        else if (index === sortedCount) bar.className += ' current';
        bar.style.height = `${relativeHeight}px`;
        bar.textContent = String(value);
        bar.title = `Index ${index}, value ${value}`;

        const position = document.createElement('span');
        position.className = 'sorting-index';
        position.textContent = `[${index}]`;
        bar.append(position);
        bars.append(bar);
    });

    selectionCanvas.append(bars);
}

function loadSelectionValues() {
    // Parse the input without changing the current visualization on failure.
    const nextValues = parseSelectionValues(selectionValuesInput.value);

    if (nextValues === null) {
        selectionStatus.textContent =
            'Enter comma-separated numbers with no empty values.';
        return false;
    }

    selectionValues.splice(0, selectionValues.length, ...nextValues);
    sortedBoundary = 0;
    renderSelectionValues(selectionValues, sortedBoundary);
    selectionStatus.textContent =
        `Items: ${selectionValues.length}. Click "Run one pass".`;
    return true;
}

function performSelectionSortPass(values, startIndex) {
    let minIndex = startIndex;

    // TODO (your exercise): loop from startIndex + 1 to the end of values.
    // Update minIndex whenever you find a smaller value.
    // Then swap values[startIndex] with values[minIndex] and return minIndex.

    return null;
}

document
    .getElementById('selection-load')
    .addEventListener('click', loadSelectionValues);

document.getElementById('selection-reset').addEventListener('click', () => {
    // Restore the sample values and draw them again.
    selectionValuesInput.value = selectionSample;
    loadSelectionValues();
});

document.getElementById('selection-pass').addEventListener('click', () => {
    // Load edited input first; stop if validation fails.
    if (selectionValuesInput.value !== selectionValues.join(', ')) {
        if (!loadSelectionValues()) return;
    }

    if (sortedBoundary >= selectionValues.length - 1) {
        sortedBoundary = selectionValues.length;
        renderSelectionValues(selectionValues, sortedBoundary);
        selectionStatus.textContent = 'The array is sorted.';
        return;
    }

    const minIndex = performSelectionSortPass(selectionValues, sortedBoundary);
    if (minIndex === null) {
        selectionStatus.textContent =
            'Complete performSelectionSortPass to run this step.';
        return;
    }

    sortedBoundary++;
    renderSelectionValues(selectionValues, sortedBoundary);
    selectionStatus.textContent =
        `Pass complete. Minimum at index ${minIndex} moved to index ${sortedBoundary - 1}.`;
});

loadSelectionValues();
