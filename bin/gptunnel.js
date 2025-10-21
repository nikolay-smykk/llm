#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');
const ora = require('ora');
const fs = require('fs');
const path = require('path');
const GPTunnelAPI = require('../lib/gptunnel-api');
const { formatResponse, formatResponseToString } = require('../lib/formatter');

const program = new Command();

program
  .name('gptunnel')
  .description('CLI инструмент для работы с GPTunnel API')
  .version('1.0.0');

// Основная команда для чата
program
  .command('chat')
  .description('Отправить запрос к ChatGPT через GPTunnel API')
  .option('-m, --model <model>', 'Модель для использования', 'gpt-5-codex')
  .option('-k, --key <key>', 'API ключ GPTunnel')
  .option('-s, --system <message>', 'Системное сообщение')
  .option('-t, --temperature <temp>', 'Температура (0-2)', '0.7')
  .option('-j, --json', 'Вывести ответ в JSON формате')
  .option('-o, --output <file>', 'Записать вывод в файл')
  .option('-a, --append', 'Добавить в существующий файл (используется с --output)')
  .option('-i, --input <file>', 'Прочитать запрос из файла')
  .argument('[message]', 'Сообщение для отправки (если не указан --input)')
  .action(async (message, options) => {
    try {
      const apiKey = options.key || process.env.GPTUNNEL_API_KEY;
      
      if (!apiKey) {
        console.error(chalk.red('❌ Ошибка: API ключ не найден. Используйте --key или установите переменную GPTUNNEL_API_KEY'));
        process.exit(1);
      }

      // Определяем источник сообщения
      let userMessage;
      if (options.input) {
        // Читаем из файла
        const inputPath = path.resolve(options.input);
        if (!fs.existsSync(inputPath)) {
          console.error(chalk.red(`❌ Ошибка: Файл не найден: ${inputPath}`));
          process.exit(1);
        }
        userMessage = fs.readFileSync(inputPath, 'utf8').trim();
        console.log(chalk.blue(`📖 Читаю запрос из файла: ${inputPath}`));
      } else if (message) {
        // Используем переданное сообщение
        userMessage = message;
      } else {
        console.error(chalk.red('❌ Ошибка: Необходимо указать сообщение или файл с запросом (--input)'));
        process.exit(1);
      }

      if (!userMessage) {
        console.error(chalk.red('❌ Ошибка: Пустой запрос'));
        process.exit(1);
      }

      const spinner = ora('Отправка запроса...').start();
      
      const api = new GPTunnelAPI(apiKey);
      
      const messages = [];
      if (options.system) {
        messages.push({ role: 'system', content: options.system });
      }
      messages.push({ role: 'user', content: userMessage });

      const response = await api.chatCompletion({
        model: options.model,
        messages: messages,
        temperature: parseFloat(options.temperature)
      });

      spinner.stop();

      // Определяем, нужно ли записывать в файл
      if (options.output) {
        const outputPath = path.resolve(options.output);
        const outputDir = path.dirname(outputPath);
        
        // Создаем директорию, если она не существует
        if (!fs.existsSync(outputDir)) {
          fs.mkdirSync(outputDir, { recursive: true });
        }
        
        let content;
        if (options.json) {
          content = JSON.stringify(response, null, 2);
        } else {
          content = formatResponseToString(response);
        }
        
        // Добавляем заголовок с временной меткой
        const timestamp = new Date().toLocaleString();
        const header = `\n=== GPTunnel Response - ${timestamp} ===\n`;
        const fullContent = header + content + '\n';
        
        // Записываем в файл
        if (options.append) {
          fs.appendFileSync(outputPath, fullContent, 'utf8');
          console.log(chalk.green(`✅ Ответ добавлен в файл: ${outputPath}`));
        } else {
          fs.writeFileSync(outputPath, fullContent, 'utf8');
          console.log(chalk.green(`✅ Ответ записан в файл: ${outputPath}`));
        }
      }

      // Выводим на экран, если не указан только файл
      if (options.json) {
        console.log(JSON.stringify(response, null, 2));
      } else {
        formatResponse(response);
      }

    } catch (error) {
      console.error(chalk.red('❌ Ошибка:'), error.message);
      process.exit(1);
    }
  });

