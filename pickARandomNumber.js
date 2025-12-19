// 1-6 . pick a random number for ludu;

const randomNumber = (min, max) => {
  const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;

  return randomNum;
};

console.log(randomNumber(1, 6));
