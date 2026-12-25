// reading.js - a week of reading
let sum = 0;
let bigDays = 0;

for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;
  if (day === 4) {
    continue;
  }
  sum += pages;
  if (pages > 13) {
    bigDays++;
  }

}
let average = sum/6

let readPages = 0;
let days = 0;

while (readPages < 200) {
  readPages +=15;
  days++;
}
console.log("last reading day: " + days);
console.log("Total weekly pages: " + sum);
console.log("Average pages: " + average);
console.log("Big reading days: " +bigDays);
console.log("The book was finished in " + days + "days");
console.log("Total pages read: " + readPages);