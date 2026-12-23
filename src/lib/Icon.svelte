<script lang="ts" module>
	// Allo draws its icons as characters, so they match the text's weight and size.
	// Each one must be in scripts/subset-allo.sh.
	const icons = {
		check: '✓',
		restore: '↺',
		down: '↓',
		external: '↗',
		warning: '⚠',
		next: '▸',
		planned: '○'
	};
	export type IconName = keyof typeof icons;
</script>

<script lang="ts">
	let { name }: { name: IconName } = $props();
</script>

<!-- Decoration only: the words beside an icon carry the meaning. -->
<span aria-hidden="true">{icons[name]}</span>

<style>
	span {
		font-family: var(--sans);
		font-weight: 700;
	}
</style>
