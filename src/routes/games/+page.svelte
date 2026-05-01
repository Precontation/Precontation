<script>
	import GameItem from './GameItem.svelte';

</script>
<h1 class="mb-3 text-6xl"><a href="/">/</a>games</h1>
<p class="text-highlight">the good, the bad, and the ugly</p>
<br />

<div class="flex flex-col gap-5">
    <GameItem
    title={"click for points"}
    description="My first (and still my only) game I've published on Steam! Quick warning-it's not good. But it's cool to brag about how I have a game on Steam!"
    image={'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2159370/header.jpg?t=1722301550'}>
        <iframe src="https://store.steampowered.com/widget/2159370/"
        title="Click for Points Steam embed"
        frameborder="0"
        width="400"
        height="190"></iframe>
        <a href="https://cfp.precontation.me/" target="_blank" rel="noopener noreferrer">Try some dumb web version</a>
        <!-- TODO: ^ change away from precontation.me -->
    </GameItem>
</div>

<title>games • preca.dev</title>