# Actodo — To-Do List & Activity Manager

A clean, responsive To-Do List web application built with **React**, **React Router**, and **Tailwind CSS**, featuring user authentication flows (Sign Up & Login) and an interactive daily activity dashboard.

🔗 **Live Demo:** [https://to-do-list-pi-seven-98.vercel.app/](https://to-do-list-pi-seven-98.vercel.app/)  
💻 **Repository:** [https://github.com/Tamilvanan260/To-Do-List](https://github.com/Tamilvanan260/To-Do-List)

---

## ✨ Features

- **User Authentication Flow:** Sign Up and Login pages with client-side validation and route navigation using `react-router-dom`.
- **Personalized Dashboard:** Greets the logged-in user and displays overview cards alongside the activity manager.
- **Task Management:** Add new daily activities, view the current list (with empty-state handling), and delete completed or unwanted tasks.
- **Responsive Design:** Styled with Tailwind CSS utility classes and Font Awesome icons for a clean layout across screen sizes.

---

## 🛠️ Tech Stack

- **Frontend:** React, React Router DOM
- **Styling:** Tailwind CSS
- **Icons:** Font Awesome
- **Deployment:** Vercel

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── Card.jsx
│   ├── Header.jsx
│   ├── ToDo Form.jsx
│   ├── ToDoContainer.jsx
│   ├── TodoList.jsx
│   └── Todoitem.jsx
├── pages/
│   ├── landing.jsx
│   ├── login.jsx
│   └── signup.jsx
├── App.js
├── index.css
└── index.js
```

---

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/Tamilvanan260/To-Do-List.git
   cd To-Do-List
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm start
   ```

4. **Build for production**
   ```bash
   npm run build
   ```