import { ref, nextTick } from "vue";

const level = ref<"easy" | "normal" | "hard">("easy");
const timeLeft = ref<number>(5);

const seconds = {
  easy: 5,
  normal: 3,
  hard: 2,
};

function setCurrentLevel(currentLevel: "easy" | "normal" | "hard") {
  if (currentLevel === "easy") {
    timeLeft.value = seconds.easy;
  } else if (currentLevel === "normal") {
    timeLeft.value = seconds.normal;
  } else if (currentLevel === "hard") {
    timeLeft.value = seconds.hard;
  }
}

const words = ref<string[]>([
  "Hello",
  "programming",
  "CODE",
  "javascript",
  "Town",
  "country",
  "TESTING",
  "youtube",
  "Linkedin",
  "twitter",
  "GITHUB",
  "leetcode",
  "Internet",
  "python",
  "SCALA",
  "destructuring",
  "Paradigm",
  "styling",
  "CASCADE",
  "documentation",
  "Coding",
  "funny",
  "DEPENDENCIES",
  "task",
  "RUNNER",
  "roles",
  "Test",
  "rust",
  "PLAYING",
  "working",
]);

const randomWords = ref<string[]>(["Words will show here"]);

const total = ref<number>(words.value.length);
const score = ref<number>(0);
const statusText = ref<string>("");

function ifNull(tagName: HTMLElement | null, value: string) {
  if (tagName) tagName.style.display = value;
}

function shuffleArray(array: string[]) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const inputRef = ref<HTMLInputElement | null>(null);
const theWord = ref<string>("");
const inputWord = ref<string>("");

const input = ref(false);
const retry = ref(false);
const status = ref(false);

const isWin = ref(false);

const showStartBtn = ref<boolean>(true);

async function startGame() {
  showStartBtn.value = false;

  isWin.value = false;

  input.value = true;
  retry.value = false;
  status.value = false;

  statusText.value = "";
  inputWord.value = "";
  score.value = 0;

  setCurrentLevel(level.value);

  await nextTick();
  inputRef.value?.focus();

  randomWords.value = [...words.value];
  randomWords.value = shuffleArray(randomWords.value);
  theWord.value = randomWords.value[0];

  const decrement = setInterval(() => {
    timeLeft.value--;
    if (timeLeft.value === 0) {
      const correct = inputWord.value.trim() === theWord.value;
      inputWord.value = "";
      if (correct) {
        score.value++;
        if (score.value === total.value) {
          isWin.value = true;
          status.value = retry.value = true;
          statusText.value = "You Win The Game!";
          randomWords.value.splice(randomWords.value.indexOf(theWord.value), 1);
          inputWord.value = "";
          clearInterval(decrement);
          return;
        }
        setCurrentLevel(level.value);
        randomWords.value.splice(randomWords.value.indexOf(theWord.value), 1);
        theWord.value = shuffleArray(randomWords.value)[0];
      }
      if (!correct) {
        status.value = retry.value = true;
        statusText.value = "Game Over";
        clearInterval(decrement);
      }
    }
  }, 1000);
}

export function useSpeedTestGame() {
  return {
    level,
    timeLeft,
    randomWords,
    total,
    score,
    statusText,
    setCurrentLevel,
    startGame,
    inputRef,
    theWord,
    inputWord,
    status,
    retry,
    input,
    showStartBtn,
    isWin,
  };
}
