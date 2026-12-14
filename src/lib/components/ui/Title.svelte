<script>
    let { children, subtitle = null, isHome = false } = $props()
</script>
<h1 class="mb-3 text-4xl md:text-6xl">{@render children()}</h1>
{#if subtitle}
    <p class="text-highlight">{subtitle}</p>
{/if}
{#if !isHome}
    <br/>
{/if}