# Code2Work – To-Do Manager

## 1. Project Description

**To-Do Manager** is a task management web application developed as part of the ETNA frontend development project.

The application was created for **Code2Work**, a startup that aims to help students and work-study employees organize their daily tasks, projects, and learning activities.

The main goal of this project is to provide a simple, intuitive, and responsive interface that allows users to manage their tasks efficiently.

Users can create tasks, view their task list, update task statuses, edit task titles, and delete tasks.

The application also uses the browser's localStorage to save tasks locally and keep them available after refreshing the page.

## 2. Features

### Required Features

- **Create Tasks:** Add new tasks using a form.
- **Display Tasks:** View all tasks with their titles and statuses.
- **Delete Tasks:** Remove tasks from the list.
- **Update Status:** Change a task's status between:
  - To do
  - In progress
  - Done
- **Persistent Storage:** Save tasks automatically using localStorage.
- **Header and Footer:** Provide a consistent application layout.

### Additional Features

- **Edit Tasks:** Modify an existing task's title.
- **Filter Tasks:** Display tasks according to their status:
  - All
  - To do
  - In progress
  - Done
- **Dark Mode:** Switch between light and dark themes.
- **Form Validation:** Prevent empty task titles and display error messages.
- **Responsive Design:** Provide a clear interface on different screen sizes.
- **Accessibility:** Use accessible labels and ARIA attributes.

## 3. Technologies Used

The project was developed using the following technologies:

| Technology | Description |
|---|---|
| Vue.js 3 | JavaScript framework for building user interfaces |
| TypeScript | Provides static typing and better code reliability |
| Vite | Development server and build tool |
| HTML5 | Application structure |
| Tailwind CSS | Utility-first CSS framework for styling |
| localStorage | Browser-based local data storage |
| ESLint | Code quality and error checking |
| Prettier | Automatic code formatting |
| Git | Version control |

### Vue.js Concepts

This project uses several Vue.js concepts:

- `ref()` – Creates reactive references.
- `reactive()` – Creates reactive objects.
- `computed()` – Calculates reactive values.
- `watch()` – Observes changes in reactive data.
- `v-model` – Synchronizes form inputs with data.
- `v-for` – Iterates over task lists.
- `v-if` – Conditionally displays elements.
- Components – Organizes the application into reusable parts.
- Props and Emits – Allow communication between components.

### TypeScript

The application uses TypeScript interfaces and enums to ensure consistent data structures.

Example:

```typescript
export enum Status {
  TODO = 'to do',
  IN_PROGRESS = 'in progress',
  DONE = 'done'
}

export interface Task {
  id: number | string
  title: string
  status: Status
}
```

## 4. Project Structure

The project follows a modular Vue.js architecture.

```text
to-do-manager/
│
├── public/
│   └── favicon.ico
│
├── src/
│   ├── components/
│   │   ├── Header.vue
│   │   ├── Footer.vue
│   │   ├── TaskForm.vue
│   │   ├── TaskList.vue
│   │   └── TaskItem.vue
│   │
│   ├── composables/
│   │   ├── useTasks.ts
│   │   └── useDarkMode.ts
│   │
│   ├── types/
│   │   └── task.ts
│   │
│   ├── App.vue
│   └── main.ts
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

### Main Components

| File | Responsibility |
|---|---|
| `App.vue` | Main application component |
| `Header.vue` | Displays the application header and theme button |
| `Footer.vue` | Displays the application footer |
| `TaskForm.vue` | Handles task creation and editing |
| `TaskList.vue` | Displays and filters the task list |
| `TaskItem.vue` | Displays an individual task and its actions |
| `useTasks.ts` | Manages tasks and localStorage persistence |
| `useDarkMode.ts` | Manages the light and dark themes |
| `task.ts` | Defines the Task interface and Status enum |

## 5. Installation

### Prerequisites

Before installing the project, make sure you have the following tools installed:

- Node.js
- npm
- Git

### Clone the Repository

Clone the project repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd to-do-manager
```

### Install Dependencies

Install all required dependencies:

```bash
npm install
```

## 6. Run the Project

Start the development server:

```bash
npm run dev
```

Once the server has started, open the local URL displayed in your terminal.

By default, Vite usually provides:

```text
http://localhost:5173
```

The application will be available in your web browser.

## 7. Build for Production

To generate an optimized production version of the application, run:

```bash
npm run build
```

The generated files will be available in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## 8. Data Persistence

The application uses the browser's **localStorage** to store tasks.

No external API or database is required.

Tasks are saved locally whenever they are created, updated, or deleted.

When the application is opened again or the page is refreshed, previously saved tasks are retrieved from localStorage.

This ensures data persistence without requiring a backend server.

## 9. Code Quality

The project uses ESLint and Prettier to maintain clean, consistent, and readable code.

To check the code with ESLint:

```bash
npm run lint
```

To format the project with Prettier, if the corresponding script is configured:

```bash
npx prettier --write .
```

## 10. Author

**Author:** [Your Name]

**School:** ETNA

**Project:** Code2Work – To-Do Manager

**Module:** Vue.js 3 & TypeScript

**Environment:** Debian Linux

**Duration:** 3.5 days

**Project Type:** Individual Project

---

*Developed as part of the ETNA frontend development curriculum.*