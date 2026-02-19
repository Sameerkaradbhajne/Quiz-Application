# 🚀 QuizMode - Interactive Quiz Application

![QuizMode Preview](https://via.placeholder.com/1200x600/0B0E14/A855F7?text=QuizMode+App+Preview)

> A premium, dark-themed quiz experience built with **React**, **Tailwind CSS v4**, and **Framer Motion**.

## ✨ Features

- **🎨 Modern Aesthetic**: Deep dark theme with neon accents, glassmorphism cards, and smooth gradients.
- **⚡ Super Fast**: Powered by Vite and optimized for performance.
- **🎬 Fluid Animations**: Seamless page transitions, hover glow effects, and animated progress bars using Framer Motion.
- **📱 Fully Responsive**: Looks stunning on mobile, tablet, and desktop.
- **🧠 Dynamic Quiz Engine**:
  - Real-time progress tracking.
  - Interactive selection states.
  - Score summary and detailed review system.

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

Ensure you have Node.js installed on your machine.

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/Sameerkaradbhajne/Quiz-Application.git
    cd Quiz-Application
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Start the development server**

    ```bash
    npm run dev
    ```

4.  **Open your browser**
    Navigate to `http://localhost:5173` to view the app.

## 📂 Project Structure

```
src/
├── components/       # UI Components
│   ├── Header.jsx    # Top navigation & stats
│   ├── Landing.jsx   # Hero section
│   ├── Quiz.jsx      # Main quiz game logic
│   ├── QuestionCard.jsx # Individual question display
│   └── Results.jsx   # Score & review screen
├── hooks/
│   └── useQuiz.js    # Game state management (Custom Hook)
├── data/
│   └── questions.js  # Question dataset
├── App.jsx           # Main application layout
├── index.css         # Global styles & Tailwind config
└── main.jsx          # Entry point
```

## 🎨 Customization

You can easily customize the theme in `src/index.css`:

```css
@theme {
  --color-background: #0b0e14;
  --color-primary: #a855f7; /* Change your primary color */
  --color-secondary: #06b6d4;
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/Sameerkaradbhajne">Sameer</a>
</p>
