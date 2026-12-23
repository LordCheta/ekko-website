<script lang="ts">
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
	<button type="button" onclick={copy}>{label}</button>
</div>

<style>
	.code {
		display: flex;
		align-items: flex-start;
		gap: 8px;
		margin-bottom: 26px;
		padding: 8px 8px 8px 20px;
		border-radius: 16px;
		background: var(--graphite-800);
	}
	pre {
		flex: 1;
		margin: 0;
		padding-block: 11px;
		overflow-x: auto;
		scrollbar-width: thin;
		scrollbar-color: var(--stone-300) transparent;
	}
	pre code {
		font-size: 15px;
		line-height: 1.6;
		overflow-wrap: normal;
	}
	.code button {
		flex: none;
		min-width: 84px;
		min-height: 44px;
		border: 0;
		border-radius: 10px;
		background: var(--coral);
		color: var(--graphite);
		font:
			600 15px 'Instrument Sans',
			system-ui,
			sans-serif;
		cursor: pointer;
	}
</style>
