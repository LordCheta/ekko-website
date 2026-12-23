<script lang="ts">
	import CodeBlock from '$lib/CodeBlock.svelte';
	import Demo from '$lib/Demo.svelte';
	import EchoField from '$lib/EchoField.svelte';
	import Icon from '$lib/Icon.svelte';
	import Hero from '$lib/Hero.svelte';
	import Roadmap from '$lib/Roadmap.svelte';
	import { downloads, RELEASES, VERSION } from '$lib/site';

	const installCommand = 'curl -fsSL https://ekko-website.chxta.workers.dev/install.sh | sh';
</script>

<svelte:head>
	<title>Ekko clipboard history</title>
	<meta
		name="description"
		content="Ekko is a small clipboard tool written in Rust. It remembers the text you copy, so you can bring it back from the command line."
	/>
	<meta property="og:title" content="Ekko" />
	<meta property="og:description" content="Everything you copied, one command away." />
	<meta property="og:type" content="website" />
</svelte:head>

<a class="skip" href="#main">Skip to content</a>

<Hero />

<main id="main">
	<section class="try" id="try">
		<EchoField dot="--ink" hot="--pink-400" every={5.5} origin={[1, 0]} />
		<div class="wrap">
			<h2>Copy something and watch it land</h2>
			<p class="lead">
				This is a small simulation of the real thing. Copy a few of these, then restore an old one.
			</p>
			<Demo />
		</div>
	</section>

	<section class="how blend">
		<EchoField dot="--paper" hot="--pink-200" rest={0.2} every={5.5} origin={[1, 0]} />
		<div class="wrap">
			<h2>Two small programs, no window to manage</h2>
			<div class="pair">
				<div>
					<h3><code>ekkod</code> listens</h3>
					<p>
						The daemon checks your clipboard four times a second and saves each new piece of text to
						a SQLite file that only your user account can open.
					</p>
				</div>
				<div>
					<h3><code>ekko</code> answers</h3>
					<p>
						The command line tool talks to the daemon over a private local socket. Nothing leaves
						your machine, and there is no account to make.
					</p>
				</div>
			</div>
			<dl>
				<div>
					<dt>1,000</dt>
					<dd>recent copies kept, or as many as you set with <code>--keep</code></dd>
				</div>
				<div>
					<dt>250 ms</dt>
					<dd>between checks, so a copy is saved almost as you make it</dd>
				</div>
				<div>
					<dt>1 MB</dt>
					<dd>limit per copy, so one huge paste can’t swamp your history</dd>
				</div>
			</dl>
		</div>
	</section>

	<section class="know blend">
		<div class="wrap split">
			<h2>Know this before you run it</h2>
			<div>
				<p>
					<strong><Icon name="warning" /> Passwords are saved too.</strong> Ekko can’t yet tell a
					password manager’s copy from any other text, and the history file isn’t encrypted. Stop
					<code>ekkod</code> while you handle secrets.
				</p>
				<p>
					<strong>It only handles text.</strong> Images and files are ignored, and Windows isn’t supported
					yet.
				</p>
			</div>
		</div>
	</section>

	<section class="road blend" id="roadmap">
		<div class="wrap">
			<h2>Next, it echoes to your other devices</h2>
			<Roadmap />
		</div>
	</section>

	<section class="install blend" id="install">
		<EchoField dot="--pink-200" hot="--pink-400" every={6} origin={[0, 1]} />
		<div class="wrap split">
			<div>
				<h2>Install it, start it, copy something</h2>
				<p class="lead">
					One command sets it up on macOS or Linux. Or download {VERSION} and put both programs on your
					PATH yourself.
				</p>
				<ul class="downloads">
					{#each downloads as { label, file } (file)}
						<li><a href={file} download><Icon name="down" /> {label}</a></li>
					{/each}
				</ul>
				<p class="small">
					Downloaded with a browser on a Mac? Run
					<code>xattr -d com.apple.quarantine ekkod ekko</code> first, because Apple hasn’t checked these
					programs. The install command doesn’t need it.
				</p>
			</div>
			<div>
				<h3>Install Ekko</h3>
				<CodeBlock code={installCommand} />
				<h3>Start the daemon</h3>
				<CodeBlock code="ekkod &" />
				<h3>Copy some text anywhere, then look back</h3>
				<CodeBlock code="ekko history" />
				<p>
					Then <code>ekko restore 3</code> puts entry 3 back on your clipboard, and
					<code>ekko status</code>
					tells you the daemon is alive. Add <code>--json</code> to any of them for scripts.
				</p>
			</div>
		</div>
	</section>
</main>

<footer class="blend">
	<div class="wrap">
		<span class="logo">ekko</span>
		<p>
			<a href="{RELEASES}/releases">All releases</a><a href="{RELEASES}/issues">Report a problem</a>
		</p>
		<p>MIT licensed. Made by <a href="https://portfolio.chxta.workers.dev/">Cheta</a>.</p>
	</div>
</footer>

<style>
	.how {
		--from: var(--paper);
		--via: var(--pink-300);
		--bg: var(--pink);
		color: #fff;
	}
	.pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 24px clamp(32px, 6vw, 88px);
		margin-top: 32px;
	}
	.pair h3 {
		font-size: 24px;
	}
	dl {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 32px clamp(24px, 4vw, 56px);
		margin: clamp(36px, 5vw, 64px) 0 0;
	}
	dt {
		font-size: clamp(34px, 4.6vw, 62px);
		line-height: 1.1;
		white-space: nowrap;
	}
	dd {
		margin: 8px 0 0;
		max-width: 30ch;
	}

	.know {
		--from: var(--pink);
		--via: var(--pink-300);
		--bg: var(--pink-100);
		padding-bottom: 24px;
	}
	.road {
		--strip: 140px;
		--from: var(--pink-100);
		--bg: var(--paper);
	}
	.install {
		--from: var(--paper);
		--via: var(--pink-400);
		--bg: var(--ink);
		color: #fff;
	}
	.install :global(:focus-visible) {
		outline-color: var(--pink-300);
	}
	.install h3 {
		font-size: 17px;
	}
	.downloads {
		list-style: none;
		margin: 0 0 24px;
		padding: 0;
	}
	.downloads a {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		color: var(--pink-300);
		font-weight: 600;
	}
	.install .small {
		color: var(--pink-200);
	}
	footer {
		--from: var(--ink);
		--via: #14806b;
		--bg: var(--signal);
		padding-bottom: 36px;
	}
	footer .wrap {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px 32px;
	}
	footer p {
		margin: 0;
	}
	footer p a + a {
		margin-left: 22px;
	}
	@media (max-width: 860px) {
		.pair {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 560px) {
		dl {
			grid-template-columns: minmax(0, 1fr);
		}
		footer p a + a {
			margin-left: 16px;
		}
	}
</style>
