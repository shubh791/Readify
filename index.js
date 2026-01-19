import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

/* ================= DB SETUP ================= */

const db = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

db.connect()
  .then(() => console.log("Database Connected ✅"))
  .catch((err) => console.log("DB Connection Error ❌", err));

/* ================= MIDDLEWARE ================= */

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.set("view engine", "ejs");

/* ================= HOME ================= */

app.get("/", async (req, res) => {
  const query = req.query.q || "";
  const sort = req.query.sort || "new";

  try {

    let orderBy = "created_at DESC";
    if (sort === "high") orderBy = "rating DESC NULLS LAST";
    if (sort === "low") orderBy = "rating ASC NULLS LAST";

    let booksQuery = `
      SELECT * FROM books
      ${query ? "WHERE title ILIKE $1 OR author ILIKE $1" : ""}
      ORDER BY ${orderBy}
    `;

    const booksResult = query
      ? await db.query(booksQuery, [`%${query}%`])
      : await db.query(booksQuery);

    const statsResult = await db.query(`
      SELECT
        COUNT(*) AS total_books,
        ROUND(AVG(rating), 1) AS avg_rating,
        COALESCE(SUM(reading_time), 0) AS total_reading_seconds
      FROM books
    `);

    const totalSeconds = Number(statsResult.rows[0].total_reading_seconds);
    const totalMinutes = Math.floor(totalSeconds / 60);

    res.render("index", {
      books: booksResult.rows,
      query,
      sort,
      stats: {
        total_books: statsResult.rows[0].total_books,
        avg_rating: statsResult.rows[0].avg_rating || "—",
        last_visit: new Date().toLocaleString(),
        total_reading_time: `${totalMinutes} mins`,
      },
    });

  } catch (err) {

    console.log("HOME ROUTE ERROR:", err);

    res.render("index", {
      books: [],
      query,
      sort,
      stats: {
        total_books: 0,
        avg_rating: "—",
        last_visit: new Date().toLocaleString(),
        total_reading_time: "0 mins",
      },
    });
  }
});

/* ================= READ PAGE ================= */

app.get("/read/:id", async (req, res) => {
  try {

    const result = await db.query(
      "SELECT * FROM books WHERE id = $1",
      [req.params.id]
    );

    if (!result.rows.length) return res.redirect("/");

    res.render("read", { book: result.rows[0] });

  } catch (err) {
    console.log("READ ERROR:", err);
    res.redirect("/");
  }
});

/* ================= SAVE READING TIME ================= */

app.post("/save-time", async (req, res) => {

  const { bookId, seconds } = req.body;

  try {

    await db.query(
      `UPDATE books
       SET reading_time = reading_time + $1
       WHERE id = $2`,
      [seconds, bookId]
    );

    res.sendStatus(200);

  } catch (err) {
    console.log("SAVE TIME ERROR:", err);
    res.sendStatus(500);
  }
});

/* ================= ADD BOOK ================= */

app.post("/add", async (req, res) => {

  const { title, rating, notes, read_date } = req.body;

  try {

    const response = await axios.get(
      "https://openlibrary.org/search.json",
      { params: { q: title, limit: 1 } }
    );

    const book = response.data.docs[0] || {};
    const author = book.author_name?.[0] || "Unknown";
    const cover_id = book.cover_i || null;

    await db.query(
      `INSERT INTO books
       (title, author, cover_id, rating, notes, read_date)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [title, author, cover_id, rating || null, notes || null, read_date || null]
    );

    res.redirect("/");

  } catch (err) {
    console.log("ADD BOOK ERROR:", err);
    res.redirect("/");
  }
});

/* ================= EDIT BOOK ================= */

app.post("/edit", async (req, res) => {

  const { id, rating, notes } = req.body;

  try {

    await db.query(
      `UPDATE books
       SET rating = $1, notes = $2
       WHERE id = $3`,
      [rating || null, notes || null, id]
    );

    res.redirect("/");

  } catch (err) {
    console.log("EDIT ERROR:", err);
    res.redirect("/");
  }
});

/* ================= DELETE BOOK ================= */

app.post("/delete", async (req, res) => {

  try {

    await db.query("DELETE FROM books WHERE id = $1", [req.body.id]);
    res.redirect("/");

  } catch (err) {
    console.log("DELETE ERROR:", err);
    res.redirect("/");
  }
});

/* ================= SERVER ================= */

app.listen(port, () => {
  console.log("Server running on port " + port);
});
