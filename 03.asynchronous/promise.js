import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (error) {
      if (error) {
        reject(error);
        return;
      }

      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
};

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, row) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(row);
    });
  });
}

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
    return run("DROP TABLE books");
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
