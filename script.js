const form = document.getElementById('auth-form');
const formTitle = document.getElementById('form-title');
const nameGroup = document.getElementById('name-group');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submit-btn');
const message = document.getElementById('message');
const toggleLink = document.getElementById('toggle-link');
const toggleQuestion = document.getElementById('toggle-question');

let isLoginMode = false; // По умолчанию открыта регистрация

// Переключение между режимами "Регистрация" и "Вход"
toggleLink.addEventListener('click', (e) => {
  e.preventDefault();
  isLoginMode = !isLoginMode;
  message.textContent = '';

  if (isLoginMode) {
    formTitle.textContent = 'Вход в личный кабинет';
    nameGroup.style.display = 'none';
    usernameInput.required = false;
    submitBtn.textContent = 'Войти';
    toggleQuestion.textContent = 'Нет аккаунта?';
    toggleLink.textContent = 'Зарегистрироваться';
  } else {
    formTitle.textContent = 'Регистрация участника';
    nameGroup.style.display = 'block';
    usernameInput.required = true;
    submitBtn.textContent = 'Зарегистрироваться';
    toggleQuestion.textContent = 'Уже есть аккаунт?';
    toggleLink.textContent = 'Войти';
  }
});

// Обработка отправки формы
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const users = JSON.parse(localStorage.getItem('recipe_users')) || [];

  if (isLoginMode) {
    // Логика входа
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('current_user', JSON.stringify(user));
      showMessage(`Добро пожаловать, ${user.username}! Переходим в кабинет...`, 'green');
      // Здесь позже добавим переход: window.location.href = '../profile/index.html';
    } else {
      showMessage('Неверная почта или пароль.', 'red');
    }
  } else {
    // Логика регистрации
    const username = usernameInput.value.trim();
    const userExists = users.some(u => u.email === email);

    if (userExists) {
      showMessage('Пользователь с такой почтой уже существует!', 'red');
      return;
    }

    const newUser = {
      id: Date.now(),
      username: username,
      email: email,
      password: password,
      savedRecipes: [] // Заготовка под личные рецепты участника
    };

    users.push(newUser);
    localStorage.setItem('recipe_users', JSON.stringify(users));
    localStorage.setItem('current_user', JSON.stringify(newUser));

    showMessage(`Аккаунт для ${username} успешно создан!`, 'green');
    form.reset();
  }
});

function showMessage(text, color) {
  message.textContent = text;
  message.style.color = color;
}