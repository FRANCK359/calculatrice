const calc = require('../src/calculator');

test('addition normale', () => {
  expect(calc.add(2, 3)).toBe(5);
  expect(calc.add(-2, 3)).toBe(1);
});

test("addition doit lever une erreur si les paramètres ne sont pas des nombres", () => {
  expect(() => calc.add("a", 3)).toThrow("Les deux paramètres doivent être des nombres");
  expect(() => calc.add(2, null)).toThrow("Les deux paramètres doivent être des nombres");
  expect(() => calc.add()).toThrow("Les deux paramètres doivent être des nombres");
});

test('soustraction normale', () => {
  expect(calc.subtract(10, 3)).toBe(7);
  expect(calc.subtract(-2, 5)).toBe(-7);
  expect(calc.subtract(0, 2)).toBe(-2);
});

test("soustraction doit lever une erreur si les paramètres ne sont pas des nombres", () => {
  expect(() => calc.subtract("x", 3)).toThrow("Les deux paramètres doivent être des nombres");
  expect(() => calc.subtract(5, undefined)).toThrow("Les deux paramètres doivent être des nombres");
});

test('multiplication normale', () => {
  expect(calc.multiply(2, 3)).toBe(6);
  expect(calc.multiply(-2, 4)).toBe(-8);
});

test("multiplication doit lever une erreur si les paramètres ne sont pas des nombres", () => {
  expect(() => calc.multiply("x", 3)).toThrow("Les deux paramètres doivent être des nombres");
  expect(() => calc.multiply(5, undefined)).toThrow("Les deux paramètres doivent être des nombres");
});

test('division normale', () => {
  expect(calc.divide(10, 2)).toBe(5);
  expect(calc.divide(-9, 3)).toBe(-3);
});

test("division doit lever une erreur si les paramètres ne sont pas des nombres", () => {
  expect(() => calc.divide(10, "b")).toThrow("Les deux paramètres doivent être des nombres");
  expect(() => calc.divide(null, 2)).toThrow("Les deux paramètres doivent être des nombres");
});

test("division par zéro doit lever une erreur", () => {
  expect(() => calc.divide(10, 0)).toThrow("Division par zéro impossible");
});
test('racine carrée normale', () => {
  expect(calc.sqrt(9)).toBe(3);
  expect(calc.sqrt(0)).toBe(0);
  expect(calc.sqrt(16)).toBe(4);
});

test("racine carrée doit lever une erreur si le paramètre n'est pas un nombre ou est null", () => {
  expect(() => calc.sqrt("abc")).toThrow("Le paramètre doit être un nombre non nul");
  expect(() => calc.sqrt(null)).toThrow("Le paramètre doit être un nombre non nul");
  expect(() => calc.sqrt(undefined)).toThrow("Le paramètre doit être un nombre non nul");
});

test("racine carrée d'un nombre négatif doit lever une erreur", () => {
  expect(() => calc.sqrt(-4)).toThrow("Impossible de calculer la racine carrée d'un nombre négatif");
});
test('puissance normale', () => {
  expect(calc.puissance(2, 3)).toBe(8);
  expect(calc.puissance(5, 0)).toBe(1);
  expect(calc.puissance(4, 1/2)).toBe(2);
});

test("puissance doit lever une erreur si un paramètre n'est pas un nombre", () => {
  expect(() => calc.puissance("abc", 2)).toThrow("Les deux paramètres doivent être des nombres");
  expect(() => calc.puissance(2, null)).toThrow("Les deux paramètres doivent être des nombres");
  expect(() => calc.puissance(null, null)).toThrow("Les deux paramètres doivent être des nombres");
});
test('enregistrement de l\'historique', () => {
  calc.clearHistorique();
  calc.add(2, 3);
  calc.multiply(4, 5);
  calc.sqrt(16);

  const hist = calc.getHistorique();
  expect(hist).toEqual([
    "2 + 3 = 5",
    "4 × 5 = 20",
    "√16 = 4"
  ]);
});

test('vider l\'historique', () => {
  calc.clearHistorique();
  calc.add(1, 1);
  calc.clearHistorique();
  expect(calc.getHistorique()).toEqual([]);
});
