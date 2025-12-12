import type { IConversionResponse, IResponseData } from '@/types/crypto.types'

import api from '@/api'

export const convertCurrency = async (
	from: string,
	to: string,
	amount: number
) => {
	const { data } = await api.get<IConversionResponse>('/getConversion', {
		params: {
			from,
			to,
			amount
		}
	})
	return data
}

export const getCryptoList = async () => {
	const { data } = await api.get<IResponseData>('/getCryptoList')
	return data
}
