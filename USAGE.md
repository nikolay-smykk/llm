# Руководство по использованию GPTunnel CLI

## 🎯 Основные команды

### `gptunnel chat` - Отправка запросов к ChatGPT

```bash
# Базовое использование
gptunnel chat "Ваш вопрос здесь"

# С параметрами
gptunnel chat "Напиши код на Python" \
  --model "gpt-5-codex" \
  --system "Ты опытный программист" \
  --temperature 0.5 \
  --json
```

**Параметры:**
- `-m, --model` - Модель (по умолчанию: gpt-5-codex)
- `-k, --key` - API ключ
- `-s, --system` - Системное сообщение
- `-t, --temperature` - Температура (0-2)
- `-j, --json` - JSON формат ответа

### `gptunnel interactive` - Интерактивный режим

```bash
# Запуск интерактивного чата
gptunnel interactive

# С настройками
gptunnel interactive \
  --model "gpt-5-codex" \
  --system "Ты помощник по программированию" \
  --temperature 0.7
```

**Управление:**
- Введите сообщение и нажмите Enter
- Введите `exit` или `quit` для выхода
- Используйте Ctrl+C для принудительного выхода

### `gptunnel models` - Список моделей

```bash
# Показать все доступные модели
gptunnel models

# С API ключом
gptunnel models --key "ваш_ключ"
```

### `gptunnel balance` - Проверка баланса

```bash
# Проверить баланс
gptunnel balance

# С API ключом
gptunnel balance --key "ваш_ключ"
```

## 🔧 Настройка

### Переменные окружения

```bash
# Установка API ключа
export GPTUNNEL_API_KEY="ваш_api_ключ"

# Режим отладки
export DEBUG=1
```

### Алиасы

```bash
# Добавьте в ~/.bashrc или ~/.zshrc
alias gpt="gptunnel chat"
alias gpti="gptunnel interactive"
alias gptm="gptunnel models"
alias gptb="gptunnel balance"
```

## 💡 Примеры использования

### Программирование

```bash
# Генерация кода (GPT-4 по умолчанию)
gptunnel chat "Создай REST API на Express.js" --system "Ты опытный Node.js разработчик"

# Объяснение кода
gptunnel chat "Объясни этот код: $(cat script.js)"

# Рефакторинг
gptunnel chat "Улучши этот код: function sum(a,b) { return a+b; }"
```

### Творчество

```bash
# Написание текстов
gptunnel chat "Напиши статью о AI" --temperature 0.8

# Создание историй
gptunnel chat "Придумай детективную историю" --temperature 1.2

# Поэзия
gptunnel chat "Напиши стихотворение о программировании" --temperature 1.5
```

### Обучение

```bash
# Объяснение концепций
gptunnel chat "Объясни машинное обучение простыми словами"

# Помощь с задачами
gptunnel chat "Помоги решить уравнение: x² + 5x + 6 = 0"

# Планирование
gptunnel chat "Создай план изучения JavaScript"
```

## 🚀 Продвинутое использование

### Интеграция со скриптами

```bash
#!/bin/bash
# Генерация документации
echo "Создание документации..."
gptunnel chat "Создай README для проекта" > README.md

# Анализ кода
echo "Анализ кода..."
gptunnel chat "Проанализируй этот код: $(cat main.js)" --system "Ты code reviewer"
```

### Использование в pipe

```bash
# Обработка файла
cat input.txt | gptunnel chat "Переведи на английский"

# Сохранение результата
gptunnel chat "Создай план проекта" > project_plan.md
```

### JSON обработка

```bash
# Получение JSON ответа
RESPONSE=$(gptunnel chat "Создай JSON с данными" --json)

# Извлечение контента
echo $RESPONSE | jq '.choices[0].message.content'
```

## 🎨 Форматирование ответов

### Обычный режим
- Цветной вывод
- Статистика токенов
- Информация о модели
- Причина завершения

### JSON режим
- Полный ответ API
- Структурированные данные
- Подходит для автоматизации

## 🔍 Отладка

### Включение отладки

```bash
# Установка переменной
export DEBUG=1

# Запуск команды
gptunnel chat "Тест"
```

### Проверка подключения

```bash
# Тест API ключа
gptunnel models

# Проверка баланса
gptunnel balance
```

## ⚠️ Ограничения

### Лимиты API
- Соблюдайте лимиты GPTunnel API
- Следите за балансом аккаунта
- Используйте разумные значения температуры

### Производительность
- Большие запросы могут занимать время
- Используйте таймауты для длительных операций
- Кэшируйте часто используемые ответы

## 🆘 Поддержка

### Частые проблемы

1. **Ошибка "API ключ не найден"**
   ```bash
   export GPTUNNEL_API_KEY="ваш_ключ"
   ```

2. **Ошибка "Модель не найдена"**
   ```bash
   gptunnel models
   ```

3. **Ошибка сети**
   ```bash
   # Проверьте подключение
   ping gptunnel.ru
   ```

### Получение помощи

```bash
# Справка по команде
gptunnel --help
gptunnel chat --help

# Информация о версии
gptunnel --version
```

## 📚 Дополнительные ресурсы

- [GPTunnel API Документация](https://docs.gptunnel.ru/)
- [Примеры использования](examples.md)
- [Инструкция по установке](INSTALL.md)
- [README](README.md)
