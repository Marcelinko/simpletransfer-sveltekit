<script>
	import '../app.css';
	import { setAppState } from '$lib/state.svelte';
	import { Toaster } from '$lib/components/ui/sonner';
	import { env } from '$env/dynamic/public';
	setAppState({ window: 'selectFiles', uploadId: null });
</script>

<svelte:head>
	<title>SimpleTransfer - Effortlessly Send Large Files for Free - Up to 1GB</title>
	<meta
		content="Send large files effortlessly with SimpleTransfer. Enjoy up to 1GB file transfers for free, with no hidden costs. Preview photos and more!"
		name="description"
	/>
	<meta
		content="SimpleTransfer - Effortlessly Send Large Files for Free - Up to 1GB, No cost"
		property="og:title"
	/>
	<meta
		content="Send large files effortlessly with SimpleTransfer. Enjoy up to 1GB file transfers for free, with no hidden costs. Preview photos and more!"
		property="og:description"
	/>
	<meta content={env.PUBLIC_BASE_URL} property="og:url" />
	<meta
		content="SimpleTransfer - Effortlessly Send Large Files for Free - Up to 1GB, No cost"
		property="twitter:title"
	/>
	<meta
		content="Send large files effortlessly with SimpleTransfer. Enjoy up to 1GB file transfers for free, with no hidden costs. Preview photos and more!"
		property="twitter:description"
	/>
	<meta content="#000" name="theme-color" />
	<meta name="google-site-verification" content="cJtRtCfJB1AP7Nb-sdj3HdLSbeeGfZPVgS1iq8HBLI0" />
</svelte:head>

<Toaster />
<!-- Shown while the site moves to its new version. Each page fills the screen,
     so the page takes the height that is left under the banner. -->
<div class="flex h-dvh flex-col">
	<div
		role="status"
		class="shrink-0 bg-amber-300 px-4 py-2 text-center text-xs font-medium text-black sm:text-sm"
	>
		We're upgrading Simple Transfer. The site may be down for a few hours in the
		coming days.
	</div>
	<div class="relative min-h-0 flex-1 [&>main]:h-full">
		<slot />
	</div>
</div>
