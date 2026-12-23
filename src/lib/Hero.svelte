<script lang="ts">
	import EchoField from './EchoField.svelte';
	import Icon from './Icon.svelte';
	import { RELEASES } from './site';

	// Outermost first, so the smaller rings paint on top.
	const rings = [
		{ fill: 'var(--pink-100)', scale: 3.5 },
		{ fill: 'var(--pink-200)', scale: 2.8 },
		{ fill: 'var(--pink-300)', scale: 2.2 },
		{ fill: 'var(--pink-400)', scale: 1.7 },
		{ fill: 'var(--pink)', scale: 1.28 }
	];
	const ringElements: SVGGElement[] = [];

	// Each ring swells as the echo passes under it, before the echo reaches the dots.
	function swell(speed: number) {
		rings.forEach(({ scale }, i) =>
			ringElements[i]?.animate(
				[{ transform: 'scale(1)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }],
				{ duration: 700, delay: ((100 * scale) / speed) * 1000, easing: 'ease-in-out' }
			)
		);
	}
</script>

<div class="hero">
	<EchoField dot="--ink" hot="--pink-400" every={4.5} from=".echo" onecho={swell} />
	<header class="wrap">
		<a class="logo" href="#top" id="top">ekko</a>
		<nav aria-label="Main">
			<a href="#try">Try it</a>
			<a href="#roadmap">Roadmap</a>
			<a href="#install">Install</a>
			<a href={RELEASES}>GitHub <Icon name="external" /></a>
		</nav>
	</header>

	<svg class="echo" viewBox="-400 -400 800 800" aria-hidden="true">
		<defs>
			<g id="board"
				><rect x="-100" y="-122" width="200" height="250" rx="30" /><rect
					x="-44"
					y="-148"
					width="88"
					height="54"
					rx="18"
				/></g
			>
		</defs>
		{#each rings as { fill, scale }, i (fill)}
			<g
				class="ring"
				bind:this={ringElements[i]}
				{fill}
				style:animation-delay="{(rings.length - 1 - i) * 0.1}s"
			>
				<use href="#board" transform="scale({scale})" />
			</g>
		{/each}
		<rect
			x="-88"
			y="-104"
			width="176"
			height="226"
			rx="16"
			fill="var(--ink)"
			opacity=".22"
			transform="translate(9 11)"
		/>
		<rect x="-88" y="-104" width="176" height="226" rx="16" fill="#fff" />
		<g fill="none" stroke-width="13" stroke-linecap="round">
			<path stroke="var(--ink)" d="M-58-52H46M-58-18H56" />
			<path stroke="var(--signal)" d="M-58 16H14" />
			<path stroke="var(--pink-200)" d="M-58 50H50M-58 84H-4" />
		</g>
		<rect x="-54" y="-142" width="108" height="56" rx="18" fill="var(--ink)" />
		<rect x="-34" y="-130" width="68" height="9" rx="4.5" fill="var(--signal)" />
	</svg>

	<div class="wrap pitch">
		<h1>Everything you copied, one command away</h1>
		<p>
			Ekko sits quietly in the background and remembers the text you copy. Lost that link from this
			morning? Bring it back from your terminal.
		</p>
		<p class="actions">
			<a class="btn" href="#install">Install Ekko <Icon name="down" /></a><a
				class="btn ghost"
				href="#try">Try it here</a
			>
		</p>
		<p class="small">Free, and written in Rust. Built for macOS and Linux.</p>
	</div>
</div>

<style>
	.hero {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		min-height: min(780px, 94svh);
		display: flex;
		flex-direction: column;
		--fade-top: 0px;
	}
	/* The rings run past the bottom of the hero, so fade them into the next section. */
	.hero::after {
		content: '';
		position: absolute;
		inset: auto 0 0;
		height: 200px;
		background: linear-gradient(to bottom, transparent, var(--paper));
		pointer-events: none;
	}
	.hero > .wrap {
		position: relative;
		z-index: 1;
	}
	header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 4px 24px;
		padding-block: 18px;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	nav a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		gap: 4px;
		padding: 0 12px;
		font-weight: 600;
		text-decoration: none;
		border-radius: 10px;
	}
	nav a:hover {
		background: var(--ink);
		color: #fff;
	}
	.pitch {
		margin-block: auto;
		padding-block: 40px 72px;
	}
	.pitch > * {
		max-width: 590px;
	}
	.pitch > p:first-of-type {
		font-size: 20px;
		max-width: 500px;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-block: 28px 20px;
	}
	.echo {
		position: absolute;
		top: 50%;
		right: -9vw;
		width: max(62vw, 760px);
		aspect-ratio: 1;
		translate: 0 -46%;
		overflow: visible;
	}
	.ring {
		animation: ring 0.9s cubic-bezier(0.2, 0.9, 0.3, 1.15) backwards;
	}
	@keyframes ring {
		from {
			transform: scale(0.3);
		}
	}
	@media (max-width: 860px) {
		.hero {
			min-height: 0;
		}
		.pitch {
			padding-block: 24px 0;
			margin: 0 auto;
		}
		.echo {
			position: static;
			order: 3;
			width: 100%;
			max-height: 400px;
			translate: none;
			margin-top: 72px;
		}
	}
	@media (max-width: 560px) {
		nav {
			margin-inline: -10px;
			gap: 0;
		}
		nav a {
			padding-inline: 10px;
		}
	}
</style>
