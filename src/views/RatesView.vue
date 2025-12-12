<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

import type { ICryptoItem } from '@/types/crypto.types'

import { RatesFilter, RatesList } from '@/components'
import { getCryptoList } from '@/services/crypto.service'

const data = ref<ICryptoItem[]>([])
const loading = ref<boolean>(false)
const error = ref<string | null>(null)
const selectedFilter = ref<string>('all')

const loadRates = async () => {
	try {
		loading.value = true
		error.value = null

		const res = await getCryptoList()

		if (!res || res.error) {
			error.value = res?.error || 'Нет данных для выбранного символа'
			data.value = []
			return
		}

		data.value = res.result
	} catch (e: any) {
		error.value = 'Ошибка загрузки данных'
		data.value = []
	} finally {
		loading.value = false
	}
}

const filteredRates = computed(() => {
	if (selectedFilter.value === 'all') return data.value
	return data.value.filter(item => item.symbol.includes(selectedFilter.value))
})

onMounted(loadRates)
</script>

<template>
	<div class="p-6 max-w-3xl mx-auto">
		<h1 class="text-2xl font-bold mb-4">Crypto Rates</h1>

		<RatesFilter
			:items="filteredRates"
			:selectedFilter
			@update:selectedFilter="selectedFilter = $event"
		/>
		<div
			v-if="loading"
			class="text-center py-4"
		>
			Loading...
		</div>
		<div
			v-else-if="error"
			class="text-center text-red-500 py-4"
		>
			{{ error }}
		</div>
		<div v-else>
			<RatesList :items="filteredRates" />
		</div>
	</div>
</template>
