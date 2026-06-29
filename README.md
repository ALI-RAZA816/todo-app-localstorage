# 📝 To-Do App with LocalStorage

A simple, fast, and clean **To-Do List application** built with **React + Vite**. Tasks are automatically saved to your browser's `localStorage`, so your list persists even after you close or refresh the page — no backend or database required.

## Screenshots

<p align="center">
  <img src="./todo_list_app_screenshop1.PNG" alt="To-Do App Screenshot 1" width="45%" />
  <img src="./todo_list_app_screenshop2.PNG" alt="To-Do App Screenshot 2" width="45%" />
</p>

## ✨ Features

- ➕ **Add** new tasks
- ✏️ **Edit** existing tasks
- ❌ **Delete** tasks
- ✅ **Mark tasks as complete** using a checkbox
- 🔍 **Filter tasks** — All / Active / Completed
- 📊 **Total task counter**
- 💾 **Persistent storage** — tasks are saved in the browser's `localStorage`, so nothing is lost on refresh
- ⚡ Built with **Vite** for a fast dev/build experience

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI library |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [react-icons](https://react-icons.github.io/react-icons/) | Icons (edit / delete) |
| Browser `localStorage` | Client-side data persistence |
| [ESLint](https://eslint.org/) | Code linting |

## 📁 Project Structure

```
todo-app-localstorage/
├── public/
│   └── images.jpg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── Empty.jsx           # Empty state ("No ToDos Yet")
│   │   ├── FilterButtons.jsx   # All / Active / Completed filters
│   │   ├── TodoForm.jsx        # Input form for adding/updating a task
│   │   ├── TodoItem.jsx        # Renders the list of tasks
│   │   └── Total.jsx           # Displays total task count
│   ├── App.jsx                 # Main app logic & state management
│   ├── App.css                 # Styles
│   └── main.jsx                # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes bundled with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ALI-RAZA816/todo-app-localstorage.git
   cd todo-app-localstorage
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Then open the local URL shown in your terminal (usually `http://localhost:5173`).

### Other available scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the app for production into the `dist/` folder |
| `npm run preview` | Locally previews the production build |
| `npm run lint` | Runs ESLint to check code quality |

## 🧠 How It Works

- When the app loads, it reads any previously saved tasks from `localStorage` (key: `lists`).
- Every time the task list changes (add, edit, delete, complete), the updated list is saved back to `localStorage` automatically via a `useEffect` hook.
- The **Filter Buttons** let you view **All**, only **Active**, or only **Completed** tasks without losing the underlying data.
- The **Total** component shows how many tasks currently exist in the list.

## 🗺️ Roadmap / Possible Improvements

- [ ] Add due dates / reminders
- [ ] Add drag-and-drop reordering
- [ ] Add dark mode toggle
- [ ] Add task categories/tags
- [ ] Sync data across devices with a backend

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available for personal or educational use.

## 👤 Author

**Ali Raza**
GitHub: [@ALI-RAZA816](https://github.com/ALI-RAZA816)