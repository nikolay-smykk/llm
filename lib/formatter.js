const chalk = require('chalk');

/**
 * Форматирование ответа от ChatGPT в строку (без цветов)
 * @param {Object} response - Ответ от API
 * @returns {string} Отформатированный ответ
 */
function formatResponseToString(response) {
  if (!response || !response.choices || !response.choices[0]) {
    return '❌ Получен некорректный ответ от API';
  }

  const choice = response.choices[0];
  const message = choice.message;
  const usage = response.usage;

  let result = '🤖 Ответ:\n';
  result += message.content + '\n\n';

  // Добавляем информацию об использовании токенов
  if (usage) {
    result += '📊 Статистика:\n';
    result += `  • Промпт токены: ${usage.prompt_tokens}\n`;
    result += `  • Ответ токены: ${usage.completion_tokens}\n`;
    result += `  • Всего токенов: ${usage.total_tokens}\n`;
    
    if (usage.total_cost) {
      result += `  • Стоимость: $${usage.total_cost.toFixed(6)}\n`;
    }
    result += '\n';
  }

  // Добавляем информацию о модели
  if (response.model) {
    result += `🔧 Модель: ${response.model}\n`;
  }
  
  // Добавляем дополнительную информацию о запросе
  if (response.id) {
    result += `🆔 ID запроса: ${response.id}\n`;
  }
  
  if (response.created) {
    const date = new Date(response.created * 1000);
    result += `⏰ Время: ${date.toLocaleString()}\n`;
  }

  // Добавляем причину завершения
  if (choice.finish_reason) {
    const reason = getFinishReasonText(choice.finish_reason);
    result += `🏁 Завершение: ${reason}\n`;
  }

  return result;
}

/**
 * Форматирование ответа от ChatGPT
 * @param {Object} response - Ответ от API
 */
function formatResponse(response) {
  if (!response || !response.choices || !response.choices[0]) {
    console.log(chalk.red('❌ Получен некорректный ответ от API'));
    return;
  }

  const choice = response.choices[0];
  const message = choice.message;
  const usage = response.usage;

  // Выводим основной ответ
  console.log(chalk.green('🤖 Ответ:'));
  console.log(chalk.white(message.content));
  console.log();

  // Выводим информацию об использовании токенов
  if (usage) {
    console.log(chalk.blue('📊 Статистика:'));
    console.log(chalk.gray(`  • Промпт токены: ${usage.prompt_tokens}`));
    console.log(chalk.gray(`  • Ответ токены: ${usage.completion_tokens}`));
    console.log(chalk.gray(`  • Всего токенов: ${usage.total_tokens}`));
    
    if (usage.total_cost) {
      console.log(chalk.gray(`  • Стоимость: $${usage.total_cost.toFixed(6)}`));
    }
    console.log();
  }

  // Выводим информацию о модели
  if (response.model) {
    console.log(chalk.blue(`🔧 Модель: ${response.model}`));
  }
  
  // Выводим дополнительную информацию о запросе
  if (response.id) {
    console.log(chalk.gray(`🆔 ID запроса: ${response.id}`));
  }
  
  if (response.created) {
    const date = new Date(response.created * 1000);
    console.log(chalk.gray(`⏰ Время: ${date.toLocaleString()}`));
  }

  // Выводим причину завершения
  if (choice.finish_reason) {
    const reason = getFinishReasonText(choice.finish_reason);
    console.log(chalk.blue(`🏁 Завершение: ${reason}`));
  }
}

/**
 * Получение текстового описания причины завершения
 * @param {string} reason - Причина завершения
 * @returns {string} Текстовое описание
 */
function getFinishReasonText(reason) {
  const reasons = {
    'stop': 'Обычное завершение',
    'length': 'Достигнуто максимальное количество токенов',
    'content_filter': 'Фильтр контента',
    'null': 'Неизвестная причина'
  };
  
  return reasons[reason] || reason;
}

/**
 * Форматирование списка моделей
 * @param {Array} models - Список моделей
 */
