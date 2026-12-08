import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");
db.run(
  `CREATE TABLE books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL UNIQUE
    )`,
  () => {
    console.log("books テーブルを作成しました");

    db.run("INSERT INTO books (title) VALUES (?)", [null], (error) => {
      console.error(error.message);

      db.get("SELECT id, title FROM book WHERE id = ?", [1], (error) => {
        console.error(error.message);

        db.run("DROP TABLE books", () => {
          console.log("books テーブルを削除しました");
          db.close();
        });
      });
    });
  },
);
