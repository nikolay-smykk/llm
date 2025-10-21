# Примеры использования GPTunnel CLI

## 🚀 Быстрый старт

### 1. Установка и настройка

```bash
# Установка пакета
npm install -g gptunnel-cli

# Установка API ключа
export GPTUNNEL_API_KEY="ваш_api_ключ"

# Проверка установки
gptunnel --version
```

### 2. Первый запрос

```bash
# Простой вопрос
gptunnel chat "Напиши функцию для сортировки массива на Python"

# С системным сообщением
gptunnel chat "Напиши код на Python" --system "Ты опытный программист"
```

## 💬 Примеры чата

### Программирование

```bash
# Генерация кода
gptunnel chat "Создай функцию для валидации email на JavaScript"

# Объяснение алгоритма
gptunnel chat "Объясни как работает алгоритм быстрой сортировки"

# Рефакторинг кода
gptunnel chat "Улучши этот код: function sum(a,b) { return a+b; }"

# Отладка
gptunnel chat "Почему этот код не работает: const arr = [1,2,3]; arr.map(x => x*2).filter(x => x > 3);"
```

### Творчество и контент

```bash
# Написание статей
gptunnel chat "Напиши краткую статью о преимуществах Node.js" --temperature 0.8

# Создание историй
gptunnel chat "Придумай короткую детективную историю" --temperature 1.2

# Поэзия
gptunnel chat "Напиши стихотворение о программировании" --temperature 1.5

# Сценарии
gptunnel chat "Напиши диалог между программистом и заказчиком" --temperature 1.0
```

### Обучение и объяснения

```bash
# Объяснение сложных концепций
gptunnel chat "Объясни принцип работы машинного обучения простыми словами"

# Помощь с математикой
gptunnel chat "Помоги решить уравнение: x² + 5x + 6 = 0"

# История
gptunnel chat "Расскажи кратко о истории развития компьютеров"

# Наука
gptunnel chat "Объясни теорию относительности Эйнштейна"
```

### Бизнес и планирование

```bash
# Планирование проектов
gptunnel chat "Создай план разработки веб-приложения для интернет-магазина"

# Анализ рынка
gptunnel chat "Проанализируй преимущества и недостатки React vs Vue.js"

# Презентации
gptunnel chat "Создай структуру презентации о преимуществах AI в бизнесе"

# Переписка
gptunnel chat "Напиши профессиональное письмо клиенту о задержке проекта"
```

## 🔄 Интерактивный режим

### Запуск интерактивного чата

```bash
# Базовый интерактивный режим
gptunnel interactive

# С системным сообщением
gptunnel interactive --system "Ты помощник по веб-разработке"

# С выбором модели
gptunnel interactive --model "gpt-5-codex" --temperature 0.5
```

### Примеры диалогов в интерактивном режиме

```
Вы: Создай простой HTML файл с формой
🤖 GPTunnel: Вот простой HTML файл с формой:

```html
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Форма</title>
</head>
<body>
    <form action="/submit" method="POST">
        <label for="name">Имя:</label>
        <input type="text" id="name" name="name" required>
        
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required>
        
        <button type="submit">Отправить</button>
    </form>
</body>
</html>
```

Вы: Добавь CSS стили для красивого оформления
🤖 GPTunnel: Добавлю CSS стили для красивого оформления формы:

```css
body {
    font-family: Arial, sans-serif;
    max-width: 500px;
    margin: 50px auto;
    padding: 20px;
    background-color: #f5f5f5;
}

form {
    background: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
    color: #333;
}

input {
    width: 100%;
    padding: 10px;
    margin-bottom: 15px;
    border: 1px solid #ddd;
    border-radius: 5px;
    box-sizing: border-box;
}

button {
    background-color: #007bff;
    color: white;
    padding: 12px 30px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
}

button:hover {
    background-color: #0056b3;
}
```
```

## 📊 Работа с моделями и балансом

### Проверка доступных моделей

```bash
# Список всех моделей
gptunnel models

# Вывод будет примерно таким:
# 📋 Доступные модели:
#   • gpt-3.5-turbo
#   • gpt-4
#   • gpt-4-turbo
#   • text-davinci-003
```

### Проверка баланса

```bash
# Проверка баланса
gptunnel balance

# Вывод будет примерно таким:
# 💰 Баланс: $12.3456
```

## 🎨 Продвинутые примеры

### Использование разных моделей

```bash
# Генерация кода с GPT-4 (по умолчанию)
gptunnel chat "Напиши функцию для валидации email" --model "gpt-5-codex"

# Сложные задачи с gpt-5-codex
gptunnel chat "Создай архитектуру микросервисов для e-commerce" --model "gpt-5-codex"

# Креативные задачи с высокой температурой
gptunnel chat "Придумай название для стартапа по AI" --model "gpt-5-codex" --temperature 1.5
```

### JSON формат ответов

```bash
# Получение ответа в JSON формате
gptunnel chat "Создай JSON с информацией о планетах" --json

# Вывод будет в формате:
# {
#   "id": "chatcmpl-...",
#   "object": "chat.completion",
#   "created": 1698753407,
#   "model": "gpt-3.5-turbo",
#   "choices": [...],
#   "usage": {...}
# }
```

### Системные сообщения

```bash
# Роль программиста
gptunnel chat "Как оптимизировать SQL запрос?" --system "Ты опытный DBA"

# Роль писателя
gptunnel chat "Напиши начало романа" --system "Ты известный писатель-фантаст"

# Роль учителя
gptunnel chat "Объясни квантовую физику" --system "Ты профессор физики, объясняющий студентам"
```

## 🔧 Полезные команды

### Создание алиасов

```bash
# Добавьте в ~/.bashrc или ~/.zshrc
alias gpt="gptunnel chat"
alias gpti="gptunnel interactive"

# Теперь можно использовать:
gpt "Привет!"
gpti
```

### Скрипты для автоматизации

```bash
#!/bin/bash
# script.sh - автоматическая генерация документации

echo "Генерация документации для API..."
gptunnel chat "Создай документацию для REST API с эндпоинтами /users, /posts, /comments" --system "Ты технический писатель" > api_docs.md

echo "Документация создана в api_docs.md"
```

### Интеграция с другими инструментами

```bash
# Использование в pipe
echo "Создай README для проекта" | gptunnel chat

# Сохранение в файл
gptunnel chat "Напиши план тестирования" > test_plan.md

# Использование в скриптах
RESPONSE=$(gptunnel chat "Сгенерируй случайный пароль" --json)
echo $RESPONSE | jq '.choices[0].message.content'
```

## 🚨 Обработка ошибок

### Типичные ошибки и решения

```bash
# Ошибка: API ключ не найден
# Решение: Установите переменную окружения
export GPTUNNEL_API_KEY="ваш_ключ"

# Ошибка: Модель не найдена
# Решение: Проверьте доступные модели
gptunnel models

# Ошибка: Недостаточно средств
# Решение: Пополните баланс на gptunnel.ru
gptunnel balance
```

## 💡 Советы по использованию

1. **Используйте системные сообщения** для получения более точных ответов
2. **Настраивайте температуру** в зависимости от задачи (0.1-0.3 для точности, 1.0-1.5 для креативности)
3. **Проверяйте баланс** перед длительными сессиями
4. **Используйте интерактивный режим** для сложных диалогов
5. **Сохраняйте важные ответы** в файлы для дальнейшего использования
