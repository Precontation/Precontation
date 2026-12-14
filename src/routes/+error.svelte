<script lang="ts">
	import { page } from '$app/state';
	import { SITE_NAME } from '../consts';
</script>

<h1 class="mb-3 text-6xl">{page.status}</h1>
<p class="text-lg font-bold text-red-400">{page.error?.message}</p>
<p class="text-xs italic">That's not good!!</p>
<title>{page.status} • {SITE_NAME}</title>