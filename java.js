function getComputerchoice(max) {
  return Math.floor(Math.random() * max);
}
const choices = ['Scissors' , 'rock' , 'Paper'];
const result = choices[getComputerchoice(3)];

console.log(result);
