// find the duplicate number in an array

const numbers = [
  1, 4, 2, 5, 3, 6, 45, 8, 58, 4, 7, 48, 5, 6, 758, 65, 2,
];

const duplicates = numbers.filter(function (value, index, array) {


  return array.indexOf(value) !== index;
});
console.log(duplicates);



// find the unique number
const unique = numbers.filter(function (value, index, array) {
  return array.indexOf(value) === index;
})

console.log(unique);
