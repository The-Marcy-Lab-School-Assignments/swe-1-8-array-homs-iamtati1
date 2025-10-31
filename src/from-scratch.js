// find
const getUserById = (users, id) => {
  return users.find((user) => user.id === id);
};
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

console.log(getUserById(users, 2));
console.log(getUserById(users, 3));

// findIndex
const getIndexOfApple = (foods) => {
  return foods.findIndex((food) => food.name === "apple");
};
const foods = [
  { name: "banana" },
  { name: "apple" },
  { name: "orange" }
];
console.log(getIndexOfApple(foods));
console.log(getIndexOfApple([{ name: "pear" }]));

// reduce
const getSquaredTotal = (numbers) => {
  return numbers.reduce((sum, number) => sum + number * number, 0);
};
console.log(getSquaredTotal([1, 2, 3])); //squares a number from the array and adds all of them for the total.

// every
const hasOnlyEvenNumbers = (numbers) => {
  if (numbers.length === 0) return false;
  return numbers.filter((num) => num % 2 === 0).length === numbers.length;
};
console.log(hasOnlyEvenNumbers([2, 4, 6]));
console.log(hasOnlyEvenNumbers([2, 3, 4]));

const anyGreaterThan10 = (numbers) => {
  return numbers.some((num) => num > 10)
};
console.log(anyGreaterThan10([1, 5, 7, 12]));
console.log(anyGreaterThan10([1, 2, 3]));
// Use your judgement to decide which array method to use!
const roundAll = (numbers) => {
  return numbers.map((num) => Math.round(num));
};
console.log(roundAll([1.2, 3.5, 4.8]));

const onlyStrings = (values) => {
  return values.filter((val) => typeof val === 'string');
};
console.log(onlyStrings([1, "hello", true, "world"]));

const stringsToLength = (strings) => {
  return strings.map((str) => str.length);
};
console.log(stringsToLength(["apple", "hi", "banana"]));

const totalGreaterThanGiven = (numbers, given) => {
  const total = numbers.reduce((sum, num) => sum + num, 0);
  return total > given ? true : false; //uses ternary operator
};
console.log(totalGreaterThanGiven([1, 2, 3], 5));
console.log(totalGreaterThanGiven([1, 1, 1], 5));

const numberOfLongWords = (words) => {
  const newArray = words.filter((word) => word.length > 4);
  return newArray.length;
};
console.log(numberOfLongWords(["hi", "hello", "world", "js"]));
console.log(numberOfLongWords(["cat", "dog"]));

const numberOfCharacters = (string) => {
  const counts = {};

  for (let char of string) { // loop through each character in the string
    if (counts[char]) {
      counts[char]++; // if it already exists, add 1
    } else {
      counts[char] = 1; // if not, set it to 1
    }
  }
  return counts;
};
console.log(numberOfCharacters("hello world"));

const removeJerkFromCompany = (people) => {
  const index = people.findIndex(person => person.personality === "jerk");
  if (index !== -1) people.splice(index, 1);
};

const company = [
  { name: "Alice", personality: "nice" },
  { name: "Bob", personality: "jerk" }
];

removeJerkFromCompany(company);

console.log(company);

const chosenCoordinates = (arrays, number) => {
  return arrays.find(([x, y]) => x + y === number);
};
console.log(chosenCoordinates([[1, 2], [3, 7], [4, 5]], 10));
console.log(chosenCoordinates([[1, 2], [2, 2]], 10));

// Sorting Functions
const sortWords = (words) => {
  return [...words].sort();
};

const unsortedNames = ['Charlie', 'Debbie', 'Alice', 'Bob'];
const sortedNames = sortWords(unsortedNames);

console.log(sortedNames); // ['Alice', 'Bob', 'Charlie', 'Debbie']
console.log(unsortedNames); // ['Charlie', 'Debbie', 'Alice', 'Bob']

const sortNumbers = (numbers) => {
  return [...numbers].sort((a, b) => a - b);
};

const unsortedNums = [1, 100, 14, 3, 2, 11];
const sortedNums = sortNumbers(unsortedNums);

console.log(sortedNums); // [1, 2, 3, 11, 14, 100]
console.log(unsortedNums); // [1, 100, 14, 3, 2, 11]



const sortNumbersBetter = (numbers, isDescending = false) => {
  return [...numbers].sort((a, b) =>
    isDescending ? b - a : a - b
  );
};
const unsortedNumbers = [1, 100, 14, 3, 2, 11];

const bigToSmall = sortNumbersBetter(unsortedNumbers, true);
console.log(bigToSmall); // [100, 14, 11, 3, 2, 1]

const smallToBig = sortNumbersBetter(unsortedNumbers);
console.log(smallToBig); // [1, 2, 3, 11, 14, 100]



const sortUsersByOrder = (users) => {
  return [...users].sort((a, b) => a.order - b.order);
};

const user = [
  { name: 'Alice', order: 1 },
  { name: 'Bob', order: 3 },
  { name: 'Charlie', order: 2 },
  { name: 'Debbie', order: 4 },
];

const sortedUsers = sortUsersByOrder(user);
console.log(sortedUsers);


const sortUsersByName = (users) => {
  return [...users].sort((a, b) => {
    if (a.name < b.name) return -1;
    if (a.name > b.name) return 1;
    return 0;
  });
};

const users3 = [
  { name: 'Sara', order: 2 },
  { name: 'sara', order: 1 },
];

const usersSortedByName3 = sortUsersByName(users3);
console.log(usersSortedByName3);

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