// Команда для интерактивного режима
program
  .command('interactive')
  .alias('i')
  .description('Интерактивный режим чата')
  .option('-m, --model <model>', 'Модель для использования', 'gpt-5-codex')
  .option('-k, --key <key>', 'API ключ GPTunnel')
  .option('-s, --system <message>', 'Системное сообщение')
  .option('-t, --temperature <temp>', 'Температура (0-2)', '0.7')
  .option('-o, --output <file>', 'Записать весь диалог в файл')
  .option('-a, --append', 'Добавить в существующий файл (используется с --output)')
  .action(async (options) => {
    try {
      const apiKey = options.key || process.env.GPTUNNEL_API_KEY;
      
      if (!apiKey) {
        console.error(chalk.red('❌ Ошибка: API ключ не найден. Используйте --key или установите переменную GPTUNNEL_API_KEY'));
        process.exit(1);
      }

      const readline = require('readline');
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });

      const api = new GPTunnelAPI(apiKey);
      const conversation = [];
      let outputPath = null;
      let sessionLog = '';
      
      if (options.system) {
        conversation.push({ role: 'system', content: options.system });
      }

      // Настраиваем запись в файл, если указана опция
      if (options.output) {
        outputPath = path.resolve(options.output);
        const outputDir = path.dirname(outputPath);
        
        // Создаем директорию, если она не существует
        if (!fs.existsSync(outputDir)) {
          fs.mkdirSync(outputDir, { recursive: true });
        }
        
        // Инициализируем файл сессии
        const timestamp = new Date().toLocaleString();
        sessionLog = `=== GPTunnel Interactive Session - ${timestamp} ===\n`;
        
        if (options.system) {
          sessionLog += `System: ${options.system}\n\n`;
        }
        
        if (!options.append) {
          fs.writeFileSync(outputPath, sessionLog, 'utf8');
        } else {
          fs.appendFileSync(outputPath, sessionLog, 'utf8');
        }
        
        console.log(chalk.green(`📝 Сессия записывается в файл: ${outputPath}`));
      }

      console.log(chalk.blue('🤖 Интерактивный режим GPTunnel'));
      console.log(chalk.gray('Введите "exit" или "quit" для выхода\n'));

      const askQuestion = () => {
        rl.question(chalk.yellow('Вы: '), async (input) => {
          if (input.toLowerCase() === 'exit' || input.toLowerCase() === 'quit') {
            console.log(chalk.blue('👋 До свидания!'));
            
            // Записываем финальную информацию в файл
            if (outputPath) {
              const endLog = `\n=== Session Ended - ${new Date().toLocaleString()} ===\n`;
              fs.appendFileSync(outputPath, endLog, 'utf8');
              console.log(chalk.green(`📝 Сессия сохранена в файл: ${outputPath}`));
            }
            
            rl.close();
            return;
          }

          if (!input.trim()) {
            askQuestion();
            return;
          }

          try {
            const spinner = ora('Думаю...').start();
            
            conversation.push({ role: 'user', content: input });
            
            const response = await api.chatCompletion({
              model: options.model,
              messages: conversation,
              temperature: parseFloat(options.temperature)
            });

            spinner.stop();
            
            const assistantMessage = response.choices[0].message.content;
            conversation.push({ role: 'assistant', content: assistantMessage });
            
            // Записываем диалог в файл, если указана опция
            if (outputPath) {
              const timestamp = new Date().toLocaleString();
              const logEntry = `[${timestamp}] Вы: ${input}\n[${timestamp}] GPTunnel: ${assistantMessage}\n\n`;
              fs.appendFileSync(outputPath, logEntry, 'utf8');
            }
            
            console.log(chalk.green('🤖 GPTunnel:'), assistantMessage);
            console.log();
            
          } catch (error) {
            console.error(chalk.red('❌ Ошибка:'), error.message);
          }
          
          askQuestion();
        });
      };

      askQuestion();

    } catch (error) {
      console.error(chalk.red('❌ Ошибка:'), error.message);
      process.exit(1);
    }
  });

