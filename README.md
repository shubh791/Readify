# 📚 Readify – Personal Reading Tracker

Readify is a modern, full-stack reading dashboard that helps users track books, manage personal notes, and visualize reading habits — all in a clean, responsive interface.

This project is built to demonstrate real-world backend + frontend integration using Node.js, Express, PostgreSQL, and EJS.

---

## 🚀 Features

### 📖 Book Management
- Add books by title
- Auto-fetch author & cover image using Open Library API
- Edit ratings and personal notes
- Delete books easily

### ⭐ Ratings & Notes
- Interactive star rating system
- Visual star display inside book cards
- Personal notes for each book
- Dedicated **Read Notes** page (focused view)

### 📊 Reading Statistics
- Total books read
- Average rating
- Last visit timestamp
- Total reading time tracking

### 🔍 Search & Sort
- Search books by title or author
- Sort by:
  - Newest
  - Highest Rating
  - Lowest Rating

### 🎨 UI & UX
- Modern blue dashboard design
- Card-based layout
- Clean spacing & smooth interactions
- Fully responsive for all devices

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3 (Custom, Responsive)
- EJS (Templating)

### Backend
- Node.js
- Express.js

### Database
- PostgreSQL

### API
- Open Library API (book covers & author info)

---

## 📂 Project Structure

# 📚 Readify – Personal Reading Tracker

Readify is a modern, full-stack reading dashboard that helps users track books, manage personal notes, and visualize reading habits — all in a clean, responsive interface.

This project is built to demonstrate real-world backend + frontend integration using Node.js, Express, PostgreSQL, and EJS.

---

## 🚀 Features

### 📖 Book Management
- Add books by title
- Auto-fetch author & cover image using Open Library API
- Edit ratings and personal notes
- Delete books easily

### ⭐ Ratings & Notes
- Interactive star rating system
- Visual star display inside book cards
- Personal notes for each book
- Dedicated **Read Notes** page (focused view)

### 📊 Reading Statistics
- Total books read
- Average rating
- Last visit timestamp
- Total reading time tracking

### 🔍 Search & Sort
- Search books by title or author
- Sort by:
  - Newest
  - Highest Rating
  - Lowest Rating

### 🎨 UI & UX
- Modern blue dashboard design
- Card-based layout
- Clean spacing & smooth interactions
- Fully responsive for all devices

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3 (Custom, Responsive)
- EJS (Templating)

### Backend
- Node.js
- Express.js

### Database
- PostgreSQL

### API
- Open Library API (book covers & author info)

---

## 📂 Project Structure

reading-dashboard/
│
├── public/
│ └── css/
│ └── style.css
│
├── views/
│ ├── index.ejs
│ ├── read.ejs
│ └── partials/
│ ├── header.ejs
│ └── footer.ejs
│
├── index.js
├── package.json
└── README.md


---

## ⚙️ Setup & Installation

### 1️⃣ Clone the Repository
git clone https://github.com/shubh791/Readify.git
cd readify


### 2️⃣ Install Dependencies

npm install


### 3️⃣ Setup PostgreSQL Database

Create database:

CREATE DATABASE book_notes;

create table;
CREATE TABLE books (
id SERIAL PRIMARY KEY,
title TEXT,
author TEXT,
cover_id TEXT,
rating INT,
notes TEXT,
read_date DATE,
reading_time INT DEFAULT 0,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


### 4️⃣ Configure Database (index.js)
const db = new pg.Client({
user: "postgres",
host: "localhost",
database: "book_notes",
password: "your_password",
port: 5432,
});


### 5️⃣ Run the App
nodemon index.js

open in browser:
http://localhost:3000


---

## 📱 Responsive Design

- Desktop – Grid layout
- Tablet – Two-column layout
- Mobile – Single column, touch-friendly
- No overflow or broken UI

---

## 🎯 Future Enhancements

- User authentication (login / signup)
- Reading goals & streaks
- Dark mode
- Book categories & tags
- Export reading history

---

## 👨‍💻 Author

**Shubham Panghal**  
Full-Stack Developer in Progress  

Built with ❤️ to practice real-world backend & frontend development.

---

## ⭐ Support

If you like this project:
- Star the repository
- Fork it
- Use it as a learning reference

