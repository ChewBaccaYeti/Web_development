// Insertion Sort starter: rendering is ready; implementing a step is your exercise.

const insertionValuesInput = document.getElementById('insertion-values');
const insertionCanvas = document.getElementById('insertion-canvas');
const insertionStatus = document.getElementById('insertion-status');
const insertionValues = [];
const insertionSample = '8, 3, 5, 1, 7';
let insertionBoundary = 1;

function parseInsertionValues(input) {
    // Split the input at commas, then convert each part to a number.
    const parts = input.split(',').map(part => part.trim());

    // Reject empty values and infinity (for example, "2,,5" or "Infinity").
    if (parts.some(part => part === '')) return null;

    const values = parts.map(Number);
    return values.every(Number.isFinite) ? values : null;
}

function renderInsertionValues(values, sortedCount, currentIndex) {
    // Draw one bar per value and color the sorted prefix and current value.
    insertionCanvas.replaceChildren();

    if (values.length === 0) {
        insertionCanvas.textContent = 'The array is empty.';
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
        else if (index === currentIndex) bar.className += ' current';
        bar.style.height = `${relativeHeight}px`;
        bar.textContent = String(value);
        bar.title = `Index ${index}, value ${value}`;

        const position = document.createElement('span');
        position.className = 'sorting-index';
        position.textContent = `[${index}]`;
        bar.append(position);
        bars.append(bar);
    });

    insertionCanvas.append(bars);
}

function loadInsertionValues() {
    // Parse the input without changing the current visualization on failure.
    const nextValues = parseInsertionValues(insertionValuesInput.value);

    if (nextValues === null) {
        insertionStatus.textContent =
            'Enter comma-separated numbers with no empty values.';
        return false;
    }

    insertionValues.splice(0, insertionValues.length, ...nextValues);
    insertionBoundary = Math.min(1, insertionValues.length);
    renderInsertionValues(
        insertionValues,
        insertionBoundary,
        insertionBoundary,
    );
    insertionStatus.textContent = `Items: ${insertionValues.length}. Click "Insert next value".`;
    return true;
}

function performInsertionSortStep(values, index) {
    const currentValue = values[index];
    let insertionIndex = index;

    // TODO: move larger sorted values one position to the right.
    // Place currentValue in the gap and return insertionIndex.

    return null;
}

document
    .getElementById('insertion-load')
    .addEventListener('click', loadInsertionValues);

document.getElementById('insertion-reset').addEventListener('click', () => {
    // Restore the sample values and draw them again.
    insertionValuesInput.value = insertionSample;
    loadInsertionValues();
});

document.getElementById('insertion-step').addEventListener('click', () => {
    // Load edited input first; stop if validation fails.
    if (insertionValuesInput.value !== insertionValues.join(', ')) {
        if (!loadInsertionValues()) return;
    }

    if (insertionBoundary >= insertionValues.length) {
        insertionStatus.textContent = 'The array is sorted.';
        return;
    }

    const finalIndex = performInsertionSortStep(
        insertionValues,
        insertionBoundary,
    );
    if (finalIndex === null) {
        insertionStatus.textContent =
            'Complete performInsertionSortStep to run this step.';
        return;
    }

    const insertedValue = insertionValues[finalIndex];
    insertionBoundary++;
    renderInsertionValues(
        insertionValues,
        insertionBoundary,
        insertionBoundary,
    );
    insertionStatus.textContent =
        insertionBoundary >= insertionValues.length
            ? 'Sorting complete.'
            : `Inserted ${insertedValue} at index ${finalIndex}.`;
});

loadInsertionValues();
