const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function readSelectionVisualizer() {
    return fs.readFileSync(
        path.join(__dirname, '../../visualization/selection_sort.js'),
        'utf8',
    );
}

function runSelectionVisualizer() {
    class Element {
        constructor(value = '') {
            this.children = [];
            this.listeners = {};
            this.style = {};
            this.value = value;
            this.textContent = '';
        }

        append(child) {
            this.children.push(child);
        }

        addEventListener(name, callback) {
            this.listeners[name] = callback;
        }

        replaceChildren(...children) {
            this.children = children;
        }
    }

    const elements = {
        input: new Element('64, 25, 12, 22, 11'),
        canvas: new Element(),
        status: new Element(),
        loadButton: new Element(),
        resetButton: new Element(),
        passButton: new Element(),
    };
    const byId = {
        'selection-values': elements.input,
        'selection-canvas': elements.canvas,
        'selection-status': elements.status,
        'selection-load': elements.loadButton,
        'selection-reset': elements.resetButton,
        'selection-pass': elements.passButton,
    };
    const context = {
        document: {
            getElementById(id) {
                return byId[id];
            },
            createElement() {
                return new Element();
            },
        },
    };

    vm.runInNewContext(readSelectionVisualizer(), context);
    return { context, elements };
}

describe('Selection Sort visualizer', () => {
    test('parses comma-separated finite numbers', () => {
        const { context } = runSelectionVisualizer();

        expect(Array.from(context.parseSelectionValues('7, 2, -1'))).toEqual([
            7,
            2,
            -1,
        ]);
    });

    test.each(['', '2,,5', 'Infinity', '1, nope'])(
        'rejects invalid input: %s',
        input => {
            const { context } = runSelectionVisualizer();

            expect(context.parseSelectionValues(input)).toBeNull();
        },
    );

    test('renders one bar per initial array value', () => {
        const { elements } = runSelectionVisualizer();

        expect(elements.canvas.children[0].children).toHaveLength(5);
    });

    test('asks the learner to finish the pass before changing values', () => {
        const { context, elements } = runSelectionVisualizer();

        elements.passButton.listeners.click();

        expect(elements.status.textContent).toMatch(/Complete performSelectionSortPass/);
        expect(Array.from(vm.runInNewContext('selectionValues', context))).toEqual([
            64,
            25,
            12,
            22,
            11,
        ]);
    });
});
