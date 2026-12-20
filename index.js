let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

// Получаем основные элементы страницы и шаблон задачи
const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const template = document.querySelector("#to-do__item-template");
const itemTemplate = template.content.querySelector(".to-do__item");

// Загружаем сохранённые задачи или используем исходный массив
function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks !== null) {
    return JSON.parse(savedTasks);
  }

  return items;
}

// Создаём элемент задачи из шаблона и добавляем обработчики событий
function createItem(item) {
  const clone = itemTemplate.cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  // Удаляем задачу и сохраняем обновлённый список
  deleteButton.addEventListener("click", function () {
    clone.remove();
    items = getTasksFromDOM();
    saveTasks(items);
  });

  // Копируем текущую задачу в начало списка
  duplicateButton.addEventListener("click", function () {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);

    listElement.prepend(newItem);
    items = getTasksFromDOM();
    saveTasks(items);
  });

  // Включаем редактирование текста задачи и переводим на него фокус
  editButton.addEventListener("click", function () {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  // Завершаем редактирование и сохраняем изменения
  textElement.addEventListener("blur", function () {
    textElement.setAttribute("contenteditable", "false");
    items = getTasksFromDOM();
    saveTasks(items);
  });

  return clone;
}

// Собираем текущий список задач из DOM
function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  itemsNamesElements.forEach(function (element) {
    tasks.push(element.textContent);
  });

  return tasks;
}

// Сохраняем массив задач в локальное хранилище
function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Добавляем новую задачу при отправке формы
function handleFormSubmit(event) {
  event.preventDefault();

  const item = inputElement.value.trim();

  // Не добавляем пустую задачу
  if (item === "") {
    return;
  }

  listElement.prepend(createItem(item));
  items = getTasksFromDOM();
  saveTasks(items);
  inputElement.value = "";
}

// Устанавливаем обработчик отправки формы
formElement.addEventListener("submit", handleFormSubmit);

// Загружаем задачи и отображаем их на странице
items = loadTasks();

items.forEach(function (item) {
  listElement.append(createItem(item));
});