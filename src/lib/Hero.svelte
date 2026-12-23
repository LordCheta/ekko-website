<script lang="ts">
	import { REPO } from './site';

	// Outermost first, so the smaller rings paint on top.
	const rings = [
		{ fill: 'var(--orchid)', scale: 3.5 },
		{ fill: 'var(--lilac)', scale: 2.8 },
		{ fill: 'var(--sky)', scale: 2.2 },
		{ fill: 'var(--aqua)', scale: 1.7 },
		{ fill: 'var(--teal)', scale: 1.28 }
	];
</script>

<div class="hero">
	<header class="wrap">
		<a class="logo" href="#top" id="top">ekko</a>
		<nav aria-label="Main">
			<a href="#try">Try it</a>
			<a href="#roadmap">Roadmap</a>
			<a href="#install">Install</a>
			<a href={REPO}>GitHub</a>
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
			<g class="ring" {fill} style:animation-delay="{(rings.length - 1 - i) * 0.1}s">
				<use href="#board" transform="scale({scale})" />
			</g>
		{/each}
		<rect
			x="-88"
			y="-104"
			width="176"
			height="226"
			rx="16"
			fill="var(--deep)"
			opacity=".22"
			transform="translate(9 11)"
		/>
		<rect x="-88" y="-104" width="176" height="226" rx="16" fill="#fff" />
		<g fill="none" stroke-width="13" stroke-linecap="round">
			<path stroke="var(--deep)" d="M-58-52H46M-58-18H56" />
			<path stroke="var(--pink)" d="M-58 16H14" />
			<path stroke="#c9dbe8" d="M-58 50H50M-58 84H-4" />
		</g>
		<rect x="-54" y="-142" width="108" height="56" rx="18" fill="var(--deep)" />
		<rect x="-34" y="-130" width="68" height="9" rx="4.5" fill="var(--teal)" />
	</svg>

	<div class="wrap pitch">
		<h1>Everything you copied, one command away</h1>
		<p>
			Ekko sits quietly in the background and remembers the text you copy. Lost that link from this
			morning? Bring it back from your terminal.
		</p>
		<p class="actions">
			<a class="btn" href="#install">Install Ekko</a><a class="btn ghost" href="#try">Try it here</a
			>
		</p>
		<p class="small">Open source, written in Rust. Built for macOS and Linux.</p>
	</div>
</div>

<style>
	.hero {
		position: relative;
		background: linear-gradient(100deg, var(--pink) 30%, #ef94c6);
		overflow: hidden;
		min-height: min(780px, 94svh);
		display: flex;
		flex-direction: column;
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
		padding: 0 12px;
		font-weight: 600;
		text-decoration: none;
		border-radius: 10px;
	}
	nav a:hover {
		background: var(--deep);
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
