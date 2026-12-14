// Pruebas del comparador. Correr con: node test-matcher.js
const M = require('./matcher.js');
let fallas = 0;
function caso(nombre, esperado, obtenido) {
  const ok = esperado === obtenido;
  if (!ok) fallas++;
  console.log(`${ok ? 'OK  ' : 'FALLA'} ${nombre}`);
}
const s = 'I left a comment on your pull request.';
const leave = ['leave', 'leaves', 'left', 'leaving'];

caso('frase exacta', true, M.evaluar(s, 'I left a comment on your pull request', leave).aprobada);
caso('mayúsculas y puntuación distintas', true, M.evaluar(s, 'i LEFT a comment, on your pull-request!', leave).aprobada);
caso('falta 1 de 8 palabras (87%)', true, M.evaluar(s, 'I left comment on your pull request', leave).aprobada);
caso('faltan 3 de 8 palabras (62%)', false, M.evaluar(s, 'I left a comment', leave).aprobada);
caso('sin la palabra clave', false, M.evaluar(s, 'I put a comment on your pull request', leave).aprobada);
caso('nada dicho', false, M.evaluar(s, '', leave).aprobada);
caso('contracciones', true, M.evaluar("We don't deploy on Saturday because no one is online.", 'we dont deploy on saturday because no one is online', ['Saturday']).aprobada);
caso('número como dígito', true, M.evaluar('The team is in room 3 for the sprint review.', 'the team is in room three for the sprint review', ['room']).aprobada);
caso('plural del sustantivo clave', true, M.evaluar('Customers can now track their orders in the app.', 'customers can now track their orders in the app', ['customer']).aprobada);
caso('expresión de dos palabras', true, M.evaluar('Thank you for your help with the database.', 'thank you for your help with the database', ['thank you']).aprobada);
caso('forma "was / were"', true, M.evaluar('The prototypes were ready before the client meeting.', 'the prototypes were ready before the client meeting', ['be', 'is', 'was / were', 'been', 'being']).aprobada);
caso('elige la mejor alternativa', true, M.evaluarAlternativas(s, ['I lift a comment', 'I left a comment on your pull request'], leave).aprobada);

console.log(fallas ? `\n${fallas} prueba(s) fallaron` : '\nTodas las pruebas pasaron');
process.exit(fallas ? 1 : 0);
