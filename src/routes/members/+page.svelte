<script lang="ts">
    import portraitWebp from "#lib/assets/images/reader.webp";
    import portraitFallback from "#lib/assets/images/reader.jpg";
</script>

<svelte:head>
    <title>メンバー｜Re:School</title>
    <meta
        name="description"
        content="Re:School代表、藤森貴大の紹介と代表メッセージです。"
    />
    <meta property="og:title" content="メンバー｜Re:School" />
    <meta
        property="og:description"
        content="Re:School代表、藤森貴大の紹介と代表メッセージです。"
    />
</svelte:head>

<main>
    <div class="page-content">
        <h1>メンバー</h1>
        <hr />
        <section class="member-card" aria-labelledby="representative-name">
            <div class="member-card__portrait">
                <picture>
                    <source srcset={portraitWebp} type="image/webp" />
                    <img src={portraitFallback} alt="藤森貴大の活動イメージ" />
                </picture>
            </div>
            <div class="member-card__body">
                <p class="member-card__role">代表</p>
                <h2 id="representative-name">藤森貴大</h2>
                <p class="member-card__name">Takahiro Fujimori</p>
                <p>
                    学生団体Re:School代表。神奈川県川崎市出身。早稲田大学文化構想学部2年（2026年度）。<br>2026年にはSteenz「10代名鑑」に掲載。
                </p>
            </div>
        </section>

        <section class="message" aria-labelledby="message-title">
            <h2 id="message-title">代表メッセージ</h2>
            <p>
                僕自身、中学・高校の約4年間は体調を崩し、思うように学校へ通えませんでした。その経験から、不登校を身近な課題として感じていました。
            </p>
            <p>
                その後、教育ボランティアとしてメタバースを活用したイベントに関わったとき、不登校の小学生が「こんな学校なら毎日でも通いたい」と話してくれました。その言葉が忘れられず、Re:Schoolの活動を始めました。
            </p>
            <p>
                目の前の一人の可能性を信じながら、これからの教育や学びを、仲間と一緒につくっていきたいと思っています。
            </p>
        </section>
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
    .member-card {
        display: grid;
        grid-template-columns: minmax(16rem, 0.75fr) minmax(0, 1.25fr);
        gap: 2.5rem;
        align-items: center;
        margin-top: 3rem;
    }
    .member-card__portrait {
        overflow: hidden;
        min-height: 22rem;
        border-radius: 1rem;
        background: var(--color-image-fallback);
    }
    .member-card__portrait picture {
        display: block;
        width: 100%;
        height: 100%;
    }
    .member-card__portrait img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    .member-card__body {
        padding: 1.5rem;
        border: 1px solid var(--color-accent-teal);
        border-radius: 1rem;
    }
    .member-card__role{
        margin: 0 0 0.5rem;
        color: var(--color-accent-teal);
        font-weight: 700;
        letter-spacing: 0.12em;
        text-indent: 0;
        text-transform: uppercase;
    }
    .member-card h2 {
        margin: 0;
        color: var(--color-text-strong);
        font-size: clamp(2rem, 4vw, 3rem);
    }
    .member-card__name {
        margin: 0.25rem 0 1.25rem;
        color: var(--color-text-muted);
        font-size: 1.05rem;
        text-indent: 0;
    }
    .member-card__body p:last-child {
        margin-bottom: 0;
        text-indent: 0;
    }
    .message {
        margin-top: 4rem;
        max-width: 48rem;
    }
    .message h2 {
        margin: 0 0 1.25rem;
        color: var(--color-text-strong);
        font-size: clamp(1.5rem, 3vw, 2.25rem);
    }
    @media (max-width: 700px) {
        .member-card {
            grid-template-columns: 1fr;
            gap: 1.25rem;
        }
        .member-card__portrait {
            height: 22rem;
        }
        .member-card__body {
            padding: 1.25rem;
        }
    }
</style>
