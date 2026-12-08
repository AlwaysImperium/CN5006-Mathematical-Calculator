# CN5006 – Mathematical Function Calculator (Week 11)

## Project Overview

This project was developed as part of the CN5006 Web and Mobile Development module at the University of East London.

The objective was to create an interactive mathematical calculator capable of performing four basic arithmetic operations: addition, subtraction, multiplication and division.

The calculator was developed using React, JavaScript, HTML and CSS, with Vite providing the frontend development environment.

This task forms part of the CN5006 portfolio assessment and is assessed separately for 10 marks.

## Technologies Used

- **React:** Component-based user interface and state management.
- **JavaScript:** Mathematical operations, input processing and application logic.
- **HTML/JSX:** Structure of the calculator interface.
- **CSS:** Responsive styling and visual presentation.
- **Vite:** Frontend development server and build tooling.
- **Visual Studio Code:** Development environment.
- **Git and GitHub:** Version control and source code management.

## Calculator Functionality

The application includes buttons for digits 0–9, the four mathematical operators, an equals button and a clear button.

| Function | Operator | Example | Result |
|---|---|---|---|
| Addition | `+` | 25 + 17 | 42 |
| Subtraction | `-` | 50 - 18 | 32 |
| Multiplication | `*` | 12 × 8 | 96 |
| Division | `/` | 100 ÷ 4 | 25 |

The user enters the first number, selects an operator, enters the second number and presses the equals button to display the result.

The application also displays the calculation history above the final result.

## Implementation

### React State Management

The calculator uses React's `useState` hook to manage its state, including:

- The current numerical display.
- The first number entered by the user.
- The selected mathematical operator.
- Whether the application is waiting for a second number.
- The calculation history.

### Mathematical Operations

The `calculate()` function uses a JavaScript `switch` statement to select the appropriate mathematical operation.

The application supports addition, subtraction, multiplication and division.

### User Input

The `inputNumber()` function processes digit button presses and updates the display.

The `chooseOperator()` function records the selected operator and prepares the calculator for the second number.

The `handleEquals()` function performs the calculation and displays the result.

### Clear Function

The `clearCalculator()` function resets the calculator's state, allowing the user to begin a new calculation.

### Error Handling

The calculator checks for division by zero.

When a user attempts to divide by zero, the application displays an error message rather than an invalid numerical result.

## User Interface Design

The calculator uses a dark-themed interface with a centred layout.

The interface includes:

- A numerical display with calculation history.
- A four-column grid containing the digit and operator buttons.
- Blue mathematical operator buttons.
- A highlighted equals button.
- A red clear button.
- Responsive styling for different screen sizes.

The design aims to provide a clear and consistent user experience.

## Testing and Results

Six functional tests were completed to verify the calculator's behaviour.

| Test | Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| Addition | 25 + 17 | 42 | 42 | Pass |
| Subtraction | 50 - 18 | 32 | 32 | Pass |
| Multiplication | 12 * 8 | 96 | 96 | Pass |
| Division | 100 / 4 | 25 | 25 | Pass |
| Division by Zero | 10 / 0 | Error | Error | Pass |
| Reset and Recovery | 8 + 2 | 10 | 10 | Pass |

All six tests passed.

Screenshots of the calculation results were captured as evidence for the CN5006 portfolio.

## Running the Application

### Requirements

- Node.js
- npm
- A modern web browser

### Installation

1. Clone the repository:

   `git clone https://github.com/AlwaysImperium/CN5006-Mathematical-Calculator.git`

2. Navigate to the project directory:

   `cd CN5006-Mathematical-Calculator`

3. Install the required dependencies:

   `npm install`

4. Start the development server:

   `npm run dev`

5. Open the local address displayed in the terminal, normally:

   `http://localhost:5173/`

## Learning Outcomes

Through completing this project, I gained practical experience in:

- Creating an interactive React application.
- Using JavaScript functions to perform mathematical calculations.
- Managing component state with React hooks.
- Handling user input through event handlers.
- Using conditional logic and switch statements.
- Implementing error handling.
- Designing responsive interfaces with CSS.
- Testing and debugging application functionality.
- Using Git and GitHub to manage source code.

## Conclusion

The Mathematical Function Calculator successfully implements all four arithmetic operations specified in the assessment requirements.

The application allows users to enter two numbers, select a mathematical operator and display the correct result.

Additional features, including calculation history, a clear function and division-by-zero error handling, improve usability and reliability.

The project demonstrates practical understanding of React components, JavaScript functions, state management, user interaction and frontend development.

