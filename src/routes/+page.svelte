<script>
	import { SPLASHES } from "#lib/splashes.ts";
	import { onMount } from "svelte";
	import { SITE_NAME } from "../consts";


	let funText = $state(" "); // Invisible character to prevent formatting issues

	onMount(() => {
		funText = SPLASHES[Math.floor(Math.random() * SPLASHES.length)];
	})
</script>
<h1 class="mb-3 text-6xl">{SITE_NAME}</h1>
<p class="text-highlight">{funText}</p>
<title>{SITE_NAME}</title>
