// Basic in-browser user database
let users = JSON.parse(localStorage.getItem("users")) || {};

// Show login or register box
const loginBox = document.getElementById("loginBox");
const registerBox = document.getElementById("registerBox");
const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

if (showRegister) {
  showRegister.addEventListener("click", () => {
    loginBox.classList.add("hidden");
    registerBox.classList.remove("hidden");
  });
}

if (showLogin) {
  showLogin.addEventListener("click", () => {
    registerBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
  });
}

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const loginMessage = document.getElementById("loginMessage");

    if (users[username] && users[username] === password) {
      localStorage.setItem("loggedInUser", username);
      window.location.href = "home.html";
    } else {
      loginMessage.textContent = "Invalid username or password.";
      loginMessage.style.color = "red";
    }
  });
}

// REGISTER
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("registerUsername").value.trim();
    const password = document.getElementById("registerPassword").value.trim();
    const registerMessage = document.getElementById("registerMessage");

    if (!isStrongPassword(password)) {
      registerMessage.textContent =
        "Password must be 8+ characters, incl. uppercase, lowercase, number, and symbol.";
      registerMessage.style.color = "red";
      return;
    }

    if (users[username]) {
      registerMessage.textContent = "Username already exists.";
      registerMessage.style.color = "red";
    } else {
      users[username] = password;
      localStorage.setItem("users", JSON.stringify(users));
      registerMessage.textContent = "Registered successfully! Please log in.";
      registerMessage.style.color = "green";

      setTimeout(() => {
        registerBox.classList.add("hidden");
        loginBox.classList.remove("hidden");
        registerForm.reset();
      }, 1000);
    }
  });
}

// Password validation
function isStrongPassword(password) {
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
  return regex.test(password);
}

// HOME PAGE SCRIPT
if (window.location.pathname.includes("home.html")) {
  const username = localStorage.getItem("loggedInUser");
  const usernameDisplay = document.getElementById("usernameDisplay");
  const journalForm = document.getElementById("journalForm");
  const entriesDiv = document.getElementById("entries");

  if (!username) {
    window.location.href = "index.html";
  } else {
    usernameDisplay.textContent = username;
    renderEntries();
  }

  journalForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const date = document.getElementById("entryDate").value;
    const mood = document.getElementById("mood").value;
    const theme = document.getElementById("theme").value;
    const smile = document.getElementById("smile").value;
    const grateful = document.getElementById("grateful").value;
    const challenge = document.getElementById("challenge").value;

    const verse = getComfortVerse(mood);

    const entry = {
      date,
      mood,
      theme,
      smile,
      grateful,
      challenge,
      verse,
    };

    let journal = JSON.parse(localStorage.getItem(username + "_journal")) || [];
    journal.unshift(entry);
    localStorage.setItem(username + "_journal", JSON.stringify(journal));

    renderEntries();
    journalForm.reset();
  });

  function renderEntries() {
    const journal = JSON.parse(localStorage.getItem(username + "_journal")) || [];
    entriesDiv.innerHTML = "";

    journal.forEach((entry) => {
      const entryHTML = `
        <div class="entry">
          <h3>${entry.theme} (${entry.date})</h3>
          <p><strong>Mood:</strong> ${entry.mood}</p>
          <p><strong>😊 What made you smile:</strong> ${entry.smile}</p>
          <p><strong>🙏 Grateful for:</strong> ${entry.grateful}</p>
          <p><strong>🌧 Challenge today:</strong> ${entry.challenge}</p>
          <blockquote><em>${entry.verse}</em></blockquote>
        </div>
      `;
      entriesDiv.innerHTML += entryHTML;
    });
  }

  function getComfortVerse(mood) {
    const verses = {
      happy: "Psalm 100:1 – Shout for joy to the Lord, all the earth.",
      sad: "Psalm 34:18 – The Lord is close to the brokenhearted.",
      anxious: "Philippians 4:6 – Do not be anxious about anything.",
      grateful: "1 Thessalonians 5:18 – Give thanks in all circumstances.",
    };
    return verses[mood] || "Proverbs 3:5 – Trust in the Lord with all your heart.";
  }

  window.logout = function () {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
  };
}


