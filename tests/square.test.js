const square = require('../src/square');

test('square function should return the square of a number', () => {
  expect(square(2)).toBe(4);
  expect(square(-3)).toBe(9);
  expect(square(0)).toBe(0);

});
