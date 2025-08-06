// 1. Створіть колекцію Set із початковими значеннями 1, 2, 3.
// const set1 = new Set([1, 2, 3]);
// За допомогою методу has перевірте наявність елемента зі значенням 3, а потім елемента зі значенням 4.
// console.log(set1.has(3));
// console.log(set1.has(4));

// Додайте ще кілька елементів.

// set1.add(4).add(5);
// За допомогою циклу for-of переберіть колекцію та виведіть у консоль.

// for (const item of set1) {
//   console.log(item);
// }
// Знайдіть суму цих значень.
// let sum = 0;
// for (const item of set1) {
//   sum += item;
// }
// console.log(sum);

// Видаліть елемент 2.
// set1.delete(2);
// console.log(set1);

// Очистіть усю колекцію.

// set1.clear();
// console.log(set1);


// 2. З масиву [1,6,9,4,9,1,5,6] отримати масив унікальних значень.

// const arr1 = [...new Set(arr = [1,6,9,4,9,1,5,6])]
// console.log(arr1)

// З масивів [1,6,9,4,9,1,5,6] та [5, 10, 11] отримати один масив унікальних значень.

// const arr3 = [...new Set([...arr1 = [1,6,9,4,9,1,5,6], ...arr2 = [5, 10, 11]])]
// console.log(arr3)

// 3. *З масиву
const messages = [
  { id: 1, name: "Ivo", message: "hello", date: new Date() },
  { id: 2, name: "Ivo", message: "how are you", date: new Date() },
  { id: 3, name: "Wally", message: "hi)", date: new Date() },
  { id: 4, name: "Wally", message: "fine)", date: new Date() },
];
// створити:
// 1) масив імен користувачів (унікальних)
const names = [...new Set(messages.map((m) => m.name))];
console.log(names);
// 2) мапу вигляду
// Map (2) {
//   Ivo => [{message, date}, {message, date}],
//   Wally => [{message, date}, {message, date}]
// }
const userInfo = new Map();
names.forEach((name) => {
  const userMessage = messages
    .filter((m) => m.name === name)
    .map(({ message, date }) => ({ message, date }));
  userInfo.set(name, userMessage);
});

console.log(userInfo);
// тобто в мапі імені користувача має співставлятися масив його повідомлень, де кожне повідомлення представлене об'єктом з текстом повідомлення і його датою.