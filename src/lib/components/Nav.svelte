<script lang="ts">
	import { page } from '$app/state';
	import {animate,stagger} from 'animejs';
	import { onMount } from 'svelte';

	let menuOpen = $state(false);
	let isHome = $derived(page.url.pathname === '/');

	const links = [
		{ label: 'トップ', href: '/', icon: ['M3 10.5 12 3l9 7.5', 'M5.5 9v11h13V9', 'M9.5 20v-6h5v6'] },
		{
			label: 'Re:Schoolとは',
			href: '/about',
			icon: ['M12 16v-4', 'M12 8h.01', 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0']
		},
		{
			label: '活動内容',
			href: '/activities',
			icon: ['M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z', 'M4 5.5v12', 'M8 7h8', 'M8 11h8']
		},
		{
			label: 'メンバー',
			href: '/members',
			icon: ['M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', 'M20 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75']
		},
		{
			label: 'お問い合わせ',
			href: '/contact',
			icon: ['M3 5h18v14H3z', 'm3 6 9 7 9-7']
		}
	];
	let visibleLinks = $derived(links.filter((link) => !isHome || link.href !== '/'));

	function closeMenu() {
		menuOpen = false;
	}

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') closeMenu();
	}

	onMount(() => {
        const referrer = document.referrer ? new URL(document.referrer) : null;
        if (referrer?.origin === window.location.origin) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }
        const letNavAnimate= animate(

            '.menu-link',
            { scale:[1,0.8,1.1,1] ,delay: stagger(100) ,duration: 500, easing: 'easeInOutQuad', loop: false }
        )
    });
</script>

<svelte:window onkeydown={handleWindowKeydown} />

<nav class="navbar" aria-label="メインナビゲーション">
	<ul
		id="primary-navigation"
		class="menu"
		class:closed={!menuOpen && !isHome}
		class:always-open={isHome}
	>
		{#each visibleLinks as link}
			<li>
				<a class="menu-link" href={link.href} onclick={closeMenu}>
					<svg class="menu-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
						{#each link.icon as path}
							<path d={path} />
						{/each}
					</svg>
					<span>{link.label}</span>
				</a>
			</li>
		{/each}
	</ul>

	{#if !isHome}
		<button
			class="menu-toggle"
			type="button"
			aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
			aria-expanded={menuOpen}
			aria-controls="primary-navigation"
			onclick={() => (menuOpen = !menuOpen)}
		>
			{#if menuOpen}閉じる{:else}メニュー{/if}
		</button>
	{/if}
</nav>

<style lang="postcss">
	.navbar {
		position: fixed;
		z-index: 20;
		inset-inline: 0;
		bottom: 0;
		display: flex;
		justify-content: center;
		padding: 0 1.5rem calc(1.5rem + env(safe-area-inset-bottom));
		pointer-events: none;

		@media (min-width: 1024px) {
			bottom: clamp(2rem, 5vh, 3rem);
		}

		@media (max-width: 1023px) {
			justify-content: flex-end;
			padding: 0 1rem calc(1rem + env(safe-area-inset-bottom));
		}
	}

	.menu {
		margin: 0;
		padding: 0;
		list-style: none;
		display: flex;
		align-items: center;
		gap: 0.6rem;
		border: 0;
		border-radius: 0;
		background: transparent;
		box-shadow: none;
		backdrop-filter: none;
		pointer-events: auto;

		@media (max-width: 1023px) {
			position: absolute;
			right: 1rem;
			bottom: calc(5rem + env(safe-area-inset-bottom));
			flex-direction: column;
			align-items: stretch;
			opacity: 1;
			transform: translateY(0);
			visibility: visible;
			transition:
				opacity 180ms ease,
				transform 180ms ease,
				visibility 0s linear;

			&.always-open {
				position: static;
			}

			&.closed {
				opacity: 0;
				transform: translateY(0.65rem);
				visibility: hidden;
				pointer-events: none;
				transition:
					opacity 180ms ease,
					transform 180ms ease,
					visibility 0s linear 180ms;
			}
		}

		@media (prefers-reduced-motion: reduce) {
			transition: none;

			&.closed {
				transition: none;
			}
		}
	}

	.menu-link {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		width: 10rem;
		box-sizing: border-box;
		padding: 0.75rem 0.85rem;
		text-align: center;
		border-radius: 999px;
		background: var(--color-surface-glass);
		backdrop-filter: blur(8px);
		border: 1px solid var(--color-accent-teal);
		color: var(--color-text);
		font-size: 0.92rem;
		text-decoration: none;
		white-space: nowrap;
		transition:
			background 160ms ease,
			color 160ms ease;

		&:focus-visible {
			background: var(--gradient-accent);
			color: var(--color-surface);
			outline: none;
		}

		@media (hover: hover) and (pointer: fine) {
			&:hover {
				background: var(--gradient-accent);
				color: var(--color-surface);
				outline: none;
			}
		}

		@media (max-width: 1023px) {
			justify-content: space-between;

			span {
				order: 1;
				text-align: left;
			}

			.menu-icon {
				order: 2;
			}
		}

		@media (prefers-reduced-motion: reduce) {
			transition: none;
		}
	}

	.menu-icon {
		flex: 0 0 1rem;
		width: 1rem;
		height: 1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.7;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.menu-toggle {
		display: none;
		pointer-events: auto;

		@media (max-width: 1023px) {
			width: 7rem;
			box-sizing: border-box;
			padding: 0.75rem 1.1rem;
			border: 1px solid transparent;
			border-radius: 999px;
			background:
			linear-gradient(var(--color-surface-glass), var(--color-surface-glass)) padding-box,
			var(--gradient-accent) border-box;
			backdrop-filter: blur(8px);
			color: var(--color-text);
			cursor: pointer;
			display: flex;
			align-items: center;
			justify-content: center;
			font-family: inherit;
			font-size: 0.92rem;
			font-weight: 400;
			transition:
				background 160ms ease,
				color 160ms ease;

			&:focus-visible {
				background: var(--gradient-accent);
				color: var(--color-surface);
				outline: none;
			}

			@media (hover: hover) and (pointer: fine) {
				&:hover {
					background: var(--gradient-accent);
					color: var(--color-surface);
					outline: none;
				}
			}
		}

		@media (prefers-reduced-motion: reduce) {
			transition: none;
		}
	}
</style>
