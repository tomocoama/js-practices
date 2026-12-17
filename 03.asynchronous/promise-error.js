import { db, run, get } from "./db-promises.js";

run(`
  CREATE TABLE books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL UNIQUE
  )
`).then(() => {
  console.log("books テーブルを作成しました");
  return run("INSERT INTO books (title) VALUES (?)", ["JavaScript入門"]);
  })
  .then(({ lastID }) => {
    console.log(`追加したレコードのID: ${lastID}`);
    return get("SELECT id, title FROM books WHERE id = ?", [lastID]);
  })
  .then((row) => {
    console.log("取得したレコード:", row);
    return run("DROP TABLE non_books");
  })
  .then(() => {
    console.log("books テーブルを削除しました");
  })
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    db.close();
  });
