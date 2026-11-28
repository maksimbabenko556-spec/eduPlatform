const API_KEY = "ВСТАВЬТЕ_ВАШ_КЛЮЧ_СЮДА"; 

const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');
const solveBtn = document.getElementById('solveBtn');
const taskType = document.getElementById('taskType');
const extraPrompt = document.getElementById('extraPrompt');
const loading = document.getElementById('loading');
const resultBox = document.getElementById('resultBox');
const resultText = document.getElementById('resultText');

let base64Image = "";
let mimeType = "";

// 1. Показываем предпросмотр фото и переводим его в Base64 при выборе файла
imageInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (!file) return;

    mimeType = file.type;
    const reader = new FileReader();

    reader.onload = function(e) {
        preview.src = e.target.result;
        preview.style.display = 'block';
        // Отрезаем префикс "data:image/jpeg;base64,", оставляем только сам код картинки
        base64Image = e.target.result.split(',')[1];
    };

    reader.readAsDataURL(file);
});

// 2. Обработка нажатия на кнопку "Помочь!"
solveBtn.addEventListener('click', async function() {
    if (!base64Image && !extraPrompt.value.trim()) {
        alert("Пожалуйста, загрузите фото или напишите вопрос!");
        return;
    }

    // Формируем инструкцию для нейросети в зависимости от выбранного режима
    let instruction = "";
    switch (taskType.value) {
        case "solve":
            instruction = "Ты добрый репетитор. Реши пример или задачу с картинки. Напиши решение по шагам простым и понятным языком, а в конце выдели итоговый ответ.";
            break;
        case "translate_ru_en":
            instruction = "Распознай весь русский текст на этом изображении и качественно переведи его на английский язык. Выведи сначала распознанный оригинал, затем перевод.";
            break;
        case "translate_en_ru":
            instruction = "Распознай весь английский текст на этом изображении и качественно переведи его на русский язык. Выведи сначала распознанный оригинал, затем перевод.";
            break;
        case "explain":
            instruction = "Подробно и понятно объясни, что изображено на этой картинке, и помоги разобраться в теме.";
            break;
    }

    if (extraPrompt.value.trim()) {
        instruction += " Дополнительное пожелание пользователя: " + extraPrompt.value;
    }

    // Показываем индикатор загрузки
    loading.style.display = 'block';
    resultBox.style.display = 'none';
    solveBtn.disabled = true;

    try {
        // Собираем тело запроса
        const parts = [{ text: instruction }];
        if (base64Image) {
            parts.push({
                inline_data: {
                    mime_type: mimeType,
                    data: base64Image
                }
            });
        }

        // Отправляем запрос к модели Gemini 2.5 Flash
        const response = await fetch(`https://googleapis.com{API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: parts }]
            })
        });

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        // Достаем текст ответа
        const aiResponse = data.candidates[0].content.parts[0].text;
        resultText.textContent = aiResponse;
        resultBox.style.display = 'block';

    } catch (error) {
        alert("Ошибка: " + error.message);
    } finally {
        loading.style.display = 'none';
        solveBtn.disabled = false;
    }
});