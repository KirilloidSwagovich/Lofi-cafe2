const tables = document.querySelectorAll('.table');
const info = document.querySelector('.table-info');
const form = document.querySelector('.booking-form');
const msg = document.querySelector('.order-msg');
const nameInput = document.querySelector('#name');
const phoneInput = document.querySelector('#phone');
const whenInput = document.querySelector('#when');
let selected = null; // какой стол выбран

// Клик по столу
tables.forEach(table => {
  table.addEventListener('click', () => {
    if (selected) selected.classList.remove('selected');
    selected = table;
    table.classList.add('selected');
    info.textContent = 'Вы выбрали стол ' + table.textContent;
    info.classList.remove('warn');
  });
});

// Показать (или убрать, если text пустой) ошибку под полем
function setError(input, text) {
  input.nextElementSibling.textContent = text;
  input.classList.toggle('invalid', text !== '');
}

// Как только человек начал исправлять поле, ошибку убираем
form.addEventListener('input', e => setError(e.target, ''));

// Отправка формы
form.addEventListener('submit', e => {
  e.preventDefault();
  msg.textContent = '';
  let ok = true;

  if (selected === null) {
    info.textContent = 'Сначала выберите стол на схеме';
    info.classList.add('warn');
    ok = false;
  }

  if (nameInput.value.trim().length < 2) {
    setError(nameInput, 'Введите имя, минимум 2 буквы');
    ok = false;
  }

  const digits = phoneInput.value.replace(/\D/g, ''); // оставляем только цифры
  if (digits.length !== 11) {
    setError(phoneInput, 'Введите номер, например +7 777 123 45 67');
    ok = false;
  }

  if (whenInput.value === '') {
    setError(whenInput, 'Выберите дату и время');
    ok = false;
  }

  if (!ok) return;

  msg.textContent = nameInput.value.trim() + ', стол ' + selected.textContent + ' забронирован! Мы вам позвоним ☕';
  selected.classList.remove('selected');
  selected = null;
  info.textContent = 'Выберите стол на схеме';
  form.reset();
});
