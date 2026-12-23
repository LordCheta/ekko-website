<script lang="ts">
	import Icon from './Icon.svelte';
	import { toClipboard } from './clipboard';

	let { code }: { code: string } = $props();
	let label = $state('Copy');

	async function copy() {
		label = (await toClipboard(code)) ? 'Copied' : 'Try again';
		setTimeout(() => (label = 'Copy'), 1600);
	}
</script>

<div class="code">
	<pre><code>{code}</code></pre>
	<button type="button" onclick={copy}>
		{#if label === 'Copied'}<Icon name="check" />{/if}
		{label}
	</button>
</div>

<style>
	.code {
		display: flex;
		align-items: flex-start;
		gap: 8px;
		margin-bottom: 26px;
		padding: 8px 8px 8px 20px;
		border-radius: 16px;
		background: var(--ink-800);
	}
	pre {
		flex: 1;
		margin: 0;
		padding-block: 11px;
		overflow-x: auto;
		scrollbar-width: thin;
		scrollbar-color: var(--pink-300) transparent;
	}
	pre code {
		font-size: 15px;
		line-height: 1.6;
		overflow-wrap: normal;
	}
	.code button {
		flex: none;
		min-width: 96px;
		min-height: 44px;
		border: 0;
		border-radius: 10px;
		background: var(--signal);
		color: var(--ink);
		font: 600 15px var(--sans);
		cursor: pointer;
	}
</style>
