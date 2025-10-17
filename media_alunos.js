"use strict";

var alunos = [{
  nome: 'José',
  nota: 8
}, {
  nome: 'Maria',
  nota: 5
}, {
  nome: 'João',
  nota: 7
}, {
  nome: 'Josiane',
  nota: 9
}, {
  nome: 'Mario',
  nota: 4
}];
function getAlunosAprovados(alunos) {
  return alunos.filter(function (aluno) {
    return aluno.nota >= 6;
  });
}
var aprovados = getAlunosAprovados(alunos);
console.log(aprovados);