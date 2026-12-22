const double = (n) => n * 2;
const greet = (name) => `Hello, ${name}`;
const isLong = (text) => text.length > 20;

console.log(double(4));       
console.log(greet("Ana"));    
console.log(isLong("short"));

const items = [
  { name: "Coffee sachet", price: 8 },
  { name: "Biscuit", price: 12 },
  { name: "Softdrink", price: 25 },
  { name: "Candy", price: 2 },
];

const names = items.map((item) => item.name);
const cheap = items.filter((item) => item.price < 20);
const total = items.reduce((sum, item) => sum + item.price, 0);

console.log(names); 
console.log(cheap); 
console.log(total);

const notice = { id: 1, title: "Library hours", pinned: false };
const { title } = notice;                         // destructuring: pull out one field
const pinnedNotice = { ...notice, pinned: true }; // spread: copy, then override
console.log(notice, pinnedNotice);