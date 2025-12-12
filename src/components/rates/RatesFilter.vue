<script setup lang="ts">
import { Button } from 'primevue'

const props = defineProps<{
	selectedFilter: string
}>()

const emit = defineEmits(['update:selectedFilter'])

const RATES_FILTER = [
	{ id: 1, label: 'All', value: 'all' },
	{ id: 2, label: 'BTC', value: 'BTC' },
	{ id: 3, label: 'ETH', value: 'ETH' },
	{ id: 4, label: 'USDT', value: 'USDT' }
]
</script>

<template>
	<div class="flex gap-2 mb-4">
		<Button
			v-for="filter in RATES_FILTER"
			:key="filter.id"
			@click="emit('update:selectedFilter', filter.value)"
			:severity="selectedFilter === filter.value ? 'primary' : 'secondary'"
			:outlined="selectedFilter !== filter.value"
		>
			{{ filter.label }}
		</Button>
	</div>
</template>
