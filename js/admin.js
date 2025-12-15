const container = document.getElementById("inputs-container");
const statusMsg = document.getElementById("status-msg");

// 1. Функція додавання рядка (inputs) для пункту меню
function addMenuItem(labelValue = "", linkValue = "") {
  const div = document.createElement("div");
  div.className = "menu-row";

  div.innerHTML = `
        <input type="text" placeholder="Назва (напр. Головна)" class="label-input" value="${labelValue}">
        <input type="text" placeholder="URL (напр. index.html)" class="link-input" value="${linkValue}">
        <button onclick="this.parentElement.remove()" class="btn remove-btn">Видалити</button>
    `;
  container.appendChild(div);
}

// 2. Функція збору даних та відправки на сервер
async function saveMenuToServer() {
  const rows = document.querySelectorAll(".menu-row");
  const menuData = [];

  rows.forEach((row) => {
    const label = row.querySelector(".label-input").value.trim();
    const link = row.querySelector(".link-input").value.trim();

    if (label && link) {
      menuData.push({ label, link });
    }
  });

  statusMsg.innerText = "Збереження...";
  statusMsg.style.color = "blue";

  try {
    const response = await fetch("api/save_menu.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(menuData),
    });

    if (response.ok) {
      const result = await response.json();
      statusMsg.innerText = result.message;
      statusMsg.style.color = "green";
    } else {
      throw new Error("Помилка сервера");
    }
  } catch (error) {
    console.error(error);
    statusMsg.innerText = "Помилка з'єднання з сервером!";
    statusMsg.style.color = "red";
  }
}

// Початкова ініціалізація: додаємо одне пусте поле
addMenuItem();
