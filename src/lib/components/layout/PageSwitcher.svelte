<script lang="ts">
	// Create an array of strings to store the pages.
	const pages: Record<string, string> = {
		home: '/',
		about: '/about',
		games: '/games',
		projects: '/projects',
		music: 'https://yusic.net/profile/019ec63c-39f7-75ef-ae04-5abcff52bab6',
	};
</script>

{#each Object.entries(pages) as [page, href], i (i)}
	<p>{'='.repeat(i)}| <a
	{href} 
	target={href.startsWith("http") ? "_blank" : undefined}
	rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
	>{page}</a></p>
{/each}
