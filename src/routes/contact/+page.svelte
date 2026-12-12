<script lang="ts">
	const contactMethods = [
		{
			label: 'メール',
			value: 'reschool.student@gmail.com',
			href: 'mailto:reschool.student@gmail.com'
		},
		{
			label: 'Instagram',
			value: '@reschool.student',
			href: 'https://www.instagram.com/reschool.student/'
		}
	];
</script>

<svelte:head>
	<title>お問い合わせ｜Re:School</title>
	<meta name="description" content="Re:Schoolへのお問い合わせ、メンバー参加、Instagram・メールでの連絡先をご案内します。" />
</svelte:head>

<main>
	<div class="page-content">
		<h1>お問い合わせ</h1>
		<hr />

		<section class="contact-intro" aria-labelledby="contact-intro-title">
			<h2 id="contact-intro-title">教育や学びに関心のある方、<br />一緒に活動してみたい方をお待ちしています。</h2>
			<p>経験や専門知識がなくても大丈夫です。気になる活動や関わり方を、まずは気軽にご相談ください。</p>
		</section>

		<div class="contact-grid">
			<section class="join-card" aria-labelledby="join-title">
				<h2 id="join-title">メンバー参加</h2>
				<p>Re:Schoolの活動に参加したい方は、メンバー参加フォームからご連絡ください。</p>
				<a class="join-button" href="https://docs.google.com/forms/d/e/1FAIpQLSdS51BwTEYJDi4EUdhmLNZKPeVq8JD5iTY66U5q22xlTjDoQg/viewform">メンバー参加フォーム</a>
			</section>

			<section class="contact-card" aria-labelledby="contact-title">
				<h2 id="contact-title">各種お問い合わせ</h2>
				<div class="contact-methods">
					{#each contactMethods as method}
						<a class="contact-method" href={method.href} target={method.label === 'Instagram' ? '_blank' : undefined} rel={method.label === 'Instagram' ? 'noreferrer' : undefined}>
							<span>{method.label}</span>
							<strong>{method.value}</strong>
						</a>
					{/each}
				</div>
			</section>
		</div>
	</div>
</main>

<style lang="postcss">
	.page-content {
		width: 100%;
		max-width: 72rem;
		margin-inline: auto;
	}

	hr {
		border: none;
		background: var(--gradient-accent);
		height: 2px;
	}

	.contact-intro {
		max-width: 48rem;
		margin: 3rem 0;
	}

	.contact-intro h2 {
		margin: 0 0 1rem;
		color: var(--color-text-strong);
		font-size: clamp(1.5rem, 3vw, 2.25rem);
		line-height: 1.55;
	}

	.contact-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.join-card,
	.contact-card {
		min-height: 20rem;
		box-sizing: border-box;
		padding: clamp(1.5rem, 4vw, 2.25rem);
		border: 1px solid var(--color-accent-teal);
		border-radius: 1rem;
		background: var(--color-surface);
	}

	.join-card h2,
	.contact-card h2 {
		margin: 0 0 1rem;
		color: var(--color-text-strong);
		font-size: clamp(1.5rem, 3vw, 2rem);
	}

	.join-card p:not(.join-card__label) {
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

	.contact-methods {
		display: grid;
		gap: 0.75rem;
		margin-top: 1.5rem;
	}

	.contact-method {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		padding: 1rem 1.1rem;
		border-radius: 0.75rem;
		background: color-mix(in srgb, var(--color-accent-teal) 8%, var(--color-surface));
		color: var(--color-text);
		text-decoration: none;
	}

	.contact-method span {
		font-size: 0.85rem;
		font-weight: 700;
		color: var(--color-accent-teal);
	}

	.contact-method strong {
		overflow-wrap: anywhere;
		font-size: 1.05rem;
	}

	@media (max-width: 700px) {
		.contact-grid {
			grid-template-columns: 1fr;
		}

		.join-card,
		.contact-card {
			min-height: auto;
		}

		.join-button {
			width: 100%;
			box-sizing: border-box;
		}
	}
</style>
