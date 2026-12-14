<script lang="ts">
	import favicon from '#lib/assets/favicon.ico';
	import BackgroundEffect from '#lib/components/layout/BackgroundEffect.svelte';
	import PageSwitcher from '#lib/components/layout/PageSwitcher.svelte';
	import '#lib/layout.css';
	import { NAME } from '../consts';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<BackgroundEffect />

<div class="flex flex-col h-dvh w-dvw">
	<main class="m-20 mx-5 md:mx-30">
			{@render children()}
			<br/>
		<PageSwitcher />
	</main>

	<p class="text-gray-500 text-sm flex gap-2  pb-2 mt-auto place-content-center">© 2026 {NAME}</p>
</div>
