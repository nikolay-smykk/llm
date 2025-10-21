# Настройка Continue с GPTunnel API

Это руководство поможет вам настроить плагин Continue для использования вашего GPTunnel API.

## 📋 Предварительные требования

1. **API ключ GPTunnel** - получите его на [gptunnel.ru](https://gptunnel.ru/)
2. **Установленный Continue** - следуйте инструкциям на [docs.continue.dev](https://docs.continue.dev/ide-extensions/install)

## 🚀 Установка Continue

### VS Code

1. Откройте VS Code
2. Перейдите в Extensions (Ctrl+Shift+X)
3. Найдите "Continue" и установите расширение
4. Переместите Continue в правую боковую панель для лучшего опыта

### JetBrains IDEs

1. Откройте настройки IDE (File → Settings)
2. Перейдите в Plugins
3. Найдите "Continue" и установите
4. Перезапустите IDE

## ⚙️ Настройка GPTunnel API

### 1. Установка переменной окружения

Установите ваш API ключ GPTunnel:

```bash
# Linux/macOS
export GPTUNNEL_API_KEY="ваш_api_ключ_здесь"

# Windows (PowerShell)
$env:GPTUNNEL_API_KEY="ваш_api_ключ_здесь"

# Windows (Command Prompt)
set GPTUNNEL_API_KEY=ваш_api_ключ_здесь
```

### 2. Копирование конфигурации

Скопируйте файл `continue_config.json` в папку конфигурации Continue:

#### VS Code
```bash
# macOS
cp continue_config.json ~/.continue/config.json

# Linux
cp continue_config.json ~/.continue/config.json

# Windows
copy continue_config.json %USERPROFILE%\.continue\config.json
```

#### JetBrains
```bash
# macOS
cp continue_config.json ~/Library/Application\ Support/JetBrains/Continue/config.json

# Linux
cp continue_config.json ~/.config/JetBrains/Continue/config.json

# Windows
copy continue_config.json %APPDATA%\JetBrains\Continue\config.json
```

### 3. Альтернативный способ (через Continue UI)

1. Откройте Continue в вашем IDE
2. Нажмите на иконку настроек (⚙️)
3. Выберите "Open config.json"
4. Замените содержимое файла на содержимое `continue_config.json`
5. Сохраните файл

## 🎯 Доступные модели

После настройки в Continue будут доступны следующие модели:

- **GPTunnel GPT-5 Codex** - современная модель для генерации кода (рекомендуется)
- **GPTunnel GPT-4** - мощная модель для сложных задач
- **GPTunnel GPT-4 Turbo** - улучшенная версия GPT-4
- **GPTunnel GPT-3.5 Turbo** - быстрая и экономичная модель

## 🔧 Дополнительные настройки

### Кастомные команды

В конфигурации включены полезные команды:

- `gptunnel-balance` - проверка баланса аккаунта
- `gptunnel-models` - список доступных моделей

### Эмбеддинги

Настроены эмбеддинги через GPTunnel API для лучшего понимания контекста кода.

### Шаблоны сообщений

Используется шаблон `chatml` для совместимости с OpenAI API форматом.

## 🧪 Проверка работы

1. Откройте Continue в вашем IDE
2. Выберите модель "GPTunnel GPT-5 Codex" из выпадающего списка
3. Отправьте тестовое сообщение: "Привет! Можешь написать простую функцию на Python?"
4. Если получили ответ - настройка прошла успешно!

## 🐛 Устранение неполадок

### Плагин не отвечает / не приходит ответ

1. **Проверьте API ключ**:
   ```bash
   # Проверьте, что переменная окружения установлена
   echo $GPTUNNEL_API_KEY  # Linux/macOS
   echo $env:GPTUNNEL_API_KEY  # Windows PowerShell
   ```

2. **Попробуйте упрощенную конфигурацию**:
   ```bash
   # Используйте упрощенную версию для тестирования
   cp continue_config_simple.json ~/.continue/config.json
   ```

3. **Проверьте логи Continue**:
   - Откройте Continue в IDE
   - Нажмите на иконку настроек (⚙️)
   - Выберите "View Logs" для просмотра ошибок

4. **Проверьте баланс API**:
   ```bash
   # Используйте ваш CLI для проверки
   gptunnel balance
   ```

### Ошибка "API key not found"

```bash
# Убедитесь, что переменная окружения установлена
echo $GPTUNNEL_API_KEY  # Linux/macOS
echo $env:GPTUNNEL_API_KEY  # Windows PowerShell
```

### Ошибка "Model not found"

1. Убедитесь, что файл конфигурации скопирован правильно
2. Перезапустите IDE
3. Проверьте, что API ключ действителен

### Ошибка сети

1. Проверьте подключение к интернету
2. Убедитесь, что API ключ активен на [gptunnel.ru](https://gptunnel.ru/)
3. Проверьте баланс аккаунта

### Тестирование API напрямую

Перед настройкой Continue проверьте, что API работает:

```bash
# Тест через ваш CLI
gptunnel chat "Привет, это тест" --model "gpt-4"

# Или через curl
curl -X POST "https://gptunnel.ru/v1/chat/completions" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-4",
    "messages": [{"role": "user", "content": "Привет"}]
  }'
```

## 📊 Мониторинг использования

Используйте команду `gptunnel-balance` в Continue для проверки:
- Оставшегося баланса
- Использованных токенов
- Стоимости запросов

## 🔄 Обновление конфигурации

При изменении API ключа или добавлении новых моделей:

1. Обновите переменную окружения `GPTUNNEL_API_KEY`
2. Обновите файл конфигурации Continue
3. Перезапустите IDE

## 📞 Поддержка

Если возникли проблемы:

1. Проверьте [документацию Continue](https://docs.continue.dev/)
2. Обратитесь к [документации GPTunnel](https://docs.gptunnel.ru/)
3. Создайте Issue в репозитории проекта

---

**Готово! Теперь вы можете использовать GPTunnel API через Continue для удобной работы с AI в вашем IDE.** 🚀
