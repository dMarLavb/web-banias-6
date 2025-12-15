const menuContainer = document.getElementById("dropdown-content");
let currentDataHash = ""; // Для відстеження змін

// Функція завантаження меню
async function loadMenu() {
  try {
    // Додаємо timestamp, щоб уникнути кешування браузером
    const response = await fetch("api/get_menu.php?t=" + Date.now());
    const data = await response.json();

    // Перетворюємо в рядок для порівняння зі старими даними
    const newDataHash = JSON.stringify(data);

    // Якщо дані не змінилися - нічого не робимо (економія ресурсів)
    if (newDataHash === currentDataHash) return;

    console.log("Отримано оновлення меню з сервера...");
    currentDataHash = newDataHash;

    // Очищаємо старе меню
    menuContainer.innerHTML = "";

    if (data.length === 0) {
      menuContainer.innerHTML = '<a href="#">Меню порожнє</a>';
      return;
    }

    // Генеруємо HTML посилань
    data.forEach((item) => {
      const link = document.createElement("a");
      link.href = item.link;
      link.textContent = item.label; // textContent безпечніше ніж innerHTML
      menuContainer.appendChild(link);
    });
  } catch (error) {
    console.error("Помилка отримання меню:", error);
  }
}

// 1. Завантажити одразу при відкритті
loadMenu();

// 2. Періодичне опитування сервера (Polling) кожні 3 секунди
setInterval(loadMenu, 3000);
