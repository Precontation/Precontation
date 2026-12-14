<div class="background-effect">
</div>

<style>
	@import '#lib/layout.css';

    @property --angle {
        syntax: '<angle>';
        inherits: false;
        initial-value: 45deg;
    }

    @property --percentage-thing {
        syntax: '<percentage>';
        inherits: false;
        initial-value: 20%;
    }

    @keyframes rotateGradient {
        from { --angle: 45deg; }
        to   { --angle: 405deg; }
    }

    @keyframes changePercentageThing {
        0% {--percentage-thing: 30%}
        50% {--percentage-thing: 40%}
        100% {--percentage-thing: 30%}
    }

	.background-effect {
        --angle: 45deg;
        animation: 
            rotateGradient 100s linear infinite,
            changePercentageThing 50s ease-in-out infinite;


		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		z-index: -99999;
        opacity: 30%;

		background: repeating-linear-gradient(
            var(--angle),
            var(--color-url),
            var(--color-background) 5%,
            var(--color-highlight)
            var(--percentage-thing));

        filter: blur(50px);
	}
</style>
