<section class="join-card" aria-labelledby="join-title">
	<h2 id="join-title">メンバー参加</h2>
	<p>Re:Schoolの活動に参加したい方は、メンバー参加フォームからご連絡ください。</p>
	<a class="join-button" href="https://docs.google.com/forms/d/e/1FAIpQLSdS51BwTEYJDi4EUdhmLNZKPeVq8JD5iTY66U5q22xlTjDoQg/viewform">メンバー参加フォーム</a>
</section>

<style lang="postcss">
	.join-card {
		box-sizing: border-box;
		padding: clamp(1.5rem, 4vw, 2.25rem);
		border: 1px solid var(--color-accent-teal);
		border-radius: 1rem;
		background: var(--color-surface);
	}

	.join-card h2 {
		margin: 0 0 1rem;
		color: var(--color-text-strong);
		font-size: clamp(1.5rem, 3vw, 2rem);
	}

	.join-card p {
		text-indent: 0;
	}

	.join-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		margin-top: 1.25rem;
		padding: 0.85rem 1.25rem;
		border: 1px solid transparent;
		border-radius: 999px;
		background:
			linear-gradient(var(--color-surface), var(--color-surface)) padding-box,
			var(--gradient-accent) border-box;
		color: var(--color-text-strong);
		font-weight: 700;
		text-decoration: none;
		transition: background 160ms ease, color 160ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.join-button:hover {
			background: var(--gradient-accent);
			color: var(--color-surface);
		}
	}

	@media (max-width: 700px) {
		.join-card {
			min-height: auto;
		}

		.join-button {
			width: 100%;
			box-sizing: border-box;
		}
	}
</style>
