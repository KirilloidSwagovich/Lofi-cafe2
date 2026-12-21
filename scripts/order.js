const items = document.querySelectorAll('.item');
const cartList = document.querySelector('.cart-items');
const totalEl = document.querySelector('.total-sum');
const msg = document.querySelector('.order-msg');
let total = 0;

// Окно оформления и его поля
const dialog = document.querySelector('#orderDialog');
const form = dialog.querySelector('form');
const modalSum = document.querySelector('.modal-sum');
const nameInput = document.querySelector('#name');
const phoneInput = document.querySelector('#phone');
const addressInput = document.querySelector('#address');
const addressLabel = document.querySelector('#addressLabel');

// Пересчитываем корзину
function update() {
  total = 0;
  cartList.innerHTML = '';

  items.forEach(item => {
    const qty = Number(item.querySelector('.qty').textContent);
    if (qty === 0) return;
    const sum = qty * item.dataset.price;
    total += sum;
    cartList.innerHTML += `<li>${item.dataset.name} × ${qty} <span>${sum.toLocaleString('ru-RU')} ₸</span></li>`;
  });

  if (total === 0) cartList.innerHTML = '<li class="empty">Пока пусто</li>';
  totalEl.textContent = total.toLocaleString('ru-RU') + ' ₸';
}

// Нажатия на «+» и «−»
document.addEventListener('click', e => {
  const item = e.target.closest('.item');
  if (!item) return;

  const qtyEl = item.querySelector('.qty');
  let qty = Number(qtyEl.textContent);
  if (e.target.matches('.plus')) qty++;
  if (e.target.matches('.minus') && qty > 0) qty--;

  qtyEl.textContent = qty;
  msg.textContent = '';
  update();
});

// «Оформить заказ» в корзине — открываем окно
document.querySelector('.checkout').addEventListener('click', () => {
  if (total === 0) {
    msg.textContent = 'Сначала добавьте блюда в заказ';
    return;
  }
  modalSum.textContent = 'К оплате: ' + total.toLocaleString('ru-RU') + ' ₸';
  dialog.showModal();
});

// «Отмена» — закрываем окно (Esc тоже закрывает само)
document.querySelector('.cancel').addEventListener('click', () => dialog.close());

// Самовывоз — адрес не нужен
form.addEventListener('change', e => {
  if (e.target.name === 'delivery') {
    addressLabel.hidden = e.target.value === 'pickup';
    setError(addressInput, '');
  }
});

// Показать (или убрать, если text пустой) ошибку под полем
function setError(input, text) {
  input.nextElementSibling.textContent = text;
  input.classList.toggle('invalid', text !== '');
}

// Как только человек начал исправлять поле, ошибку убираем
form.addEventListener('input', e => {
  if (e.target.matches('#name, #phone, #address')) setError(e.target, '');
});

// Подтверждение заказа
form.addEventListener('submit', e => {
  e.preventDefault(); // не даём странице перезагрузиться
  let ok = true;

  const name = nameInput.value.trim();
  if (!/^[A-Za-zА-Яа-яЁё\s-]{2,}$/.test(name)) {
    setError(nameInput, 'Введите имя: только буквы, минимум 2');
    ok = false;
  }

  const digits = phoneInput.value.replace(/\D/g, ''); // оставляем только цифры
  if (digits.length !== 11 || (digits[0] !== '7' && digits[0] !== '8')) {
    setError(phoneInput, 'Введите номер, например +7 777 123 45 67');
    ok = false;
  }

  const delivery = form.elements.delivery.value === 'delivery';
  if (delivery && addressInput.value.trim().length < 5) {
    setError(addressInput, 'Укажите адрес: улица, дом, квартира');
    ok = false;
  }

  if (!ok) return;

  const sum = total.toLocaleString('ru-RU');
  items.forEach(item => item.querySelector('.qty').textContent = 0);
  form.reset();
  addressLabel.hidden = false;
  update();
  dialog.close();
  msg.textContent = `Спасибо, ${name}! Заказ на ${sum} ₸ принят. Мы позвоним вам ☕`;
});

update();
