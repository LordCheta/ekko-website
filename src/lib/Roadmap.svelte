<script lang="ts">
	import Icon, { type IconName } from './Icon.svelte';
	import { REPO } from './site';

	// `tag` links a shipped version to its GitHub release: notes, downloads and source.
	const releases: {
		version: string;
		name: string;
		what: string;
		status: string;
		icon: IconName;
		tag?: string;
	}[] = [
		{
			version: 'v0.1',
			name: 'Local history',
			what: 'Save, list and restore copies on one computer.',
			status: 'Works today',
			icon: 'check',
			tag: 'v0.1.0'
		},
		{
			version: 'v0.2',
			name: 'Live sync',
			what: 'Copy on one computer, paste on another, through a server you host.',
			status: 'Up next',
			icon: 'next'
		},
		{
			version: 'v0.3',
			name: 'Private by design',
			what: 'End-to-end encryption, device pairing and careful conflict handling.',
			status: 'Planned',
			icon: 'planned'
		},
		{
			version: 'v0.4',
			name: 'Phones',
			what: 'Apps for iPhone and Android, built on the same Rust core.',
			status: 'Planned',
			icon: 'planned'
		}
	];
</script>

<ol>
	{#each releases as r (r.version)}
		<li>
			<b>{r.version}</b>
			<h3>{r.name}</h3>
			<p>{r.what}</p>
			<p class="status">
				<Icon name={r.icon} />
				{r.status}
				{#if r.tag}
					<a href="{REPO}/releases/tag/{r.tag}">Release notes and downloads</a>
				{/if}
			</p>
		</li>
	{/each}
</ol>

<style>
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
		background: var(--pink-200);
	}
	/* Color follows status: shipped, next, then planned. */
	li:nth-child(1) {
		background: var(--signal);
	}
	li:nth-child(2) {
		background: var(--pink-300);
	}
	li:nth-child(4) {
		background: var(--pink-100);
	}
	b {
		font-size: 30px;
		margin-bottom: 40px;
	}
	.status {
		margin: auto 0 0;
		font-weight: 600;
		font-size: 15px;
	}
	.status a {
		display: block;
		margin-top: 6px;
		color: inherit;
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
