const quotes = [
  "The best way to predict the future is to create it.",
  "Success is not final, failure is not fatal.",
  "The only way to do great work is to love what you do.",
  "Don't watch the clock; do what it does. Keep going.",
  "It does not matter how slowly you go, as long as you do not stop.",
  "Opportunities don't happen, you create them.",
  "You miss 100% of the shots you don't take.",
  "In the middle of every difficulty lies opportunity.",
  "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
  "The harder you work for something, the greater you'll feel when you achieve it.",
  "Success is not how high you have climbed, but how you make a positive difference.",
  "Dream big and dare to fail.",
  "Don't let yesterday take up too much of today.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "It always seems impossible until it's done.",
  "The way to get started is to quit talking and begin doing.",
  "Success usually comes to those who are too busy to be looking for it.",
  "It's not whether you get knocked down, it's whether you get up.",
  "Believe you can and you're halfway there.",
  "Act as if what you do makes a difference. It does."
];


const button =document.querySelector('button');
const quote = document.querySelector('h1'); 
 
button.addEventListener('click',()=> {
    const index=Math.floor(Math.random()*20);
    quote.textContent = quotes[index];
 });