<script lang="ts">
	import TextBlock from "$lib/components/ui/TextBlock.svelte";
	import type { Snippet } from "svelte";
    let { title, description, image, children }: {title: string, description: string, image: string, children?: Snippet} = $props()
</script>
<TextBlock>
    <h2 class="text-2xl font-bold">{title}</h2>
    <br />
    <div class="flex gap-10 flex-wrap">
        <img src={image} alt="{title} preview image" width="200" height="200" class='object-contain basis-50 shrink-0'>
        <p class="wrap-break-word min-w-50 flex-1">{description}</p>
    </div>

    <br />
    <p>-</p>
    <br />

    {#if children}
        <h3 class="text-lg font-bold">links</h3>
        <br />
        <div class="flex gap-5 flex-wrap">
            {@render children()}
        </div>
    {:else}
        <p class="italic text-sm text-gray-500 wrap-break-word">Unfortunately, there are either no links to the game or I am just dumb and forgot to add them.</p>
    {/if}
</TextBlock>