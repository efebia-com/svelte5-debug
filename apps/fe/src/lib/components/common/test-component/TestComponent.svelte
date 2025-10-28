<script lang="ts">
	import Button from '$lib/components/ui/button/button.svelte';

	let { testProp, show }: { testProp: string; show: boolean } = $props();
</script>

<h1 data-testid="test-id">{testProp}</h1>
<Button data-testid="show-button" onclick={() => (show = !show)}>Click Me!</Button>
{#if show}
	<p data-testid="show-test">Clicked</p>
{/if}
