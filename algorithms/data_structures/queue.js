// =====================================================================
// Queue — FIFO (First In, First Out)
// ---------------------------------------------------------------------
// Operations:
//   enqueue(x) — O(1)
//   dequeue()  — O(1)
//   peek()     — O(1)
//
// An array implementation with shift makes dequeue O(n). This implementation
// uses an index pointer for amortized O(1) dequeue.
// Applications: BFS, task queues, scheduling, and the event loop.
// =====================================================================

class Queue {
    constructor() {
        this.items = [];
        this.head = 0; // Index of the queue's first item.
    }

    enqueue(item) {
        this.items.push(item);
    }

    dequeue() {
        if (this.isEmpty()) return undefined;
        const item = this.items[this.head];
        this.items[this.head] = undefined; // Release the reference for garbage collection.
        this.head++;

        // Periodically compact the array so it does not grow without bound.
        if (this.head > 50 && this.head * 2 > this.items.length) {
            this.items = this.items.slice(this.head);
            this.head = 0;
        }

        return item;
    }

    peek() {
        return this.items[this.head];
    }

    isEmpty() {
        return this.head >= this.items.length;
    }

    size() {
        return this.items.length - this.head;
    }
}

// --- Circular Queue (ring buffer) — fixed capacity, no array recreation ---
class CircularQueue {
    constructor(capacity) {
        this.buffer = new Array(capacity);
        this.capacity = capacity;
        this.head = 0;
        this.tail = 0;
        this.count = 0;
    }

    enqueue(item) {
        if (this.count === this.capacity) throw new Error('Queue full');
        this.buffer[this.tail] = item;
        this.tail = (this.tail + 1) % this.capacity;
        this.count++;
    }

    dequeue() {
        if (this.count === 0) return undefined;
        const item = this.buffer[this.head];
        this.buffer[this.head] = undefined;
        this.head = (this.head + 1) % this.capacity;
        this.count--;
        return item;
    }
}

const q = new Queue();
q.enqueue('a');
q.enqueue('b');
q.enqueue('c');
console.log(q.dequeue()); // 'a'
console.log(q.peek()); // 'b'

module.exports = { Queue, CircularQueue };
