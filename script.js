const toggle = document.getElementById('themeToggle');
toggle.addEventListener('click', () => {
  document.body.dataset.theme = document.body.dataset.theme === 'light' ? 'dark' : 'light';
  toggle.textContent = document.body.dataset.theme === 'light' ? '🌞' : '🌙';
});

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function runCode() {
  const code = document.getElementById('codeEditor').value;
  const output = document.getElementById('output');
  output.srcdoc = code;
}

function downloadStarter() {
  const content = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Starter Project</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<h1>Hello, World!</h1>
<script src="script

</body>
</html>