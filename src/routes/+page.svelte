<script lang="ts">
	import { onMount } from 'svelte';
	import eduNexusWebp from '#lib/assets/images/EduNexus002.webp';
	import eduNexusFallback from '#lib/assets/images/EduNexus002.jpg';
	import workshopWebp from '#lib/assets/images/MiraiSchool001.webp';
	import workshopFallback from '#lib/assets/images/MiraiSchool001.jpg';
	import discussionWebp from '#lib/assets/images/MiraiSchool004.webp';
	import discussionFallback from '#lib/assets/images/MiraiSchool004.png';

	const slides = [
		{ webp: eduNexusWebp, fallback: eduNexusFallback },
		{ webp: workshopWebp, fallback: workshopFallback },
		{ webp: discussionWebp, fallback: discussionFallback }
	];
	const slideInterval = 4000;
	let activeSlide = $state(0);

	onMount(() => {
		if (slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return;
		}

		const timer = window.setInterval(() => {
			activeSlide = (activeSlide + 1) % slides.length;
		}, slideInterval);

		return () => window.clearInterval(timer);
	});
</script>

<svelte:head>
	<title>Re:School｜学びを対話し、選び、つくる</title>
	<meta
		name="description"
		content="Re:Schoolは、これからの教育や学びについて仲間と対話し、実践する教育系学生団体です。"
	/>
	<meta property="og:title" content="Re:School｜学びを対話し、選び、つくる" />
	<meta
		property="og:description"
		content="Re:Schoolは、これからの教育や学びについて仲間と対話し、実践する教育系学生団体です。"
	/>
</svelte:head>

<main>
	<div class="background-slideshow" aria-hidden="true">
		{#each slides as image, index}
			<div class="slide" class:active={index === activeSlide}>
				<picture>
					<source srcset={image.webp} type="image/webp" />
					<img src={image.fallback} alt="" />
				</picture>
			</div>
		{/each}
		<div class="background-tint"></div>
	</div>
	<div class="content">
		<div class="panel">
			<p class="slogan">学びを<span class="marker marker-dialogue">対話</span>し、<span class="marker marker-choice">選び</span>、<span class="marker marker-create">つくる</span>社会を<span class="marker marker-co-create">共創</span>する</p>
			<p class="description">
				Re:Schoolは、これからの教育や学びについて仲間と対話し、実践する教育系学生団体です。
			</p>
		</div>
	</div>
</main>

<style lang="postcss">
	main {

		height: 100svh;
		min-height: 0;
		padding: 0;
		overflow: hidden;

		position: relative;
		z-index: 0;
		isolation: isolate;
	}

	.background-slideshow {
		position: fixed;
		z-index: -1;
		inset: 0;
		overflow: hidden;
		background: var(--color-image-fallback);
	}

	.slide,
	.background-tint {
		position: absolute;
		inset: 0;
	}

	.slide {
		opacity: 0;
		transition: opacity 1.2s ease;
	}

	.slide :global(enhanced-img),
	.slide :global(picture),
	.slide :global(img) {
		width: 100%;
		height: 100%;
	}

	.slide :global(img) {
		display: block;
		object-fit: cover;
	}

	.slide.active {
		opacity: 1;
	}

	.background-tint {
		background: var(--color-image-overlay);
		backdrop-filter: blur(2px);
	}

	@media (prefers-reduced-motion: reduce) {
		.slide {
			transition: none;
		}
	}

	.content {
		position: absolute;
		z-index: 1;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.25rem;
		text-align: center;

		@media (min-width: 1024px) {
			inset: 7.5rem 0 10rem;
		}
	}

	@media (max-height: 700px) {
		main {
			height: auto;
			min-height: 100svh;
			overflow: visible;
		}

		.content {
			position: relative;
			inset: auto;
			box-sizing: border-box;
			min-height: 100svh;
			padding: 6rem 1.25rem 7rem;
		}
	}

	@media (max-height: 700px) and (max-width: 1023px) {
		.content {
			padding-bottom: 15rem;
		}
	}

	.panel {
		display: flex;
		flex-direction: column;
		gap: 1.125rem;
		align-items: center;
		max-width: 44rem;
		padding: clamp(1.75rem, 5vw, 3rem) clamp(1.25rem, 5vw, 3rem);
		border: 2px solid transparent;
		background:
			linear-gradient(var(--color-surface), var(--color-surface)) padding-box,
			var(--gradient-accent) border-box;
		border-radius: 1.25rem;
		box-shadow: 0 12px 40px var(--color-panel-shadow);
		backdrop-filter: blur(12px) saturate(1.05);
	}

	.slogan {
		margin: 0;
		font-size: clamp(1.75rem, 4.5vw, 2.75rem);
		font-weight: 700;
		line-height: 1.45;
		letter-spacing: 0.02em;
		color: var(--color-text-strong);
		text-wrap: balance;
	}

	.marker {
		position: relative;
		display: inline-block;
		isolation: isolate;
		white-space: nowrap;

		&::after {
			position: absolute;
			z-index: -1;
			right: -0.06em;
			bottom: 0.06em;
			left: -0.06em;
			height: 0.34em;
			border-radius: 0.12em 0.28em 0.1em 0.2em;
			background: var(--gradient-accent-soft);
			content: '';
			transform: scaleX(0) rotate(-1deg);
			transform-origin: left center;
			animation: marker-sweep 700ms cubic-bezier(0.2, 0.75, 0.25, 1) forwards;
		}
	}

	.marker-choice::after {
		animation-delay: 180ms;
	}

	.marker-create::after {
		animation-delay: 360ms;
	}

	.marker-co-create::after {
		animation-delay: 540ms;
	}

	@keyframes marker-sweep {
		to {
			transform: scaleX(1) rotate(-1deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.marker::after {
			transform: scaleX(1) rotate(-1deg);
			animation: none;
		}
	}

	.description {
		margin: 0;
		max-width: 32em;
		font-size: clamp(0.95rem, 2vw, 1.125rem);
		line-height: 1.85;
		letter-spacing: 0.01em;
		color: var(--color-text-muted);
		text-wrap: pretty;
	}

	p{
	    text-indent: 0;
		text-align: inherit;
	}
</style>
