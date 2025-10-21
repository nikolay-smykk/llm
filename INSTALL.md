# Установка GPTunnel CLI

## 🚀 Быстрая установка

### 1. Установка через npm (рекомендуется)

```bash
npm install -g gptunnel-cli
```

### 2. Установка из исходного кода

```bash
# Клонирование репозитория
git clone https://github.com/your-username/gptunnel-cli.git
cd gptunnel-cli

# Установка зависимостей
npm install

# Глобальная установка
npm run install-global
```

## 🔑 Настройка API ключа

### Способ 1: Переменная окружения (рекомендуется)

```bash
# Linux/macOS
export GPTUNNEL_API_KEY="ваш_api_ключ"

# Windows (PowerShell)
$env:GPTUNNEL_API_KEY="ваш_api_ключ"

# Windows (CMD)
set GPTUNNEL_API_KEY=ваш_api_ключ
```

### Способ 2: Постоянная настройка

```bash
# Добавьте в ~/.bashrc, ~/.zshrc или ~/.profile
echo 'export GPTUNNEL_API_KEY="ваш_api_ключ"' >> ~/.bashrc
source ~/.bashrc
```

### Способ 3: Передача через параметр

```bash
gptunnel chat "Привет" --key "ваш_api_ключ"
```

## ✅ Проверка установки

```bash
# Проверка версии
gptunnel --version

# Проверка справки
gptunnel --help

# Тестовый запрос (требует API ключ)
gptunnel chat "Привет!"
```

## 🗑️ Удаление

```bash
# Удаление глобального пакета
npm uninstall -g gptunnel-cli

# Или используйте скрипт
npm run uninstall-global
```

## 🔧 Требования

- Node.js версии 14.0.0 или выше
- npm или yarn
- Активный API ключ GPTunnel

## 🐛 Устранение проблем

### Ошибка "команда не найдена"

```bash
# Проверьте, что npm глобальные пакеты в PATH
npm config get prefix

# Добавьте путь в PATH (Linux/macOS)
export PATH="$(npm config get prefix)/bin:$PATH"
```

### Ошибка прав доступа

```bash
# Используйте sudo (не рекомендуется)
sudo npm install -g gptunnel-cli

# Или настройте npm для работы без sudo
npm config set prefix ~/.npm-global
export PATH=~/.npm-global/bin:$PATH
```

### Проблемы с Node.js

```bash
# Обновите Node.js до последней версии
# Используйте nvm для управления версиями
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install node
nvm use node
```
