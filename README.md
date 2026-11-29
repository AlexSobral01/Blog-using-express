# Personal Blog

A web-based blog application built with Node.js and Express, using EJS for server-side page rendering and Sequelize for database communication.

The project allows articles to be organized and published by category, while providing an administrative structure for content management.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express | Framework for building the server and handling routes |
| EJS | Dynamic page rendering |
| Sequelize | ORM for database communication |
| PostgreSQL | Relational database |
| Neon | PostgreSQL database hosting |
| Bootstrap | Interface styling and components |
| TinyMCE | Content editor |
| Express Session | Session management |
| BcryptJS | Password hashing |
| Dotenv | Environment variable management |
| Slugify | Slug generation for articles and categories |

## Features

- Article publishing and display.
- Article organization by categories.
- Homepage displaying the latest articles.
- Individual article pages using slugs.
- Article filtering by category.
- Administrative structure for managing articles, categories, and users.
- Dynamic page rendering using EJS.
- PostgreSQL database integration.
- Content editor powered by TinyMCE.
- User session management.

## Project Structure

```text
personal-blog-express/
├── articles/
│   ├── Article.js
│   └── ArticlesController.js
│
├── categories/
│   ├── Category.js
│   └── CategoriesController.js
│
├── users/
│   ├── user.js
│   └── usersController.js
│
├── database/
│   └── database.js
│
├── public/
│   ├── css/
│   ├── js/
│   └── tinymce/
│
├── views/
│   ├── admin/
│   │   ├── articles/
│   │   ├── categories/
│   │   └── users/
│   │
│   ├── partials/
│   ├── article.ejs
│   └── index.ejs
│
├── index.js
├── package.json
└── vercel.json
```

### Architecture Overview

![HOME](<Captura de tela 2026-11-29 034314.png>)

The project follows a modular structure, separating the responsibilities of each part of the application.

- **Articles:** Contains the structure related to articles and their routes.
<br>

![alt text](<Captura de tela 2026-11-29 033813.png>)

![alt text](<Captura de tela 2026-11-29 034241.png>)
<br>

- **Categories:** Responsible for organizing and managing categories.

![alt text](<Captura de tela 2026-11-29 033910.png>)
![alt text](<Captura de tela 2026-11-29 033936.png>)
<br>

- **Users:** Handles the structure related to users.
- **Database:** Responsible for configuring the database connection.
- **Views:** Contains the EJS templates used for page rendering.
- **Public:** Stores static assets such as CSS, JavaScript, and TinyMCE resources.

## Database

The application uses Sequelize as its ORM, allowing database models and operations to be handled without manually writing every SQL query.

The project currently uses PostgreSQL hosted on Neon.

The database connection is configured through an environment variable, preventing credentials from being stored directly in the source code.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/AlexSobral01/Blog-using-express.git
```

### 2. Navigate to the backend directory

```bash
cd blog-using-express
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` directory:

```env
DATABASE_URL=your_postgresql_connection_string
SESSION_SECRET=your_secret_key
```

Replace the values with the credentials corresponding to your environment.

**Important:** Never share your `.env` file or upload credentials to GitHub.

### 5. Run the application

```bash
npm start
```

By default, the application uses port `8080` in the local environment.

Open:

```text
http://localhost:8080
```

## Deployment

The project is configured for deployment on Vercel.

The application uses the platform's support for Express applications, while the PostgreSQL database remains hosted on Neon.

To configure the deployment:

1. Import the GitHub repository into Vercel.
2. Set `backend` as the Root Directory.
3. Configure the `DATABASE_URL` and `SESSION_SECRET` environment variables for the production environment.
4. Deploy the application.

## Project Purpose

This project was developed as a practical application for exploring backend development with Node.js, modular architecture, relational database integration, server-side rendering, and production deployment.

In addition to serving as a functional blog, it represents a space for learning and experimenting with technologies used in web development.

## Author

**Alex Sobral**

GitHub: [@AlexSobral01](https://github.com/AlexSobral01)

---

Built with Node.js, Express, and a passion for learning.
