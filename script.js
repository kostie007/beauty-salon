
const serviceSelect = document.getElementById("service");
const masterSelect = document.getElementById("master");
const dateInput = document.getElementById("date");
const timeGrid = document.getElementById("timeGrid");
const selectedTimeInput = document.getElementById("selectedTime");
const bookingForm = document.getElementById("bookingForm");
const successMessage = document.getElementById("successMessage");

// Список мастеров и их услуг
const masters = {
    "Маникюр": ["Анна"],
    "Педикюр": ["Екатерина"],
    "Стрижка": ["Мария"],
    "Окрашивание": ["Мария"]
};

// Доступное время для записи
const workingHours = [
    "10:00", "11:00", "12:00",
    "13:00", "14:00", "15:00",
    "16:00", "17:00"
];

// Устанавливаем минимальную дату — сегодня
const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

dateInput.min = localToday;

// Обновляем список мастеров при выборе услуги
serviceSelect.addEventListener("change", function () {
    masterSelect.innerHTML = '<option value="">Выберите мастера</option>';

    const selectedService = serviceSelect.value;

    if (masters[selectedService]) {
        masters[selectedService].forEach(function (master) {
            const option = document.createElement("option");
            option.value = master;
            option.textContent = master;
            masterSelect.appendChild(option);
        });
    }

    clearTime();
});

// Очищаем выбранное время
function clearTime() {
    selectedTimeInput.value = "";
    timeGrid.innerHTML =
        '<p class="time-hint">Выберите дату и мастера, чтобы увидеть время</p>';
}

// Показываем свободное время
function showAvailableTimes() {
    timeGrid.innerHTML = "";
    selectedTimeInput.value = "";

    const date = dateInput.value;
    const master = masterSelect.value;

    if (!date || !master) {
        clearTime();
        return;
    }

    workingHours.forEach(function (time) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "time-slot";
        button.textContent = time;

        button.addEventListener("click", function () {
            document.querySelectorAll(".time-slot").forEach(function (slot) {
                slot.classList.remove("selected");
            });

            button.classList.add("selected");
            selectedTimeInput.value = time;
        });

        timeGrid.appendChild(button);
    });
}

// При изменении мастера или даты обновляем время
masterSelect.addEventListener("change", showAvailableTimes);
dateInput.addEventListener("change", showAvailableTimes);

// Кнопки записи в карточках услуг
document.querySelectorAll(".service-book").forEach(function (button) {
    button.addEventListener("click", function () {
        const service = button.dataset.service;

        serviceSelect.value = service;
        serviceSelect.dispatchEvent(new Event("change"));

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Проверка и подтверждение демонстрационной записи
bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const service = serviceSelect.value;
    const master = masterSelect.value;
    const date = dateInput.value;
    const time = selectedTimeInput.value;
    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!service || !master || !date || !time || !name || !phone) {
        alert("Пожалуйста, заполните все поля и выберите время.");
        return;
    }

    const formattedDate = new Date(date + "T12:00:00")
        .toLocaleDateString("ru-RU");

    successMessage.hidden = false;

    successMessage.innerHTML = `
        <strong>✓ Заявка оформлена!</strong><br>
        Имя: ${escapeHTML(name)}<br>
        Телефон: ${escapeHTML(phone)}<br>
        Услуга: ${escapeHTML(service)}<br>
        Мастер: ${escapeHTML(master)}<br>
        Дата: ${formattedDate}<br>
        Время: ${time}<br><br>
        <strong>Это демонстрация.</strong>
        Реальная запись пока не сохраняется.
    `;

    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// Защита текста пользователя при выводе
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function (character) {
        const symbols = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return symbols[character];
    });
}
