// 1. Находим элементы на странице
const image = document.getElementById("image");
const quote = document.getElementById("quote");
const button = document.querySelector(".main__button");

// 2. Массивы по заданию
const begining = [
    'Кто рано встает, ',
    'Не бойся ошибаться, ',
    'Когда меня рожали, ',
    'Каждый может кинуть камень в волка, ',
    'Нельзя стоять, когда другие работают, ',
    'Иногда, жизнь — это жизнь, '
];

const ending = [
    'тот потом пожалеет о своем решении.',
    'собственно, тогда я и родился.',
    'но не каждый может кинуть волка в камень.',
    'надо лежать.',
    'а ты в ней — иногда.',
    'бойся не ошибаться.'
];

const images = ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png'];

// Переменные для хранения текущего выбора
let randomImg;
let randomQuote;

// 3. Функция случайного выбора (используем Math.random)
function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// 4. Логика смены контента
function hide() {
    // Убираем класс show, чтобы сработала CSS анимация (opacity: 0)
    image.classList.remove('show');
    quote.classList.remove('show');
    
    // Пока элементы невидимы, генерируем новые данные
    randomImg = getRandomElement(images);
    randomQuote = getRandomElement(begining) + getRandomElement(ending);
    
    // Ждем 0.5 сек (время transition в CSS) и показываем результат
    setTimeout(show, 500);
}

function show() {
    // Настройка шрифта в зависимости от длины текста
    if (randomQuote.length <= 48) {
        quote.style.fontSize = '42px';
        quote.style.justifyContent = 'center';
    } else {
        quote.style.fontSize = '';
        quote.style.justifyContent = '';
    }

    // ОБНОВЛЕНИЕ КОНТЕНТА (Тут была заглушка)
    image.src = 'images/' + randomImg;
    quote.textContent = randomQuote; // Вставляем новую цитату в HTML

    // Возвращаем видимость
    image.classList.add('show');
    quote.classList.add('show');
}

// 5. Запуск по кнопке
button.addEventListener('click', hide);