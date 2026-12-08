const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function makeClassList() {
    const values = new Set();

    return {
        add(value) {
            values.add(value);
        },
        contains(value) {
            return values.has(value);
        },
        toggle(value, force) {
            if (force) values.add(value);
            else values.delete(value);
        },
    };
}

function makeNavigationLink(sectionId) {
    const attributes = {};

    return {
        hash: `#${sectionId}`,
        classList: makeClassList(),
        attributes,
        setAttribute(name, value) {
            attributes[name] = value;
        },
        removeAttribute(name) {
            delete attributes[name];
        },
    };
}

function readVisualizationFile(fileName) {
    return fs.readFileSync(
        path.join(__dirname, '../../visualization', fileName),
        'utf8',
    );
}

describe('Visualization navigation', () => {
    test('shows the section from the URL hash and marks its link current', () => {
        const sections = [
            { id: 'binary-tree', hidden: false },
            { id: 'linked-list', hidden: false },
            { id: 'bubble-sort', hidden: false },
        ];
        const links = sections.map(section => makeNavigationLink(section.id));
        const listeners = {};
        const context = {
            document: {
                querySelectorAll(selector) {
                    return selector === '.algo-section' ? sections : links;
                },
            },
            window: {
                location: { hash: '#linked-list' },
                addEventListener(name, callback) {
                    listeners[name] = callback;
                },
            },
        };

        vm.runInNewContext(readVisualizationFile('navigation.js'), context);

        expect(sections.map(section => section.hidden)).toEqual([
            true,
            false,
            true,
        ]);
        expect(links[1].classList.contains('active')).toBe(true);
        expect(links[1].attributes['aria-current']).toBe('page');

        context.window.location.hash = '#bubble-sort';
        listeners.hashchange();

        expect(sections.map(section => section.hidden)).toEqual([
            true,
            true,
            false,
        ]);
        expect(links[2].attributes['aria-current']).toBe('page');
    });

    test('links the Selection Sort section from the sidebar', () => {
        const html = fs.readFileSync(
            path.join(__dirname, '../../visualization/index.html'),
            'utf8',
        );

        expect(html).toMatch(/href="#selection-sort"/);
        expect(html).toMatch(/id="selection-sort"/);
    });

    test('links the Insertion Sort section from the sidebar', () => {
        const html = fs.readFileSync(
            path.join(__dirname, '../../visualization/index.html'),
            'utf8',
        );

        expect(html).toMatch(/href="#insertion-sort"/);
        expect(html).toMatch(/id="insertion-sort"/);
    });
});

describe('Bubble Sort visualizer', () => {
    test('parses comma-separated finite numbers', () => {
        const elements = makeBubbleElements();
        const context = runBubbleVisualizer(elements);

        expect(Array.from(context.parseBubbleValues('8, 3, -1'))).toEqual([
            8,
            3,
            -1,
        ]);
    });

    test.each(['', '2,,5', 'Infinity', '1, nope']) (
        'rejects invalid input: %s',
        input => {
            const context = runBubbleVisualizer(makeBubbleElements());

            expect(context.parseBubbleValues(input)).toBeNull();
        },
    );

    test('invalid input leaves the current array and bars unchanged', () => {
        const elements = makeBubbleElements();
        const context = runBubbleVisualizer(elements);
        const originalBars = elements.canvas.children[0];
        elements.input.value = '2,,5';

        expect(context.loadBubbleValues()).toBe(false);
        expect(Array.from(vm.runInNewContext('bubbleValues', context))).toEqual([
            8,
            3,
            5,
            1,
            7,
        ]);
        expect(elements.canvas.children[0]).toBe(originalBars);
    });
});

function makeBubbleElements() {
    class Element {
        constructor() {
            this.children = [];
            this.style = {};
            this.value = '';
            this.textContent = '';
        }

        append(child) {
            this.children.push(child);
        }

        addEventListener(name, callback) {
            this.listeners ??= {};
            this.listeners[name] = callback;
        }

        replaceChildren(...children) {
            this.children = children;
        }
    }

    return {
        input: Object.assign(new Element(), { value: '8, 3, 5, 1, 7' }),
        canvas: new Element(),
        status: new Element(),
        loadButton: new Element(),
        resetButton: new Element(),
        passButton: new Element(),
        Element,
    };
}

function runBubbleVisualizer(elements) {
    const byId = {
        'bubble-values': elements.input,
        'bubble-canvas': elements.canvas,
        'bubble-status': elements.status,
        'bubble-load': elements.loadButton,
        'bubble-reset': elements.resetButton,
        'bubble-pass': elements.passButton,
    };

    const context = {
        document: {
            getElementById(id) {
                return byId[id];
            },
            createElement() {
                return new elements.Element();
            },
        },
    };

    vm.runInNewContext(readVisualizationFile('bubble_sort.js'), context);
    return context;
}
