import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('contatos.db');

const runSql = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        sql,
        params,
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    }, (txError) => reject(txError));
  });

const getAllSql = (sql, params = []) =>
  runSql(sql, params).then((result) => result.rows ? result.rows._array : []);

export const initDatabase = () =>
  runSql(`
    CREATE TABLE IF NOT EXISTS missoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      xp INTEGER NOT NULL
    );
  `);

export const saveMission = (titulo, xp) =>
  runSql('INSERT INTO missoes (titulo, xp) VALUES (?, ?);', [titulo, xp]).then(
    (result) => result.insertId
  );

export const listMissions = () =>
  getAllSql('SELECT id, titulo, xp FROM missoes ORDER BY titulo ASC;');

export const updateMission = (id, titulo, xp) =>
  runSql('UPDATE missoes SET titulo = ?, xp = ? WHERE id = ?', [titulo, xp, id]);

export const deleteMission = (id) => runSql('DELETE FROM missoes WHERE id = ?', [id]);