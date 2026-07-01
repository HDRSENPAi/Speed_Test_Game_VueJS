const sum = (arr: number[]): number =>
  arr.reduce((acc: number, num: number): number => acc + num, 0);

const multiply = (arr: number[]): number =>
  arr.reduce((acc: number, num: number): number => acc * num, 1);

const substitute = (arr: number[]): number =>
  arr.reduce((acc: number, num: number): number => acc - num);

const divide = (arr: number[]): number =>
  arr.reduce(
    (acc: number, num: number): number => (num !== 0 ? acc / num : acc),
    arr[0] ?? 1
  );

const avg = (arr: number[]): number =>
  arr.length > 0 ? sum(arr) / arr.length : 0;

const min = (arr: number[]): number => Math.min(...arr);

const max = (arr: number[]): number => Math.max(...arr);

const reverseString = (str: string): string => str.split("").reverse().join("");

const isPalindrome = (str: string): boolean => str === reverseString(str);

const isEven = (num: number): boolean => num % 2 === 0;

const countOccurrences = (arr: number[], val: number): number =>
  arr.reduce(
    (count: number, num: number): number => count + (num === val ? 1 : 0),
    0
  );

const unique = (arr: number[]): number | undefined =>
  arr.find((val: number) => countOccurrences(arr, val) === 1);

function increaseNumsOnScrolling(section: HTMLElement, nums: HTMLElement[]) {
  let started = false;
  window.onscroll = function () {
    if (window.scrollY >= section.offsetTop && !started) {
      nums.forEach((num) => startCount(num));
      started = true;
    }
  };

  function startCount(el: HTMLElement) {
    const goal = Number(el.dataset.goal);
    const counter = setInterval(() => {
      const current = Number(el.textContent) || 0;
      el.textContent = String(current + 1);
      if (current + 1 >= goal) clearInterval(counter);
    }, 1000 / goal);
  }
}

const removeActive = (parent: HTMLElement[]) =>
  parent.forEach((child) => child.classList.remove("active"));

const addActive = (parent: HTMLElement[]) =>
  parent.forEach((child) => child.classList.add("active"));

function shuffle<T>(array: T[]): T[] {
  let arrLength = array.length;
  while (arrLength !== 0) {
    const random = Math.floor(Math.random() * arrLength);
    arrLength--;
    [array[arrLength], array[random]] = [array[random], array[arrLength]];
  }
  return array;
}

// Export all functions in one statement
export {
  sum,
  multiply,
  substitute,
  divide,
  avg,
  min,
  max,
  reverseString,
  isPalindrome,
  isEven,
  countOccurrences,
  unique,
  increaseNumsOnScrolling,
  removeActive,
  addActive,
  shuffle,
};
