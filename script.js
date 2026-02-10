// ===== WORD ARRAYS =====
const who = ["The turkey", "Mom", "Dad", "The dog", "My teacher", "The elephant", "The cat"];
const did = ["sat on", "ate", "danced with", "saw", "doesn't like", "kissed"];
const what = ["a funny", "a scary", "a goofy", "a slimy", "a barking", "a fat"];
const where = ["goat", "monkey", "fish", "cow", "frog", "bug", "worm"];
const ending = ["on the moon.", "on the chair.", "in my spaghetti.", "in my soup.", "on the grass.", "in my shoes."];

// ===== INDEXES =====
let i1 = 0, i2 = 0, i3 = 0, i4 = 0, i5 = 0;

// ===== ELEMENTS =====
const whoBtn = document.getElementById("whoBtn");
const didBtn = document.getElementById("didBtn");
const whatBtn = document.getElementById("whatBtn");
const whereBtn = document.getElementById("whereBtn");
const endBtn = document.getElementById("endBtn");

const whoText = document.getElementById("whoText");
const didText = document.getElementById("didText");
const whatText = document.getElementById("whatText");
const whereText = document.getElementById("whereText");
const endText = document.getElementById("endText");

const storyBtn = document.getElementById("storyBtn");
const randomBtn = document.getElementById("randomBtn");
const resetBtn = document.getElementById("resetBtn");
const storyOutput = document.getElementById("storyOutput");

// Helper: safe value (no ---)
function pickValue(textEl, arr) {
  return (textEl.textContent === "---") ? arr[0] : textEl.textContent;
}

// ===== CYCLE BUTTONS =====
whoBtn.addEventListener("click", () => {
  whoText.textContent = who[i1++];
  if (i1 >= who.length) i1 = 0;
});

didBtn.addEventListener("click", () => {
  didText.textContent = did[i2++];
  if (i2 >= did.length) i2 = 0;
});

whatBtn.addEventListener("click", () => {
  whatText.textContent = what[i3++];
  if (i3 >= what.length) i3 = 0;
});

whereBtn.addEventListener("click", () => {
  whereText.textContent = where[i4++];
  if (i4 >= where.length) i4 = 0;
});

endBtn.addEventListener("click", () => {
  endText.textContent = ending[i5++];
  if (i5 >= ending.length) i5 = 0;
});

// ===== BUILD STORY =====
storyBtn.addEventListener("click", () => {
  const a = pickValue(whoText, who);
  const b = pickValue(didText, did);
  const c = pickValue(whatText, what);
  const d = pickValue(whereText, where);
  const e = pickValue(endText, ending);

  storyOutput.textContent = `${a} ${b} ${c} ${d} ${e}`;
});

// ===== RANDOM STORY =====
function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

randomBtn.addEventListener("click", () => {
  whoText.textContent = randomFrom(who);
  didText.textContent = randomFrom(did);
  whatText.textContent = randomFrom(what);
  whereText.textContent = randomFrom(where);
  endText.textContent = randomFrom(ending);

  storyOutput.textContent =
    `${whoText.textContent} ${didText.textContent} ${whatText.textContent} ${whereText.textContent} ${endText.textContent}`;
});

// ===== RESET =====
resetBtn.addEventListener("click", () => {
  whoText.textContent = "---";
  didText.textContent = "---";
  whatText.textContent = "---";
  whereText.textContent = "---";
  endText.textContent = "---";
  storyOutput.textContent = "Your story will appear here.";

  i1 = i2 = i3 = i4 = i5 = 0;
});
