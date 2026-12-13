# Visualization Navigation: Short Design

## Goal

Make the BST, Linked List, and sorting visualizations available from the left
navigation. This is a learning project: the new Bubble Sort visualization should
leave its core pass loop for the learner to implement.

## Approaches

-   One page per algorithm: isolates code but makes switching harder.
-   Sections on one page with side navigation: builds on the current structure
    and stays easy to extend. Selected.
-   A full SPA architecture: unnecessary for static HTML, CSS, and JavaScript
    files.

## Design

Keep sections in the existing `index.html`; the side navigation shows one
section at a time and marks the active item. A narrow-screen layout keeps
navigation accessible. Bubble Sort gets its own controls, canvas, status, and
hints. The visual starter is provided; comparing and swapping values remain a
practice exercise.

## Constraints

No new dependencies. Keep D3 and the existing learning comments. Preserve BST
and Linked List logic. Add tests when requested.
