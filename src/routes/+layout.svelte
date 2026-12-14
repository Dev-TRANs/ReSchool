<script lang="ts">
    import "../app.css";
    import faviconWebp from "#lib/assets/logo_bg.webp";
    import faviconFallback from "#lib/assets/logo_bg.png";
    import Nav from "#lib/components/Nav.svelte";
    import Header from "#lib/components/Header.svelte";
    import type { LayoutProps } from "./$types";
    import { page } from "$app/state";

    const siteOrigin = "https://reschool.stki.org";
    const canonicalUrl = $derived(`${siteOrigin}${page.url.pathname}`);
    const ogImageUrl = `${siteOrigin}/ogp.png?20261214`;
    const isHome = $derived(page.url.pathname === "/");

    $effect(() => {
        document.documentElement.classList.toggle("home-page", isHome);
        document.body.classList.toggle("home-page", isHome);
    });

    let { children }: LayoutProps = $props();
</script>

<svelte:head>
    <link rel="canonical" href={canonicalUrl} />
    <meta property="og:site_name" content="Re:School" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={canonicalUrl} />
    <meta property="og:locale" content="ja_JP" />
    <meta property="og:image" content={ogImageUrl} />
    <meta property="og:image:secure_url" content={ogImageUrl} />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Re:Schoolの紹介画像" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content={ogImageUrl} />
    <link rel="icon" type="image/webp" href={faviconWebp} />
    <link rel="icon" type="image/png" href={faviconFallback} />
    <link rel="shortcut icon" type="image/png" href={faviconFallback} />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossorigin="anonymous"
    />
    <link
        href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;700&display=swap"
        rel="stylesheet"
        media="print"
        onload={(event) => {
            (event.currentTarget as HTMLLinkElement).media = "all";
        }}
    />
</svelte:head>

<Header />
{@render children()}

<Nav />

{#if !isHome}
    <footer class="site-footer" aria-label="サイト情報">
        © 2026 Re:School
        <span aria-hidden="true">｜</span>
        Created by <a href="https://trans.stki.org/">TRANs</a>
    </footer>
{/if}

<style>
    :global(html),
    :global(body) {
        overflow-x: hidden;
    }

    :global(html.home-page),
    :global(body.home-page) {
        height: 100%;
        overflow: hidden;
        overscroll-behavior-x: none;
        position: relative;
        -webkit-overflow-scrolling-x: auto;
    }

    @media (max-height: 700px) {
        :global(html.home-page),
        :global(body.home-page) {
            height: auto;
            min-height: 100%;
            overflow-y: auto;
            overscroll-behavior-y: none;
            -webkit-overflow-scrolling: auto;
        }
    }

    :global(html:not(.home-page)),
    :global(body:not(.home-page)) {
        min-height: 100%;
        overflow-y: auto;
        overflow-x: hidden;
        overscroll-behavior-y: auto;
        -webkit-overflow-scrolling: touch;
    }

    :global(html:not(.home-page)) {
        overscroll-behavior-y: none;
    }

    .site-footer {
        width: 100%;
        box-sizing: border-box;
        padding: 1.25rem 1rem;
        text-align: center;
        font-size: 0.875rem;
        line-height: 1.5;
        color: var(--color-text-muted);
        background: var(--color-page-background);
        a {
            text-decoration: none;
            color: var(--color-text-muted);
        }
    }

    .site-footer span {
        display: inline-block;
        margin: 0 0.35rem;
    }
</style>
