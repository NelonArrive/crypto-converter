<script setup lang="ts">
import type { ICryptoItem } from '@/types/crypto.types'

const props = defineProps<{
	items: ICryptoItem[]
}>()
</script>

<template>
	<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
		<div
			v-for="item in items"
			:key="item.id"
			class="p-4 rounded-2xl border border-neutral-700 bg-neutral-900 shadow-sm hover:shadow-md transition cursor-pointer hover:-translate-y-1"
		>
			<div class="flex items-center justify-between">
				<h2 class="text-lg font-semibold text-neutral-200">
					{{ item.symbol }}
				</h2>
				<span class="text-xs text-neutral-500">
					{{ item.source }}
				</span>
			</div>

			<p class="text-sm text-neutral-400 mt-1">
				{{ item.name }}
			</p>

			<div class="mt-4 text-xs text-neutral-500 space-y-1">
				<p>
					<b class="font-medium text-neutral-300">OHLC:</b>
					{{ item.ohlc_available_from }}
				</p>
				<p>
					<b class="font-medium text-neutral-300">History:</b>
					{{ item.history_available_from }}
				</p>
			</div>
		</div>
	</div>
</template>
