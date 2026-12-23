<script lang="ts">
	import { onMount } from 'svelte';
	import { toClipboard } from './clipboard';

	// Mirrors ekkod: newest first, repeats of the current clipboard are ignored,
	// and restoring an entry records it again at the top.
	type Entry = { id: number; text: string; at: number };

	const MINUTE = 60_000;
	const clips = [
		'https://doc.rust-lang.org/book/',
		'git rebase --onto main old-base my-branch',
		'Oat milk, lemons, coffee filters'
	];

	let now = $state(Date.now());
	let history = $state<Entry[]>([
		{ id: 3, text: 'Meet by the north entrance at 6', at: Date.now() - 4 * MINUTE },
		{ id: 2, text: '#3a4fd1', at: Date.now() - 38 * MINUTE },
		{ id: 1, text: 'ssh deploy@staging.example.com', at: Date.now() - 180 * MINUTE }
	]);
	let note = $state('Newest first. Restoring an entry puts it back on the clipboard.');
	let own = $state('');
	let input: HTMLInputElement;
	let log: HTMLOListElement;

	// Entries added by the visitor flash as they land.
	const FIRST_NEW_ID = 4;

	onMount(() => {
		const timer = setInterval(() => (now = Date.now()), 15_000);
		return () => clearInterval(timer);
	});

	function age(at: number) {
		const s = Math.floor((now - at) / 1000);
		if (s < 5) return 'now';
		if (s < 60) return `${s}s ago`;
		if (s < 3600) return `${Math.floor(s / 60)}m ago`;
		return `${Math.floor(s / 3600)}h ago`;
	}

	/** Returns false when the text is already on the clipboard. */
	function record(text: string) {
		toClipboard(text);
		if (text === history[0].text) return false;
		now = Date.now();
		history.unshift({ id: history[0].id + 1, text, at: now });
		return true;
	}

	function copy(text: string) {
		note = record(text)
			? `Saved as #${history[0].id}.`
			: 'Same text as last time, so Ekko doesn’t save it twice.';
	}

	function restore({ id, text }: Entry) {
		note = record(text)
			? `Restored #${id}. It’s now the newest entry too.`
			: `Entry ${id} is already on the clipboard.`;
		// The restored row may have scrolled off the list, so keep focus in it.
		requestAnimationFrame(() => log.querySelector('button')?.focus());
	}

	function submit(event: SubmitEvent) {
		event.preventDefault();
		const text = own.trim();
		if (!text) return input.focus();
		copy(text);
		own = '';
	}
</script>

<div class="demo">
	<div class="desk">
		<ul>
			{#each clips as text (text)}
				<li>
					<span>{text}</span>
					<button class="btn" aria-label="Copy “{text}”" onclick={() => copy(text)}>Copy</button>
				</li>
			{/each}
		</ul>
		<form onsubmit={submit}>
			<label for="own">Or copy your own text</label>
			<div class="row">
				<input
					id="own"
					maxlength="200"
					autocomplete="off"
					placeholder="Type anything"
					bind:value={own}
					bind:this={input}
				/>
				<button class="btn">Copy</button>
			</div>
		</form>
	</div>
	<div class="term" role="region" aria-label="Simulated ekko history">
		<p class="cmd">ekko history</p>
		<ol class="log" bind:this={log}>
			{#each history.slice(0, 6) as entry (entry.id)}
				<li class={{ new: entry.id >= FIRST_NEW_ID }}>
					<b>{entry.id}</b>
					<time>{age(entry.at)}</time>
					<span>{entry.text}</span>
					<button aria-label="Restore entry {entry.id}" onclick={() => restore(entry)}
						>Restore</button
					>
				</li>
			{/each}
		</ol>
		<p class="note" role="status">{note}</p>
	</div>
</div>

<style>
	.demo {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
		gap: 24px;
		margin-top: 36px;
	}
	.desk {
		background: var(--stone);
		border-radius: 24px;
		padding: clamp(18px, 2.4vw, 32px);
	}
	.desk ul {
		list-style: none;
		margin: 0 0 24px;
		padding: 0;
	}
	.desk li {
		display: flex;
		align-items: center;
		gap: 14px;
		padding-block: 12px;
		border-bottom: 1.5px solid var(--stone-300);
	}
	.desk li span {
		flex: 1;
		overflow-wrap: anywhere;
	}
	.desk li button {
		min-height: 44px;
		padding-inline: 18px;
	}
	label {
		display: block;
		font-weight: 600;
		margin-bottom: 8px;
	}
	.row {
		display: flex;
		gap: 10px;
	}
	input {
		flex: 1;
		min-height: 48px;
		padding: 0 14px;
		border: 2px solid var(--graphite);
		border-radius: 14px;
		background: #fff;
		color: var(--graphite);
		font:
			16px 'Instrument Sans',
			system-ui,
			sans-serif;
	}
	input::placeholder {
		color: var(--stone-600);
	}
	.term {
		display: flex;
		flex-direction: column;
		background: var(--graphite);
		color: #fff;
		border-radius: 24px;
		padding: clamp(18px, 2.4vw, 32px);
		min-height: 440px;
	}
	.term :focus-visible {
		outline-color: var(--indigo-300);
	}
	.cmd {
		font: 600 17px var(--mono);
	}
	.cmd::before {
		content: '$ ';
		color: var(--coral);
	}
	.log {
		list-style: none;
		margin: 0;
		padding: 0;
		flex: 1;
		font: 15px/1.4 var(--mono);
	}
	.log li {
		display: grid;
		grid-template-columns: 2.4ch 7.5ch minmax(0, 1fr) auto;
		align-items: center;
		gap: 14px;
		min-height: 50px;
	}
	.log li.new {
		animation: land 0.5s;
	}
	@keyframes land {
		from {
			background: var(--graphite-800);
		}
	}
	.log b {
		color: var(--indigo-300);
		text-align: right;
	}
	.log time {
		color: var(--stone-300);
	}
	.log span {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.log button {
		min-height: 44px;
		padding: 0 10px;
		border: 0;
		border-radius: 10px;
		background: none;
		color: var(--coral-300);
		font:
			600 15px 'Instrument Sans',
			system-ui,
			sans-serif;
		cursor: pointer;
	}
	.log button:hover {
		background: var(--coral);
		color: var(--graphite);
	}
	.note {
		margin: 18px 0 0;
		font-size: 15px;
		color: var(--stone);
	}
	@media (max-width: 860px) {
		.demo {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 560px) {
		.log li {
			grid-template-columns: 2.4ch minmax(0, 1fr) auto;
			gap: 10px;
		}
		.log time {
			display: none;
		}
	}
</style>
