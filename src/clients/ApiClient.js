/**
 * ApiClient
 * 
 * A client for consuming external REST APIs
 * 
 * Note: This implementation requires axios to be installed:
 * npm install axios --save
 */

const axios = require('axios');
const { getLogger } = require('../config/logger');

// Initialize logger
const logger = getLogger('api-client');

/**
 * ApiClient class for making HTTP requests to external APIs
 */
class ApiClient {
  /**
   * Creates a new ApiClient instance
   * @param {string} baseURL - The base URL for the API
   * @param {Object} defaultHeaders - Default headers to include in all requests
   */
  constructor(baseURL = '', defaultHeaders = {}) {
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
        ...defaultHeaders
      }
    });
  }

  /**
   * Makes a GET request to the specified endpoint
   * @param {string} endpoint - The API endpoint
   * @param {Object} params - Query parameters
   * @param {Object} headers - Custom headers
   * @returns {Promise<Object>} - The API response data
   */
  async get(endpoint, params = {}, headers = {}) {
    try {
      const response = await this.client.get(endpoint, {
        params,
        headers
      });
      return response.data;
    } catch (error) {
      this._handleError(error);
    }
  }

  /**
   * Makes a POST request to the specified endpoint
   * @param {string} endpoint - The API endpoint
   * @param {Object} data - The request body
   * @param {Object} params - Query parameters
   * @param {Object} headers - Custom headers
   * @returns {Promise<Object>} - The API response data
   */
  async post(endpoint, data = {}, params = {}, headers = {}) {
    try {
      const response = await this.client.post(endpoint, data, {
        params,
        headers
      });
      return response.data;
    } catch (error) {
      this._handleError(error);
    }
  }

  /**
   * Makes a PUT request to the specified endpoint
   * @param {string} endpoint - The API endpoint
   * @param {Object} data - The request body
   * @param {Object} params - Query parameters
   * @param {Object} headers - Custom headers
   * @returns {Promise<Object>} - The API response data
   */
  async put(endpoint, data = {}, params = {}, headers = {}) {
    try {
      const response = await this.client.put(endpoint, data, {
        params,
        headers
      });
      return response.data;
    } catch (error) {
      this._handleError(error);
    }
  }

  /**
   * Makes a DELETE request to the specified endpoint
   * @param {string} endpoint - The API endpoint
   * @param {Object} params - Query parameters
   * @param {Object} headers - Custom headers
   * @returns {Promise<Object>} - The API response data
   */
  async delete(endpoint, params = {}, headers = {}) {
    try {
      const response = await this.client.delete(endpoint, {
        params,
        headers
      });
      return response.data;
    } catch (error) {
      this._handleError(error);
    }
  }

  /**
   * Handles errors from API requests
   * @param {Error} error - The error object
   * @private
   */
  _handleError(error) {
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      const { status, data, config } = error.response;
      const endpoint = config.url;
      const method = config.method.toUpperCase();

      logger.error(`Error en petición API ${method} ${endpoint}`, {
        status,
        endpoint,
        method,
        error: JSON.stringify(data)
      });

      throw new Error(`API Error: ${status} - ${JSON.stringify(data)}`);
    } else if (error.request) {
      // The request was made but no response was received
      const { url, method } = error.config || {};

      logger.error(`Error en petición API - Sin respuesta del servidor`, {
        endpoint: url,
        method: method ? method.toUpperCase() : 'UNKNOWN',
        error: 'No response received from server'
      });

      throw new Error('API Error: No response received from server');
    } else {
      // Something happened in setting up the request that triggered an Error
      logger.error(`Error en configuración de petición API`, {
        error: error.message
      });

      throw new Error(`API Error: ${error.message}`);
    }
  }
}

module.exports = ApiClient;
