# Visualization Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans
> to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for
> tracking.

**Goal:** Add left navigation for current visualizations and a learner-first
Bubble Sort visualization starter.

**Architecture:** Keep all visualizations as sections in the existing static
page. Add a small navigation controller, and place Bubble Sort markup and
starter logic in dedicated files.

**Tech Stack:** HTML, CSS, vanilla JavaScript, existing D3 v7.

**Spec:** `docs/superpowers/specs/2026-12-06-visualization-navigation-design.md`

## Global Constraints

-   No new dependencies.
-   Preserve existing BST and Linked List behavior.
-   Leave Bubble Sort's compare/swap loop for the learner.
-   Add and run tests when requested.
-   Never commit.

## Review Focus

-   Keyboard selection: navigation links must remain usable with keyboard focus.
-   Narrow viewport: sidebar must not hide the visualization controls.
-   Direct hash link: selecting a section must update the URL fragment and
    active link.
-   Hidden section: switching sections must not erase the other algorithm's
    in-memory state.
-   Empty Bubble Sort input: controls must explain the next action without
    throwing.

---

### Task 1: Connect existing sections to the sidebar

**Files:**

-   Modify: `visualization/index.html`
-   Modify: `visualization/styles.css`
-   Create: `visualization/navigation.js`

**Interfaces:**

-   Navigation links use `href="#<section-id>"`.
-   Sections use `.algo-section` and matching `id` attributes.
-   Navigation controller listens for clicks and `hashchange`, toggles section
    visibility and active link state, and supports initial hash selection.

-   [x] Add navigation entries for BST, Linked List, and Sorting.
-   [x] Add controller that displays only the selected section and updates
        active navigation state from click, hash change, and initial URL.
-   [x] Add narrow-screen layout rules that keep navigation and controls usable.
-   [ ] Review HTML structure and navigate between existing visualizations in a
        browser.

### Task 2: Add Bubble Sort learning starter

**Files:**

-   Modify: `visualization/index.html`
-   Modify: `visualization/styles.css`
-   Create: `visualization/bubble_sort.js`

**Interfaces:**

-   Sorting section ID is `bubble-sort`.
-   User input is a comma-separated array of numbers.
-   Render bars from the current array; expose status and a learner prompt.
-   Leave the nested comparison and swap logic as a clearly marked exercise for
    the learner.

-   [x] Add sorting section with input, render/reset controls, canvas, status,
        and a concise prompt describing Bubble Sort's adjacent-pair rule.
-   [x] Add bar rendering and input parsing, with clear handling for empty or
        invalid input.
-   [x] Add a `TODO` exercise for the learner to implement the comparison/swap
        pass and connect it to the UI.
-   [ ] Review the page manually: switch among all entries, load an array, and
        confirm bars and prompts display.
