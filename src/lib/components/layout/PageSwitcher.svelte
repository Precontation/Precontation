<script lang="ts">
	// Create an array of strings to store the pages.
	const pages: Record<string, string> = { home: '/', about: '/about', games: '/games', music: 'https://yusic.pages.dev', chat: 'https://goobapp.pages.dev'};
</script>

{#each Object.entries(pages) as [page, href], i (i)}
	<p>{'='.repeat(i)}| <a
	{href} 
	target={href.startsWith("http") ? "_blank" : undefined}
	rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
	>{page}</a></p>
{/each}
