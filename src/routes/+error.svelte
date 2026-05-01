<script lang="ts">
	import { page } from '$app/state';
</script>

<h1 class="mb-3 text-6xl">{page.status}</h1>
<p class="text-lg">{page.error?.message}</p>
<p class="text-sm italic">That's not good, is it?</p>
<title>{page.status} • preca.dev</title>