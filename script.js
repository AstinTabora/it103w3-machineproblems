// ----- Screen Navigation -----
const screenMenu = document.querySelector("#screenMenu");
const screenEmail = document.querySelector("#screenEmail");
const screenReplace = document.querySelector("#screenReplace");

const btnGoEmail = document.querySelector("#btnGoEmail");
const btnGoReplace = document.querySelector("#btnGoReplace");
const btnBackFromEmail = document.querySelector("#btnBackFromEmail");
const btnBackFromReplace = document.querySelector("#btnBackFromReplace");

function showScreen(screenToShow) {
  [screenMenu, screenEmail, screenReplace].forEach(s => s.classList.remove("active"));
  screenToShow.classList.add("active");
}

btnGoEmail.addEventListener("click", () => showScreen(screenEmail));
btnGoReplace.addEventListener("click", () => showScreen(screenReplace));
btnBackFromEmail.addEventListener("click", () => showScreen(screenMenu));
btnBackFromReplace.addEventListener("click", () => showScreen(screenMenu));

// ----- MP5: EmailCheck -----
const emailInput = document.querySelector("#emailInput");
const btnCheckEmail = document.querySelector("#btnCheckEmail");
const emailResult = document.querySelector("#emailResult");

btnCheckEmail.addEventListener("click", () => {
  const value = emailInput.value.trim();

  if (!value) {
    emailResult.textContent = "Please enter an email";
    emailResult.dataset.state = "invalid";
    return;
  }

  if (value.includes("@")) {
    emailResult.textContent = "Valid";
    emailResult.dataset.state = "valid";
  } else {
    emailResult.textContent = "Invalid";
    emailResult.dataset.state = "invalid";
  }
});

emailInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") btnCheckEmail.click();
});

// ----- MP3: ReplaceWord -----
const txtSentence = document.querySelector("#txtSentence");
const txtFind = document.querySelector("#txtFind");
const txtReplace = document.querySelector("#txtReplace");
const btnReplaceWord = document.querySelector("#btnReplaceWord");
const replaceResult = document.querySelector("#replaceResult");

btnReplaceWord.addEventListener("click", () => {
  const sentence = txtSentence.value;
  const findWord = txtFind.value;
  const replaceWord = txtReplace.value;

  if (!sentence || !findWord || !replaceWord) {
    replaceResult.textContent = "Please complete all fields";
    replaceResult.dataset.state = "invalid";
    return;
  }

  const result = sentence.replace(findWord, replaceWord); // first occurrence only
  replaceResult.textContent = result;
  replaceResult.dataset.state = "valid";
});
