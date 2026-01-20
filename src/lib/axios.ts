import type { AxiosInstance } from 'axios'
import axios from 'axios'
import { apiConfig } from './api'

export const apiClient: AxiosInstance = axios.create({
  baseURL: apiConfig.baseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
})
