<script>
    import LogoWebp from '#lib/assets/logo.webp'
    import LogoFallback from '#lib/assets/logo.png'
</script>

<a href="/" class="header-link">
    <div class="header">
        <picture>
            <source srcset={LogoWebp} type="image/webp" />
            <img src={LogoFallback} alt="Re:School" />
        </picture>
        <p>Re:School</p>
    </div>
</a>


<style>
    .header-link{
        text-decoration: none;
        color: inherit;
    }
    .header{
        position:fixed;
        z-index: 2;
        top:0;
        left:0;
        display:flex;
        align-items:center;

        p{
            margin:0;
            padding:0;
            font-size:1.5rem;
            font-weight:bold;
            text-indent: 0;
        }
        img{
            position: relative;
            width:80px;
            max-width: 100%;
            aspect-ratio:1/1;
            margin:0.5rem;
        }

        @media (max-width: 767px) {
            width: 100%;
            box-sizing: border-box;
            padding: 0 0.5rem;
            background: color-mix(in srgb, var(--color-surface) 76%, transparent);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border-bottom: 1px solid rgb(64 56 47 / 0.06);

            p {
                font-size: 1.15rem;
            }

            img {
                width: 48px;
                margin: 0.35rem;
            }
        }
    }
</style>