// Команда для получения списка моделей
program
  .command('models')
  .description('Получить список доступных моделей')
  .option('-k, --key <key>', 'API ключ GPTunnel')
  .option('-o, --output <file>', 'Записать список моделей в файл')
  .option('-a, --append', 'Добавить в существующий файл (используется с --output)')
  .action(async (options) => {
    try {
      const apiKey = options.key || process.env.GPTUNNEL_API_KEY;
      
      if (!apiKey) {
        console.error(chalk.red('❌ Ошибка: API ключ не найден. Используйте --key или установите переменную GPTUNNEL_API_KEY'));
        process.exit(1);
      }

      const spinner = ora('Получение списка моделей...').start();
      
      const api = new GPTunnelAPI(apiKey);
      const models = await api.getModels();
      
      spinner.stop();
      
      // Записываем в файл, если указана опция
      if (options.output) {
        const outputPath = path.resolve(options.output);
        const outputDir = path.dirname(outputPath);
        
        // Создаем директорию, если она не существует
        if (!fs.existsSync(outputDir)) {
          fs.mkdirSync(outputDir, { recursive: true });
        }
        
        const timestamp = new Date().toLocaleString();
        let content = `=== GPTunnel Models - ${timestamp} ===\n\n`;
        content += '📋 Доступные модели:\n';
        models.forEach(model => {
          content += `  • ${model.id}\n`;
        });
        content += '\n';
        
        if (options.append) {
          fs.appendFileSync(outputPath, content, 'utf8');
          console.log(chalk.green(`✅ Список моделей добавлен в файл: ${outputPath}`));
        } else {
          fs.writeFileSync(outputPath, content, 'utf8');
          console.log(chalk.green(`✅ Список моделей записан в файл: ${outputPath}`));
        }
      }
      
      console.log(chalk.blue('📋 Доступные модели:'));
      models.forEach(model => {
        console.log(chalk.green(`  • ${model.id}`));
      });

    } catch (error) {
      console.error(chalk.red('❌ Ошибка:'), error.message);
      process.exit(1);
    }
  });

// Команда для проверки баланса
program
  .command('balance')
  .description('Проверить баланс аккаунта')
  .option('-k, --key <key>', 'API ключ GPTunnel')
  .option('-o, --output <file>', 'Записать информацию о балансе в файл')
  .option('-a, --append', 'Добавить в существующий файл (используется с --output)')
  .action(async (options) => {
    try {
      const apiKey = options.key || process.env.GPTUNNEL_API_KEY;
      
      if (!apiKey) {
        console.error(chalk.red('❌ Ошибка: API ключ не найден. Используйте --key или установите переменную GPTUNNEL_API_KEY'));
        process.exit(1);
      }

      const spinner = ora('Проверка баланса...').start();
      
      const api = new GPTunnelAPI(apiKey);
      const balance = await api.getBalance();
      
      spinner.stop();
      
      // Записываем в файл, если указана опция
      if (options.output) {
        const outputPath = path.resolve(options.output);
        const outputDir = path.dirname(outputPath);
        
        // Создаем директорию, если она не существует
        if (!fs.existsSync(outputDir)) {
          fs.mkdirSync(outputDir, { recursive: true });
        }
        
        const timestamp = new Date().toLocaleString();
        let content = `=== GPTunnel Balance - ${timestamp} ===\n\n`;
        content += `💰 Баланс: руб${balance.balance.toFixed(4)}\n`;
        
        if (balance.credit_limit !== undefined) {
          content += `💳 Кредитный лимит: руб${balance.credit_limit.toFixed(4)}\n`;
        }
        
        if (balance.currency) {
          content += `💱 Валюта: ${balance.currency}\n`;
        }
        
        content += '\n';
        
        if (options.append) {
          fs.appendFileSync(outputPath, content, 'utf8');
          console.log(chalk.green(`✅ Информация о балансе добавлена в файл: ${outputPath}`));
        } else {
          fs.writeFileSync(outputPath, content, 'utf8');
          console.log(chalk.green(`✅ Информация о балансе записана в файл: ${outputPath}`));
        }
      }
      
      console.log(chalk.blue('💰 Баланс:'), chalk.green(`руб${balance.balance.toFixed(4)}`));

    } catch (error) {
      console.error(chalk.red('❌ Ошибка:'), error.message);
      process.exit(1);
    }
  });

