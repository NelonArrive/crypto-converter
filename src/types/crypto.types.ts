export interface IConversionResponse {
	status: boolean
	result: number
	error: string
}

export interface IResponseData {
	status: boolean
	result: ICryptoItem[]
	error: string
}

export interface ICryptoItem {
	id: string
	symbol: string
	name: string
	source: string
	ohlc_available_from: string
	history_available_from: string
}
