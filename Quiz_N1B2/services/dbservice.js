import * as SQLite from 'expo-sqlite';

// Conexão com o banco
export async function getDbConnection() {
  const cx = await SQLite.openDatabaseAsync('quiz.db');
  return cx;
}

// Criar tabelas
export async function createTables() {
  const queryTemas = `
    CREATE TABLE IF NOT EXISTS temas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL
    )
  `;

  const queryPerguntas = `
    CREATE TABLE IF NOT EXISTS perguntas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      idTema INTEGER NOT NULL,
      texto TEXT NOT NULL,
      altA TEXT NOT NULL,
      altB TEXT NOT NULL,
      altC TEXT NOT NULL,
      altD TEXT NOT NULL,
      respostaCorreta TEXT NOT NULL,
      FOREIGN KEY (idTema) REFERENCES temas(id)
    )
  `;

  let cx = await getDbConnection();
  await cx.execAsync(queryTemas);
  await cx.execAsync(queryPerguntas);
  await cx.closeAsync();
}

//////////////////////
// TEMAS
//////////////////////

export async function adicionaTema(nome) {
  let cx = await getDbConnection();
  let query = 'INSERT INTO temas (nome) VALUES (?);';
  const result = await cx.runAsync(query, [nome]);
  await cx.closeAsync();
  return result.changes === 1;
}

export async function obtemTemas() {
  let cx = await getDbConnection();
  const registros = await cx.getAllAsync('SELECT * FROM temas;');
  await cx.closeAsync();
  return registros;
}

export async function alteraTema(id, nome) {
  let cx = await getDbConnection();
  let query = 'UPDATE temas SET nome = ? WHERE id = ?;';
  const result = await cx.runAsync(query, [nome, id]);
  await cx.closeAsync();
  return result.changes === 1;
}

export async function excluiTema(id) {
  let cx = await getDbConnection();
  let query = 'DELETE FROM temas WHERE id = ?;';
  const result = await cx.runAsync(query, [id]);
  await cx.closeAsync();
  return result.changes === 1;
}

//////////////////////
// PERGUNTAS
//////////////////////

export async function adicionaPergunta(obj) {
  let cx = await getDbConnection();
  let query = `
    INSERT INTO perguntas (idTema, texto, altA, altB, altC, altD, respostaCorreta)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  const result = await cx.runAsync(query, [
    obj.idTema,
    obj.texto,
    obj.altA,
    obj.altB,
    obj.altC,
    obj.altD,
    obj.respostaCorreta,
  ]);
  await cx.closeAsync();
  return result.changes === 1;
}

export async function obtemPerguntasPorTema(idTema) {
  let cx = await getDbConnection();
  const registros = await cx.getAllAsync('SELECT * FROM perguntas WHERE idTema = ?;', [idTema]);
  await cx.closeAsync();
  return registros;
}

export async function alteraPergunta(obj) {
  let cx = await getDbConnection();
  let query = `
    UPDATE perguntas 
    SET texto = ?, altA = ?, altB = ?, altC = ?, altD = ?, respostaCorreta = ?
    WHERE id = ?
  `;
  const result = await cx.runAsync(query, [
    obj.texto,
    obj.altA,
    obj.altB,
    obj.altC,
    obj.altD,
    obj.respostaCorreta,
    obj.id,
  ]);
  await cx.closeAsync();
  return result.changes === 1;
}

export async function excluiPergunta(id) {
  let cx = await getDbConnection();
  let query = 'DELETE FROM perguntas WHERE id = ?;';
  const result = await cx.runAsync(query, [id]);
  await cx.closeAsync();
  return result.changes === 1;
}