// Команда для пакетной обработки файлов
program
  .command('batch')
  .description('Обработать несколько файлов с запросами')
  .option('-m, --model <model>', 'Модель для использования', 'gpt-5-codex')
  .option('-k, --key <key>', 'API ключ GPTunnel')
  .option('-s, --system <message>', 'Системное сообщение')
  .option('-t, --temperature <temp>', 'Температура (0-2)', '0.7')
  .option('-j, --json', 'Вывести ответы в JSON формате')
  .option('-o, --output <dir>', 'Директория для сохранения ответов')
  .option('-d, --delay <ms>', 'Задержка между запросами в миллисекундах', '1000')
  .argument('<files...>', 'Файлы с запросами для обработки')
  .action(async (files, options) => {
    try {
      const apiKey = options.key || process.env.GPTUNNEL_API_KEY;
      
      if (!apiKey) {
        console.error(chalk.red('❌ Ошибка: API ключ не найден. Используйте --key или установите переменную GPTUNNEL_API_KEY'));
        process.exit(1);
      }

      if (files.length === 0) {
        console.error(chalk.red('❌ Ошибка: Необходимо указать хотя бы один файл'));
        process.exit(1);
      }

      const api = new GPTunnelAPI(apiKey);
      const delay = parseInt(options.delay);
      
      // Создаем директорию для результатов, если указана
      if (options.output) {
        const outputDir = path.resolve(options.output);
        if (!fs.existsSync(outputDir)) {
          fs.mkdirSync(outputDir, { recursive: true });
        }
        console.log(chalk.blue(`📁 Результаты будут сохранены в: ${outputDir}`));
      }

      console.log(chalk.blue(`🚀 Начинаю обработку ${files.length} файлов...`));
      console.log();

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const filePath = path.resolve(file);
        
        if (!fs.existsSync(filePath)) {
          console.error(chalk.red(`❌ Файл не найден: ${filePath}`));
          continue;
        }

        console.log(chalk.yellow(`📄 Обрабатываю файл ${i + 1}/${files.length}: ${path.basename(file)}`));
        
        try {
          const userMessage = fs.readFileSync(filePath, 'utf8').trim();
          
          if (!userMessage) {
            console.log(chalk.gray(`⚠️  Файл пустой: ${file}`));
            continue;
          }

          const spinner = ora('Отправка запроса...').start();
          
          const messages = [];
          if (options.system) {
            messages.push({ role: 'system', content: options.system });
          }
          messages.push({ role: 'user', content: userMessage });

          const response = await api.chatCompletion({
            model: options.model,
            messages: messages,
            temperature: parseFloat(options.temperature)
          });

          spinner.stop();

          // Сохраняем результат в файл, если указана директория
          if (options.output) {
            const outputDir = path.resolve(options.output);
            const baseName = path.basename(file, path.extname(file));
            const outputFile = path.join(outputDir, `${baseName}_response.txt`);
            
            let content;
            if (options.json) {
              content = JSON.stringify(response, null, 2);
            } else {
              content = formatResponseToString(response);
            }
            
            const timestamp = new Date().toLocaleString();
            const header = `=== GPTunnel Response - ${timestamp} ===\n`;
            const fullContent = header + content + '\n';
            
            fs.writeFileSync(outputFile, fullContent, 'utf8');
            console.log(chalk.green(`✅ Ответ сохранен: ${outputFile}`));
          }

          // Выводим на экран
          if (options.json) {
            console.log(JSON.stringify(response, null, 2));
          } else {
            formatResponse(response);
          }

          // Задержка между запросами (кроме последнего)
          if (i < files.length - 1 && delay > 0) {
            console.log(chalk.gray(`⏳ Ожидание ${delay}мс...`));
            await new Promise(resolve => setTimeout(resolve, delay));
          }

        } catch (error) {
          console.error(chalk.red(`❌ Ошибка при обработке файла ${file}:`), error.message);
        }
        
        console.log();
      }

      console.log(chalk.green(`🎉 Обработка завершена! Обработано ${files.length} файлов.`));

    } catch (error) {
      console.error(chalk.red('❌ Ошибка:'), error.message);
      process.exit(1);
    }
  });

program.parse();