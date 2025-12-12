<script setup lang="ts">
import AutoComplete from 'primevue/autocomplete'
import { ref } from 'vue'

const props = defineProps<{
	modelValue: string | null
	options: string[]
	label?: string
}>()

const emit = defineEmits(['update:modelValue'])

const filtered = ref<string[]>([])

const search = (event: any) => {
	const q = event.query.toLowerCase()

	filtered.value = props.options
		.filter(item => item.toLowerCase().includes(q))
		.slice(0, 50)
}
</script>

<template>
	<div class="my-2 w-72">
		<label
			v-if="label"
			class="block mb-1 text-sm"
		>
			{{ label }}
		</label>

		<AutoComplete
			:modelValue="props.modelValue"
			:suggestions="filtered"
			@update:modelValue="value => emit('update:modelValue', value)"
			@complete="search"
			dropdown
			placeholder="Select currency"
		/>
	</div>
</template>
