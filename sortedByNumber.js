// sorted by number in an array
// sort change the main array
const numbers = [2, 4, 25, 5, 34, 65, 64, 4, 5, 44, 455, 9, 79, 75, 71, 55, 24];

console.log(
  numbers.sort(function (a, b) {
    return a - b;
  })
);

console.log(
  numbers.sort(function (a, b) {
    return b - a;
  })
);
