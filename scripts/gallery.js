const dialog = document.querySelector('#photoDialog');
const bigImg = dialog.querySelector('img');

// Клик по фото — открываем его крупно
document.querySelectorAll('.photo img').forEach(img => {
  img.addEventListener('click', () => {
    bigImg.src = img.src;
    bigImg.alt = img.alt;
    dialog.showModal();
  });
});

// Клик в любое место окна закрывает его (Esc тоже работает сам)
dialog.addEventListener('click', () => dialog.close());
