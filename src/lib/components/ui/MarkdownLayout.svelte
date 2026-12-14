<script>
  import { page } from '$app/state';
  import TextBlock from './TextBlock.svelte';
  import Title from './Title.svelte';
  let { children, title, date } = $props();
</script>

<Title>
  <a href="/blog">blog/</a>{page.url.pathname.replace("/blog/", "")}
</Title>

<TextBlock>
    <div class="prose-container">
        <h1 class="text-5xl">{title}</h1>
        <h1 class="text-2xl text-highlight">{date}</h1>
        <hr />
        <br />
    {@render children()} 
    </div>
</TextBlock>

<style>
  .prose-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 2rem;
  }
  :global(.prose-container h2) { font-size: 1.5rem; font-weight: bold; }
</style>
