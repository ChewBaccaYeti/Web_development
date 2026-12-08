const consoleLog = jest.spyOn(console, 'log').mockImplementation(() => {});
const { BST } = require('../../data_structures/binary_tree');
const { LinkedList } = require('../../data_structures/linked_list');
consoleLog.mockRestore();

describe('Binary Search Tree', () => {
    test('inorder returns sorted values and ignores duplicates', () => {
        const tree = new BST();
        [5, 3, 7, 3, 4].forEach(value => tree.insert(value));

        expect(tree.inorder()).toEqual([3, 4, 5, 7]);
    });

    test('delete removes a node with two children', () => {
        const tree = new BST();
        [5, 3, 7, 1, 4, 6, 8].forEach(value => tree.insert(value));

        tree.delete(5);

        expect(tree.inorder()).toEqual([1, 3, 4, 6, 7, 8]);
        expect(tree.search(5)).toBe(false);
    });

    test('levelOrder visits nodes one level at a time', () => {
        const tree = new BST();
        [5, 3, 7, 1, 4].forEach(value => tree.insert(value));

        expect(tree.levelOrder()).toEqual([5, 3, 7, 1, 4]);
    });
});

describe('Singly Linked List', () => {
    test('prepend, append, and insertAt preserve node order', () => {
        const list = new LinkedList();
        list.append(2);
        list.prepend(1);
        list.insertAt(2, 3);

        expect(list.toArray()).toEqual([1, 2, 3]);
        expect(list.length).toBe(3);
    });

    test('removeAt returns the removed value and updates length', () => {
        const list = new LinkedList();
        [1, 2, 3].forEach(value => list.append(value));

        expect(list.removeAt(1)).toBe(2);
        expect(list.toArray()).toEqual([1, 3]);
        expect(list.length).toBe(2);
    });

    test('reverse changes links in place', () => {
        const list = new LinkedList();
        [1, 2, 3].forEach(value => list.append(value));

        list.reverse();

        expect(list.toArray()).toEqual([3, 2, 1]);
    });

    test('insertAt rejects an index outside the list', () => {
        const list = new LinkedList();

        expect(() => list.insertAt(1, 'value')).toThrow(RangeError);
    });
});