function formatModels(models) {
  if (!models || models.length === 0) {
    console.log(chalk.red('❌ Модели не найдены'));
    return;
  }

  console.log(chalk.blue('📋 Доступные модели:'));
  models.forEach((model, index) => {
    const name = model.id || model;
    const description = model.description || '';
    
    console.log(chalk.green(`  ${index + 1}. ${name}`));
    if (description) {
      console.log(chalk.gray(`     ${description}`));
    }
  });
}

/**
 * Форматирование информации о балансе
 * @param {Object} balance - Информация о балансе
 */
function formatBalance(balance) {
  if (!balance) {
    console.log(chalk.red('❌ Информация о балансе недоступна'));
    return;
  }

  console.log(chalk.blue('💰 Информация о балансе:'));
  
  if (balance.balance !== undefined) {
    const balanceColor = balance.balance > 0 ? chalk.green : chalk.red;
    console.log(balanceColor(`  • Текущий баланс: $${balance.balance.toFixed(4)}`));
  }
  
  if (balance.credit_limit !== undefined) {
    console.log(chalk.gray(`  • Кредитный лимит: $${balance.credit_limit.toFixed(4)}`));
  }
  
  if (balance.currency) {
    console.log(chalk.gray(`  • Валюта: ${balance.currency}`));
  }
}

/**
 * Форматирование ошибки
 * @param {Error} error - Ошибка
 */
function formatError(error) {
  console.log(chalk.red('❌ Ошибка:'));
  console.log(chalk.red(error.message));
  
  if (error.stack && process.env.DEBUG) {
    console.log(chalk.gray('\nСтек ошибки:'));
    console.log(chalk.gray(error.stack));
  }
}

/**
 * Форматирование JSON ответа
 * @param {Object} data - Данные для форматирования
 */
function formatJSON(data) {
  console.log(JSON.stringify(data, null, 2));
}

/**
 * Форматирование прогресса
 * @param {string} message - Сообщение о прогрессе
 * @param {number} [percentage] - Процент выполнения
 */
function formatProgress(message, percentage) {
  if (percentage !== undefined) {
    const bar = createProgressBar(percentage);
    console.log(chalk.blue(`${message} ${bar} ${percentage}%`));
  } else {
    console.log(chalk.blue(message));
  }
}

/**
 * Создание прогресс-бара
 * @param {number} percentage - Процент выполнения
 * @returns {string} Прогресс-бар
 */
function createProgressBar(percentage) {
  const length = 20;
  const filled = Math.round((percentage / 100) * length);
  const empty = length - filled;
  
  return `[${'█'.repeat(filled)}${'░'.repeat(empty)}]`;
}

/**
 * Форматирование таблицы
 * @param {Array} headers - Заголовки таблицы
 * @param {Array} rows - Строки таблицы
 */
function formatTable(headers, rows) {
  if (!headers || !rows || rows.length === 0) {
    console.log(chalk.red('❌ Нет данных для отображения'));
    return;
  }

  // Вычисляем ширину колонок
  const columnWidths = headers.map((header, index) => {
    const maxWidth = Math.max(
      header.length,
      ...rows.map(row => String(row[index] || '').length)
    );
    return Math.min(maxWidth, 50); // Ограничиваем максимальную ширину
  });

  // Выводим заголовки
  const headerRow = headers.map((header, index) => 
    header.padEnd(columnWidths[index])
  ).join(' | ');
  console.log(chalk.blue(headerRow));
  
  // Выводим разделитель
  const separator = columnWidths.map(width => '-'.repeat(width)).join('-|-');
  console.log(chalk.gray(separator));
  
  // Выводим строки данных
  rows.forEach(row => {
    const dataRow = row.map((cell, index) => 
      String(cell || '').padEnd(columnWidths[index])
    ).join(' | ');
    console.log(chalk.white(dataRow));
  });
}

module.exports = {
  formatResponse,
  formatResponseToString,
  formatModels,
  formatBalance,
  formatError,
  formatJSON,
  formatProgress,
  formatTable
};
