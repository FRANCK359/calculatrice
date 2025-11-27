const historique = [];

function verifyNumbers(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Les deux paramètres doivent être des nombres");
  }
}

function verifyNumber(x) {
  if (x === null || typeof x !== "number") {
    throw new Error("Le paramètre doit être un nombre non nul");
  }
}
function add(a, b) {
  verifyNumbers(a, b);
  const result = a + b;
  historique.push(`${a} + ${b} = ${result}`);
  return result;
}

function subtract(a, b) {
  verifyNumbers(a, b);
  const result = a - b;
  historique.push(`${a} - ${b} = ${result}`);
  return result;
}

function multiply(a, b) {
  verifyNumbers(a, b);
  const result = a * b;
  historique.push(`${a} × ${b} = ${result}`);
  return result;
}

function divide(a, b) {
  verifyNumbers(a, b);
  if (b === 0) {
    throw new Error("Division par zéro impossible");
  }
  const result = a / b;
  historique.push(`${a} ÷ ${b} = ${result}`);
  return result;
}

function sqrt(x) {
  verifyNumber(x);
  if (x < 0) {
    throw new Error("Impossible de calculer la racine carrée d'un nombre négatif");
  }
  const result = Math.sqrt(x);
  historique.push(`√${x} = ${result}`);
  return result;
}

function puissance(base, exponent) {
  verifyNumbers(base, exponent);
  const result = Math.pow(base, exponent);
  historique.push(`${base} ^ ${exponent} = ${result}`);
  return result;
}

function getHistorique() {
  return [...historique];
}

function clearHistorique() {
  historique.length = 0;
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  sqrt,
  puissance,
  getHistorique,
  clearHistorique
};
