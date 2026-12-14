<script>
	import Title from "#lib/components/ui/Title.svelte";
	import { SPLASHES } from "#lib/splashes.ts";
	import { onMount } from "svelte";
	import { SITE_NAME } from "../consts";


	let funText = $state(" "); // Invisible character to prevent formatting issues

	onMount(() => {
		funText = SPLASHES[Math.floor(Math.random() * SPLASHES.length)];
	})
</script>
<Title subtitle={funText} isHome={true}>{SITE_NAME}</Title>
<title>{SITE_NAME}</title>
