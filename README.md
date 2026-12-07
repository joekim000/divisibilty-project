# Divisibility Rules Interactive Checker (1–10)

An interactive web application that demonstrates step-by-step divisibility rules for whole numbers from 1 to 10. Users can enter their own dividend—positive or negative—or generate a random number up to 10,000 to see how each rule breaks down the digits and tests for divisibility.

## Features

- **Step-by-Step Explanations**: Displays clear, line-by-line breakdowns showing how each divisibility rule works rather than just giving a yes/no answer.
- **Custom or Random Dividends**: Test any number you type in yourself or click the random button to generate a positive integer up to 10,000.
- **Negative Number Support**: Automatically handles negative inputs using absolute value logic before splitting the digits.
- **Base-10 Digit Extraction**: Breaks multi-digit numbers down into individual digits using arithmetic modulo and division loops.
- **Multi-Page Navigation**: Dedicated pages for each divisibility rule from 1 through 10.

## Built With

- Semantic HTML5
- CSS3 (Navigation bar and layout styling)
- Vanilla JavaScript (DOM manipulation and number theory logic)

## How to Run Locally

1. Clone or download this repository.
2. Open `index.html` in your browser (or launch with VS Code Live Server).
3. Select a divisibility rule from the navigation menu, enter a dividend or click **Use a Random Dividend**, and view the step-by-step output.

## Challenges & Bug Fixes

- **Negative Dividend Edge Case**: Negative inputs initially broke the base-10 digit extraction loop. Wrapping the input in `Math.abs()` before splitting digits allowed both positive and negative dividends to work cleanly.
- **Form Validation Conflict with Random Button**: Clicking the random dividend button initially triggered browser validation errors when the input box was empty. Setting `type="button"` and using `form.requestSubmit()` populated the input first and ran the test smoothly.
- **Duplicate Event Listener Conflicts**: Reusing a full page script on composite rule pages (such as 6) risked firing duplicate form submit listeners. Moving pure math checks into a separate `helpers.js` file kept the logic reusable without triggering duplicate DOM events.

## Reflections

- **Splitting the number into it's individual digits** Instead of taking a last-digit shortcut for rules 2, 5, and 10, I built a consistent base-10 digit-extraction loop (% 10 and Math.floor) from the start so the exact same structure scales to multi-digit rules like 3, 7, and 9.

- **Deciding on a good UI** Focused on printing step-by-step explanations rather than a plain true/false output so the app actually teaches the math behind each rule.

-**Implement helper functions** Next time, I would plan shared helper files from day one rather than refactoring individual page scripts midway through.
