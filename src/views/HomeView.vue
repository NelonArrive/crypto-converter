<script setup lang="ts">
import debounce from 'lodash.debounce'
import Button from 'primevue/button'
import InputNumber from 'primevue/inputnumber'
import { onMounted, ref } from 'vue'

import type { ICryptoItem } from '@/types/crypto.types'

import { CurrencySelector } from '@/components'
import { convertCurrency, getCryptoList } from '@/services/crypto.service'

const from = ref<string>('BTC')
const to = ref<string>('USDC')
const amount = ref<number>(1)

const currencies = ref<string[]>([])

const result = ref<number | null>(null)
const loading = ref<boolean>(false)
const error = ref<string | null>(null)

const fetchConversion = debounce(async () => {
	if (!from.value || !to.value || !amount.value) return

	try {
		loading.value = true
		error.value = null

		const data = await convertCurrency(from.value, to.value, amount.value)

		if (data.error) {
			error.value = data.error
			result.value = null
			return
		}

		result.value = data.result
	} catch (error: any) {
		console.error('Ошибка загрузки: ', error)
		error.value = 'Ошибка при конвертации'
	} finally {
		loading.value = false
	}
}, 300)

onMounted(async () => {
	fetchConversion()
	const list = await getCryptoList()
	currencies.value = list.result.map((c: ICryptoItem) => c.symbol)
})
</script>

<template>
	<div class="container">
		<div class="min-h-screen flex flex-col items-center justify-center">
			<h1 class="font-bold text-3xl">Crypto Converter</h1>

			<CurrencySelector
				v-model="from"
				:options="currencies"
				label="From"
			/>

			<CurrencySelector
				v-model="to"
				:options="currencies"
				label="To"
			/>

			<div class="mt-3 flex items-center justify-between gap-5">
				<InputNumber
					class="input"
					v-model="amount"
					placeholder="Enter amount"
				/>

				<Button
					label="Convert"
					:loading="loading"
					@click="fetchConversion"
				/>
			</div>

			<div class="">
				<p v-if="loading">Loading...</p>
				<p
					v-else-if="error"
					class="text-red-500"
				>
					{{ error }}
				</p>
				<p
					v-else-if="result !== null"
					class="mt-3 text-xl font-semibold"
				>
					{{ amount }} <span class="text-amber-500">{{ from }}</span> =
					{{ result }} <span class='text-indigo-500'>{{ to }}</span>
				</p>
			</div>
		</div>
	</div>
</template>
