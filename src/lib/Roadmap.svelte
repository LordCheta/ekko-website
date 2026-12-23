<script lang="ts">
	const releases = [
		{
			version: 'v0.1',
			name: 'Local history',
			what: 'Save, list and restore copies on one computer.',
			status: 'Works today'
		},
		{
			version: 'v0.2',
			name: 'Live sync',
			what: 'Copy on one computer, paste on another, through a server you host.',
			status: 'Up next'
		},
		{
			version: 'v0.3',
			name: 'Private by design',
			what: 'End-to-end encryption, device pairing and careful conflict handling.',
			status: 'Planned'
		},
		{
			version: 'v0.4',
			name: 'Phones',
			what: 'Apps for iPhone and Android, built on the same Rust core.',
			status: 'Planned'
		}
	];
</script>

<ol>
	{#each releases as r (r.version)}
		<li>
			<b>{r.version}</b>
			<h3>{r.name}</h3>
			<p>{r.what}</p>
			<span>{r.status}</span>
		</li>
	{/each}
</ol>

<style>
	b {
		font-family: var(--display);
		letter-spacing: -0.03em;
	}
	ol {
		list-style: none;
		margin: 40px 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		border-radius: 24px;
		overflow: hidden;
	}
	li {
		display: flex;
		flex-direction: column;
		padding: 28px clamp(18px, 2vw, 28px);
		background: var(--stone);
	}
	/* Color follows status: shipped, next, then planned. */
	li:nth-child(1) {
		background: var(--sage-300);
	}
	li:nth-child(2) {
		background: var(--indigo-200);
	}
	li:nth-child(4) {
		background: var(--stone-100);
	}
	b {
		font-size: 30px;
		margin-bottom: 40px;
	}
	span {
		margin-top: auto;
		font-weight: 600;
		font-size: 15px;
	}
	@media (max-width: 860px) {
		ol {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 560px) {
		ol {
			grid-template-columns: minmax(0, 1fr);
		}
		b {
			margin-bottom: 14px;
		}
		p {
			margin-bottom: 12px;
		}
	}
</style>
