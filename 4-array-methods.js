const scores = [45, 67, 80, 90, 32];

const passed = scores.filter(mark => mark >= 50);
const doubled = scores.map(mark => mark * 2);
const total = scores.reduce((sum, mark) => sum + mark, 0);

console.log("Passed:", passed);
console.log("Doubled:", doubled);
console.log("Total:", total);