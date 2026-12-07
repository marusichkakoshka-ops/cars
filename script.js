function carMessage() {
  const messages = [
    "Нехай кожна дорога веде до успіху! 🏎️",
    "Бажаю тобі автомобіля мрії! 🚘",
    "Ніколи не зупиняйся на шляху до своєї мети! 🔥",
    "Більше швидкості, менше проблем! 😎",
    "Нехай усі твої мрії здійснюються! 🏁"
  ];

  document.getElementById("message").textContent =
    messages[Math.floor(Math.random() * messages.length)];
}
