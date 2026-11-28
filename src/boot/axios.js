import axios from 'axios'

const api = axios.create({
  baseURL: 'https://6b08494858419b87a4397365.mockapi.io/api'
})

export default ({ app }) => {
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api
}

export { api }