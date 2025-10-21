const axios = require('axios');

class GPTunnelAPI {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'https://gptunnel.ru/v1';
    
    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Authorization': apiKey,
        'Content-Type': 'application/json'
      },
      timeout: 30000
    });
  }

  /**
   * Отправка запроса к ChatGPT
   * @param {Object} options - Параметры запроса
   * @param {string} options.model - Модель для использования
   * @param {Array} options.messages - Массив сообщений
   * @param {number} [options.temperature=0.7] - Температура
   * @param {number} [options.max_tokens] - Максимальное количество токенов
   * @param {boolean} [options.stream=false] - Потоковый режим
   * @returns {Promise<Object>} Ответ от API
   */
  async chatCompletion(options) {
    try {
      const response = await this.client.post('/chat/completions', {
        model: options.model,
        messages: options.messages,
        temperature: options.temperature || 0.7,
        max_tokens: options.max_tokens,
        stream: options.stream || false
      });

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Получение списка доступных моделей
   * @returns {Promise<Array>} Список моделей
   */
  async getModels() {
    try {
      const response = await this.client.get('/models');
      return response.data.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Проверка баланса аккаунта
   * @returns {Promise<Object>} Информация о балансе
   */
  async getBalance() {
    try {
      const response = await this.client.get('/balance');
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Создание эмбеддингов
   * @param {Object} options - Параметры запроса
   * @param {string} options.model - Модель для эмбеддингов
   * @param {string|Array} options.input - Текст для эмбеддинга
   * @returns {Promise<Object>} Эмбеддинги
   */
  async createEmbedding(options) {
    try {
      const response = await this.client.post('/embeddings', {
        model: options.model,
        input: options.input
      });

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Модерация текста
   * @param {string} input - Текст для модерации
   * @returns {Promise<Object>} Результат модерации
   */
  async moderateText(input) {
    try {
      const response = await this.client.post('/moderations', {
        input: input
      });

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Генерация изображения через Creative Lab API
   * @param {Object} options - Параметры запроса
   * @param {string} options.prompt - Описание изображения
   * @param {string} [options.model='flux-dev'] - Модель для генерации
   * @param {number} [options.n=1] - Количество изображений
   * @param {string} [options.size='1024x1024'] - Размер изображения
   * @returns {Promise<Object>} Результат генерации
   */
  async generateImage(options) {
    try {
      const response = await this.client.post('/images/generations', {
        prompt: options.prompt,
        model: options.model || 'flux-dev',
        n: options.n || 1,
        size: options.size || '1024x1024'
      });

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Обработка ошибок API
   * @param {Error} error - Ошибка
   * @throws {Error} Обработанная ошибка
   */
  handleError(error) {
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;
      
      let message = `HTTP ${status}: `;
      
      if (data.error) {
        message += data.error.message || data.error;
      } else if (data.message) {
        message += data.message;
      } else {
        message += 'Неизвестная ошибка API';
      }

      throw new Error(message);
    } else if (error.request) {
      throw new Error('Ошибка сети: не удалось подключиться к API');
    } else {
      throw new Error(`Ошибка: ${error.message}`);
    }
  }
}

module.exports = GPTunnelAPI;