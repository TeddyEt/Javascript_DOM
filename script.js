document.addEventListener("DOMContentLoaded", function() {
  // =======================
  // Part 1: Variables, Data Types, Conditionals
  // =======================

  const greetBtn = document.getElementById('greetBtn');
  const usernameInput = document.getElementById('username');
  const greetingDiv = document.getElementById('greeting');

  greetBtn.addEventListener('click', function() {
    const username = usernameInput.value.trim();
    if (username) {
      greetingDiv.textContent = `Hello, ${username}! 👋 Welcome to JavaScript practice.`;
    } else {
      greetingDiv.textContent = "Please enter your name!";
    }
  });

  // =======================
  // Part 2: Functions
  // =======================

  function calculateSum(a, b) {
    return a + b;
  }

  function toTitleCase(str) {
    return str.replace(/\w\S*/g, function(word) {
      return word.charAt(0).toUpperCase() + word.substr(1).toLowerCase();
    });
  }

  document.getElementById('sumBtn').onclick = function() {
    const result = calculateSum(5, 7);
    document.getElementById('sumResult').textContent = `Sum is: ${result}`;
  };

  document.getElementById('titleBtn').onclick = function() {
    const result = toTitleCase("hello world");
    document.getElementById('titleResult').textContent = `Result: ${result}`;
  };

  // =======================
  // Part 3: Loops
  // =======================

  document.getElementById('countdownBtn').onclick = function() {
    let output = '';
    for (let i = 5; i >= 1; i--) {
      output += i + (i > 1 ? ', ' : '!');
    }
    document.getElementById('countdown').textContent = output;
  };

  const favoriteColors = ['Blue', 'Green', 'Purple', 'Orange'];
  document.getElementById('showListBtn').onclick = function() {
    const colorList = document.getElementById('colorList');
    colorList.innerHTML = '';
    favoriteColors.forEach(function(color) {
      const li = document.createElement('li');
      li.textContent = color;
      colorList.appendChild(li);
    });
  };

  // =======================
  // Part 4: DOM Manipulation
  // =======================

  document.getElementById('toggleThemeBtn').onclick = function() {
    document.body.classList.toggle('dark-theme');
  };

  document.getElementById('addItemBtn').onclick = function() {
    const ul = document.getElementById('dynamicList');
    const li = document.createElement('li');
    li.textContent = `New Item ${ul.children.length + 1}`;
    ul.appendChild(li);
  };

  document.getElementById('dynamicList').onclick = function(e) {
    if (e.target.tagName === 'LI') {
      document.getElementById('clickMessage').textContent = `You clicked: "${e.target.textContent}"`;
    }
  };

  document.getElementById('removeItemBtn').onclick = function() {
  const ul = document.getElementById('dynamicList');
  if (ul.children.length > 0) {
    ul.removeChild(ul.lastElementChild);
  }
};

});