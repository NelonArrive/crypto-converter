import axios from 'axios'

const api = axios.create({
	baseURL: '/api',
	timeout: 10000,
	headers: {
		'Content-Type': 'application/json'
	}
})

api.interceptors.request.use(config => {
	const apiKey = import.meta.env.VITE_API_KEY
	if (apiKey) {
		config.headers['Authorization'] = `Bearer ${apiKey}`
	}
	return config
})

api.interceptors.response.use(
	response => response,
	error => {
		console.error('API error:', error)
		return Promise.reject(error)
	}
)

export default api
