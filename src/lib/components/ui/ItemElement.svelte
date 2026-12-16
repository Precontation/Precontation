<script lang="ts">
	import TextBlock from "#lib/components/ui/TextBlock.svelte";
	import type { Snippet } from "svelte";
    let { title, description, image, children }: {title: string, description: string, image: string, children?: Snippet} = $props()
</script>

<TextBlock>
    <h2 class="text-2xl font-bold">{title}</h2>
    <br />
    <div class="flex gap-10 flex-wrap">
        <img src={image} alt="{title} preview image" width="200" height="200" class='object-contain basis-50 shrink-0 rounded-theme'>
        <p class="wrap-break-word min-w-50 flex-1 whitespace-pre-line">{@html description}</p>
    </div>

    <br/>
    {#if children}
        <h3 class="text-lg font-bold divider">links</h3>
        <br/>
        <div class="flex gap-5 flex-wrap">
            {@render children()}
        </div>
    {:else}
        <p class="italic text-sm text-gray-500 wrap-break-word">Unfortunately, there are no links :(</p>
    {/if}
</TextBlock>

<style>
    .divider {
        display: flex;
        gap: 0.5rem;
        align-items: center;
        text-align: center;
        color: var(--color-foreground-muted);
        font-size: 0.85rem;
        letter-spacing: 0.1em;
    }

    .divider::before,
    .divider::after {
        content: '';
        flex: 1;
        height: 0.5px;
        background: currentColor;
    } 
</style>
