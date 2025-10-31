const filterVipUsers = (users, vipUserIdsSet) =>
  users.filter(user => vipUserIdsSet.has(user.id));

// Example usage:
const users = [
  { id: 1, name: "Tati" },
  { id: 2, name: "Tatiana" }
];

const vipIds = new Set([2]);

const vipUsers = filterVipUsers(users, vipIds);
console.log(vipUsers);

const multiplicativeAverage = (nums) => {
  const product = nums.reduce((acc, num) => acc * num, 1);
  return product / nums.length;
};
console.log(multiplicativeAverage([1, 2, 3, 4, 5]));

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
