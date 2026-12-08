const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function readInsertionVisualizer() {
    return fs.readFileSync(
        path.join(__dirname, '../../visualization/insertion_sort.js'),
        'utf8',
    );
}

function runInsertionVisualizer() {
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
        input: new Element('8, 3, 5, 1, 7'),
        canvas: new Element(),
        status: new Element(),
        loadButton: new Element(),
        resetButton: new Element(),
        stepButton: new Element(),
    };
    const byId = {
        'insertion-values': elements.input,
        'insertion-canvas': elements.canvas,
        'insertion-status': elements.status,
        'insertion-load': elements.loadButton,
        'insertion-reset': elements.resetButton,
        'insertion-step': elements.stepButton,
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

    vm.runInNewContext(readInsertionVisualizer(), context);
    return { context, elements };
}

describe('Insertion Sort visualizer', () => {
    test('parses comma-separated finite numbers', () => {
        const { context } = runInsertionVisualizer();

        expect(Array.from(context.parseInsertionValues('8, 3, -1'))).toEqual([
            8,
            3,
            -1,
        ]);
    });

    test.each(['', '2,,5', 'Infinity', '1, nope'])(
        'rejects invalid input: %s',
        input => {
            const { context } = runInsertionVisualizer();

            expect(context.parseInsertionValues(input)).toBeNull();
        },
    );

    test('renders one bar per initial array value', () => {
        const { elements } = runInsertionVisualizer();

        expect(elements.canvas.children[0].children).toHaveLength(5);
    });

    test('asks the learner to finish the insertion step before changing values', () => {
        const { context, elements } = runInsertionVisualizer();

        elements.stepButton.listeners.click();

        expect(elements.status.textContent).toMatch(/Complete performInsertionSortStep/);
        expect(Array.from(vm.runInNewContext('insertionValues', context))).toEqual([
            8,
            3,
            5,
            1,
            7,
        ]);
    });
});
