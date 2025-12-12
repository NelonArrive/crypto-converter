<script setup lang="ts">
import type { RouterLink } from 'vue-router'
</script>

<template>
	<header class="p-5 border-b border-b-neutral-700">
		<nav class="">
			<ul class="flex justify-between items-center">
				<div class="flex gap-3.5">
					<li>
						<RouterLink
							class="hover:text-green-700 transition"
							to="/converter"
							>Converter</RouterLink
						>
					</li>
					<li>
						<RouterLink
							class="hover:text-green-700 transition"
							to="/rates"
							>Rates</RouterLink
						>
					</li>
				</div>

				<div class="flex gap-3.5">
					<li>
						<RouterLink
							class="hover:text-green-700 transition"
							to="/register"
							>Sign Up</RouterLink
						>
					</li>
					<li>
						<RouterLink
							class="hover:text-green-700 transition"
							to="/login"
							>Login</RouterLink
						>
					</li>
				</div>
			</ul>
		</nav>
	</header>
</template>
