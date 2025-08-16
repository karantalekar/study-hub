const quizData = [
  // HTML
  {
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HyperTool Markup Language", "Home Tool Markup Language", "Hyper Transfer Markup Language"],
    answer: 0
  },
  {
    question: "Which tag is used for a line break in HTML?",
    options: ["<br>", "<break>", "<lb>", "<line>"],
    answer: 0
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    answer: 0
  },
  {
    question: "What is the correct HTML element for inserting an image?",
    options: ["<img>", "<image>", "<pic>", "<src>"],
    answer: 0
  },
  {
    question: "Which attribute is used in HTML to define inline styles?",
    options: ["style", "font", "class", "styles"],
    answer: 0
  },

  // CSS
  {
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Creative Style System", "Colorful Style Syntax", "Computer Style Sheet"],
    answer: 0
  },
  {
    question: "Which property is used to change background color?",
    options: ["background-color", "color-background", "bgcolor", "background"],
    answer: 0
  },
  {
    question: "How do you select an element with id 'demo'?",
    options: ["#demo", ".demo", "*demo", "demo"],
    answer: 0
  },
  {
    question: "Which CSS property is used to change text color?",
    options: ["color", "font-color", "text-color", "fgcolor"],
    answer: 0
  },
  {
    question: "Which unit is NOT a valid length unit in CSS?",
    options: ["px", "em", "cm", "rpm"],
    answer: 3
  },

  // JavaScript
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "/*", "<!--", "#"],
    answer: 0
  },
  {
    question: "How do you create a function in JavaScript?",
    options: ["function myFunc()", "create myFunc()", "def myFunc()", "func myFunc()"],
    answer: 0
  },
  {
    question: "What does '===’ mean in JavaScript?",
    options: ["Equal value and type", "Equal value", "Assignment", "Not equal"],
    answer: 0
  },
  {
    question: "Which method is used to print to console?",
    options: ["console.log()", "print()", "write()", "log.console()"],
    answer: 0
  },
  {
    question: "Which of the following is a JavaScript data type?",
    options: ["Number", "Float", "Character", "Decimal"],
    answer: 0
  },

  // Python
  {
    question: "What is the correct file extension for Python files?",
    options: [".py", ".python", ".pt", ".pyt"],
    answer: 0
  },
  {
    question: "How do you write a comment in Python?",
    options: ["# This is a comment", "// This is a comment", "<!-- comment -->", "/* comment */"],
    answer: 0
  },
  {
    question: "Which keyword is used for a function in Python?",
    options: ["def", "function", "fun", "define"],
    answer: 0
  },
  {
    question: "How do you insert an element at the end of a list?",
    options: ["append()", "add()", "insert()", "push()"],
    answer: 0
  },
  {
    question: "Which of these is a Python tuple?",
    options: ["(1, 2, 3)", "[1, 2, 3]", "{1, 2, 3}", "<1, 2, 3>"],
    answer: 0
  },

  // SQL
  {
    question: "What does SQL stand for?",
    options: ["Structured Query Language", "Structured Question Language", "Simple Query List", "Server Query Language"],
    answer: 0
  },
  {
    question: "Which SQL statement is used to extract data?",
    options: ["SELECT", "GET", "OPEN", "EXTRACT"],
    answer: 0
  },
  {
    question: "Which command is used to remove a table?",
    options: ["DROP TABLE", "DELETE TABLE", "REMOVE TABLE", "CLEAR TABLE"],
    answer: 0
  },
  {
    question: "Which SQL keyword is used to sort data?",
    options: ["ORDER BY", "SORT", "ARRANGE BY", "GROUP BY"],
    answer: 0
  },
  {
    question: "What is a primary key?",
    options: ["A unique identifier", "A foreign key", "A duplicate value", "An index"],
    answer: 0
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const submitBtn = document.getElementById('submit');
const feedbackEl = document.getElementById('feedback');
const scoreEl = document.getElementById('score');
const resultBox = document.getElementById('result');

function loadQuestion() {
  const current = quizData[currentQuestion];
  questionEl.textContent = `${currentQuestion + 1}. ${current.question}`;
  optionsEl.innerHTML = '';
  feedbackEl.textContent = '';

  current.options.forEach((option, index) => {
    const li = document.createElement('li');
    li.innerHTML = `<label><input type="radio" name="option" value="${index}"/> ${option}</label>`;
    optionsEl.appendChild(li);
  });
}

submitBtn.addEventListener('click', () => {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) {
    alert("Please select an answer!");
    return;
  }

  const answer = parseInt(selected.value);
  if (answer === quizData[currentQuestion].answer) {
    score++;
    feedbackEl.textContent = "Correct!";
    feedbackEl.style.color = "green";
  } else {
    feedbackEl.textContent = "Wrong!";
    feedbackEl.style.color = "red";
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    setTimeout(() => {
      loadQuestion();
    }, 500);
  } else {
    setTimeout(() => {
      showResult();
    }, 800);
  }
});

function showResult() {
  document.getElementById('quiz-box').style.display = 'none';
  resultBox.style.display = 'block';
  scoreEl.textContent = score;
}

loadQuestion();
