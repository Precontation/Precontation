<script>
    let { children } = $props()
</script>
<section class="relative pt-5 pb-5">
    <div class="text-block"></div>
    {@render children()}
</section>


<style>
    .text-block {
        position: absolute;
		top: 0;
		bottom: 0;
		left: 50%;
		width: 100dvw;
		transform: translateX(-50%);
		background-color: black;
		opacity: 30%;
		z-index: -1;
    }
</style>