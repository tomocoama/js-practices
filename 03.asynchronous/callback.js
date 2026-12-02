import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

db.run(
  `CREATE TABLE books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL UNIQUE
  )`,
  () => {
    console.log("books テーブルを作成しました");
    
    db.run(
      "INSERT INTO books (title) VALUES (?)",
      ["JavaScript入門"],
      function () {
        console.log(`追加したレコードのID: ${this.lastID}`);

        db.get(
          "SELECT id, title FROM books WHERE id = ?",
          [this.lastID],
          (_error, row) => {
            console.log("取得したレコード:", row);
            db.run("DROP TABLE books", () => {
              console.log("books テーブルを削除しました");
              db.close();
            });
          },
        );
      },
    );
  },
);
