# Calculator Game 🧮🎮

A modern **React + Vite** application that combines a **basic calculator** and an **interactive math game**.  
Users can perform arithmetic calculations and play a fun math challenge to improve their calculation skills while earning points.

---

## Aim

To implement a ReactJS application that provides a calculator for arithmetic operations and a math game that generates random mathematical questions, evaluates user answers, and displays scores interactively.

---

## Features

- Perform basic arithmetic operations (+, −, ×, ÷)
- Clean and responsive calculator UI
- Interactive math challenge game
- Randomly generated math questions
- Real-time score and streak tracking
- Instant feedback for correct and wrong answers
- Built using React Hooks and Tailwind CSS

---

## Project Structure
```
CALCULATOR-GAME
│
├── node_modules/
├── public/
├── src/
│ ├── assets/
│ ├── components/
│ │ ├── Calculator.jsx
│ │ └── MathGame.jsx
│ ├── App.css
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## List of Files and Their Purpose

| File Name | Purpose |
|---------|--------|
| `index.html` | Main HTML file that loads the React application |
| `main.jsx` | Entry point of the React app |
| `App.jsx` | Root component that renders Calculator and MathGame |
| `Calculator.jsx` | Implements calculator UI and calculation logic |
| `MathGame.jsx` | Implements math challenge game logic and scoring |
| `App.css` | Styles for the App component |
| `index.css` | Global styles and Tailwind CSS base |
| `tailwind.config.js` | Tailwind CSS configuration |
| `postcss.config.js` | PostCSS configuration |
| `vite.config.js` | Vite build configuration |
| `package.json` | Project dependencies and scripts |
| `package-lock.json` | Dependency lock file |
| `.gitignore` | Files and folders ignored by Git |
| `README.md` | Project documentation |

---

## Concepts Used in the Application

| Concept Name | General Purpose | Code File |
|------------|----------------|-----------|
| HTML | Provides structure for the application | index.html |
| CSS | Styling and layout | App.css, index.css |
| Tailwind CSS | Utility-based styling | Calculator.jsx, MathGame.jsx |
| JavaScript (ES6) | Application logic | Calculator.jsx, MathGame.jsx |
| React | Component-based UI | App.jsx |
| JSX | HTML-like syntax in JavaScript | All `.jsx` files |
| React Hooks (`useState`) | State management | Calculator.jsx, MathGame.jsx |
| React Hooks (`useEffect`) | Component lifecycle handling | MathGame.jsx |
| Event Handling | Button clicks and keyboard input | Calculator.jsx, MathGame.jsx |
| Conditional Rendering | Display feedback and score | MathGame.jsx |
| Vite | Fast development and build tool | vite.config.js |

---

## How It Works

### Calculator
1. User presses number and operator buttons
2. Input is displayed dynamically
3. Expression is evaluated when `=` is clicked
4. Result or error is displayed instantly

### Math Game
1. Random math question is generated
2. User enters an answer
3. Application checks the answer
4. Score and streak are updated in real time

---

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally:

### 1️⃣ Install dependencies
```bash
npm install
```
### 2️⃣ Start the development server
```bash
npm run dev
```
---
## Tools & Technologies
- ReactJS

- Vite

- JavaScript (ES6)

- Tailwind CSS

- HTML5

- CSS3

---

## 👩‍💻 Author
GEETHIKA G NAIR<br>
This project demonstrates a calculator and an interactive math game using ReactJS, focusing on user interaction, state management, and dynamic UI updates.