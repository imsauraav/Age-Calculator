
let userInput = document.getElementById("date");
userInput.max = new Date().toISOString().split("T")[0];
let result = document.getElementById("result");
let emoji = document.getElementById("emoji");
let inputBox = document.getElementById("inputBox");


inputBox.addEventListener("click", (e) => {
  if (e.target.tagName.toLowerCase() === "button") return;
  userInput.showPicker();
});

function calculateAge() {
  if (userInput.value === "") {
    result.innerHTML = "⚠️ Please select your birth date first!";
    emoji.innerHTML = "";
    return;
  }

  let birthDate = new Date(userInput.value);
  let d1 = birthDate.getDate();
  let m1 = birthDate.getMonth() + 1;
  let y1 = birthDate.getFullYear();

  let today = new Date();
  let d2 = today.getDate();
  let m2 = today.getMonth() + 1;
  let y2 = today.getFullYear();

  let d3, m3, y3;
  y3 = y2 - y1;

  if (m2 >= m1) {
    m3 = m2 - m1;
  } else {
    y3--;
    m3 = 12 + m2 - m1;
  }

  if (d2 >= d1) {
    d3 = d2 - d1;
  } else {
    m3--;
    d3 = getDaysInMonth(y2, m2 - 1) + d2 - d1;
  }

  if (m3 < 0) {
    m3 = 11;
    y3--;
  }

  result.innerHTML = `🎉 You are <span>${y3}</span> years, <span>${m3}</span> months and <span>${d3}</span> days old.`;
  showEmoji(y3);
}

function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function clearFields() {
  userInput.value = "";
  result.innerHTML = "";
  emoji.innerHTML = "";
}

function showEmoji(age) {
  if (age < 5) {
    emoji.innerHTML = "👶";
  } else if (age < 13) {
    emoji.innerHTML = "🧒";
  } else if (age < 20) {
    emoji.innerHTML = "🧑";
  } else if (age < 50) {
    emoji.innerHTML = "💪";
  } else if (age < 70) {
    emoji.innerHTML = "🧓";
  } else {
    emoji.innerHTML = "🎂";
  }


  emoji.style.animation = "none";
  setTimeout(() => {
    emoji.style.animation = "fadeIn 1s ease";
  }, 10);
}
