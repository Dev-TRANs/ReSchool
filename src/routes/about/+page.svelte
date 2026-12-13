<script lang="ts">
    import { onMount } from "svelte";
    import { startAboutGalleryAnimation } from "#lib/animations/aboutGallery.ts";
    import Mirai1Webp from "#lib/assets/images/MiraiSchool001.webp";
    import Mirai1Fallback from "#lib/assets/images/MiraiSchool001.jpg";
    import Mirai2Webp from "#lib/assets/images/MiraiSchool002.webp";
    import Mirai2Fallback from "#lib/assets/images/MiraiSchool002.png";
    import Mirai3Webp from "#lib/assets/images/MiraiSchool003.webp";
    import Mirai3Fallback from "#lib/assets/images/MiraiSchool003.png";
    import Mirai4Webp from "#lib/assets/images/MiraiSchool004.webp";
    import Mirai4Fallback from "#lib/assets/images/MiraiSchool004.png";
    import MemberJoin from "#lib/components/MemberJoin.svelte";
    import Nexus2Webp from "#lib/assets/images/EduNexus002.webp";
    import Nexus2Fallback from "#lib/assets/images/EduNexus002.jpg";

    const values = [
        {
            title: "教育者であれ",
            text: "相手を尊重し、その人の成長・探究・実現を第一に考える。",
        },
        {
            title: "探究者であれ",
            text: "自ら問いを立て、考え続け、新たな可能性を探究する。",
        },
        {
            title: "リーダーであれ",
            text: "役職や立場にかかわらず、自ら考え、主体的に行動する。",
        },
    ];

    const galleryImages = [
        { webp: Mirai1Webp, fallback: Mirai1Fallback, alt: "未来の学校のプロジェクトでの集合写真" },
        { webp: Mirai2Webp, fallback: Mirai2Fallback, alt: "未来の学校のプロジェクトでの集合写真" },
        { webp: Mirai3Webp, fallback: Mirai3Fallback, alt: "未来の学校のプロジェクトでの集合写真" },
        { webp: Mirai4Webp, fallback: Mirai4Fallback, alt: "参加者同士で話し合う様子" },
        { webp: Nexus2Webp, fallback: Nexus2Fallback, alt: "教育についてのミーティングの様子" },
    ];

    onMount(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;

        const galleryAnimation = startAboutGalleryAnimation();
        const galleryViewport = document.querySelector(
            ".about-gallery__viewport",
        );
        const pauseGallery = () => galleryAnimation.pause();
        const resumeGallery = () => galleryAnimation.resume();

        galleryViewport?.addEventListener("mouseenter", pauseGallery);
        galleryViewport?.addEventListener("mouseleave", resumeGallery);

        return () => {
            galleryViewport?.removeEventListener("mouseenter", pauseGallery);
            galleryViewport?.removeEventListener("mouseleave", resumeGallery);
            galleryAnimation.revert();
        };
    });
</script>

<svelte:head>
    <title>Re:Schoolとは｜Re:School</title>
    <meta property="og:title" content="Re:Schoolとは｜Re:School" />
    <meta
        property="og:description"
        content="Re:Schoolは、教育のあり方を問い、新たな学びの可能性を探究する学生団体です。"
    />
    <meta
        name="description"
        content="Re:Schoolは、教育のあり方を問い、新たな学びの可能性を探究する学生団体です。"
    />
</svelte:head>

<main>
    <div class="about-content">
        <h1 class="about-title">
            <span class="about-title__brand">Re:School</span>について
        </h1>
        <hr />
        <section>
            <p>
                Re:Schoolは、教育のあり方を問い、新たな学びの可能性を探究する仲間が集まる団体です。教育に関心のある学生をはじめ、さまざまな人とつながりながら、対話や活動を重ねています。
            </p>
            <p>
                学校や地域、オンライン、メタバースなど、それぞれの場所で生まれる問いを大切にしながら、これからの学びをともにつくっていきます。
            </p>
        </section>
        <section class="about-gallery" aria-label="活動の様子">
            <div class="about-gallery__viewport">
                <div class="about-gallery__track">
                    {#each [0, 1, 2, 3, 4] as copyIndex}
                        <div
                            class="about-gallery__group"
                            aria-hidden={copyIndex !== 0}
                        >
                            {#each galleryImages as image}
                                <picture>
                                    <source srcset={image.webp} type="image/webp" />
                                    <img
                                        src={image.fallback}
                                        alt={copyIndex === 0 ? image.alt : ""}
                                    />
                                </picture>
                            {/each}
                        </div>
                    {/each}
                </div>
            </div>
        </section>
        <section class="about-vision">
            <p class="about-label">Vision</p>
            <h2>
                <span class="about-heading__phrase">次代を担う</span><span
                    class="about-heading__phrase"
                >
                    教育
                </span><span class="about-heading__phrase">
                    イノベーター
                </span><span class="about-heading__phrase">集団を創る</span>
            </h2>
            <p>
                教育のあり方を問い、新たな学びの可能性を探究し、社会に変化を生み出し続ける人々を育てる。個人の実践にとどまらず、その実践が組織や制度、社会へと広がり、次の教育イノベーションを生み出す循環をつくる。
            </p>
        </section>
        <section class="about-mission">
            <p class="about-label">Mission</p>
            <h2>
                <span class="about-heading__phrase">学びを対話し、</span><span
                    class="about-heading__phrase"
                >
                    選び、つくる社会
                </span><span class="about-heading__phrase">を共創する</span>
            </h2>
            <p>
                教育に関わる人々が立場や所属を越えて対話し、一人ひとりが自分に合った学びを選び、新たな学びのあり方をともにつくれる社会を目指す。教育を一部の専門家や機関だけのものにせず、誰もが学びの当事者として関われる環境をつくる。
            </p>
        </section>

        <section class="about-values" aria-labelledby="about-values-title">
            <p class="about-label">Values</p>
            <h2 id="about-values-title">
                <span class="about-heading__phrase">3つの</span><span
                    class="about-heading__phrase"
                >
                    価値観
                </span>
            </h2>
            <div class="about-values__grid">
                {#each values as value}
                    <article class="about-value">
                        <h3>{value.title}</h3>
                        <p>{value.text}</p>
                    </article>
                {/each}
            </div>
        </section>
        <section class="about-member-join" aria-label="メンバー参加">
            <MemberJoin />
        </section>
    </div>
</main>

<style lang="postcss">
    .about-title {
        word-break: normal;
        line-break: strict;
    }

    .about-title__brand {
        white-space: nowrap;
    }

    .about-heading__phrase {
        display: inline-block;
        white-space: nowrap;
    }

    hr {
        border: none;
        background: var(--gradient-accent);
        height: 2px;
    }

    .about-content {
        width: 100%;
        max-width: 72rem;
        margin-inline: auto;
        padding-bottom: 3rem;
    }

    .about-gallery {
        margin: 3rem 0;
    }

    .about-gallery__viewport {
        overflow: hidden;
        -webkit-mask-image: linear-gradient(
            90deg,
            transparent 0%,
            #000 8%,
            #000 92%,
            transparent 100%
        );
        mask-image: linear-gradient(
            90deg,
            transparent 0%,
            #000 8%,
            #000 92%,
            transparent 100%
        );
    }

    .about-gallery__track {
        display: flex;
        width: max-content;
    }

    .about-gallery__group {
        display: flex;
        flex: 0 0 auto;
        gap: 1.25rem;
        padding-right: 1.25rem;
    }

    .about-gallery__group picture {
        display: block;
        flex: 0 0 auto;
        height: 18rem;
    }

    .about-gallery__group img {
        display: block;
        width: auto;
        height: 100%;
        border-radius: 0.75rem;
    }

    .about-vision,
    .about-mission {
        margin-top: 3.5rem;
    }

    .about-vision h2,
    .about-mission h2,
    .about-values h2 {
        margin: 0.35rem 0 1rem;
        color: var(--color-text-strong);
        font-size: clamp(1.5rem, 3vw, 2.25rem);
        line-height: 1.4;
    }

    .about-label {
        margin: 0;
        max-width: 100%;
        color: var(--color-accent-teal);
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        text-indent: 0;
        word-break: keep-all;
        text-wrap: balance;

        @media (max-width: 639px) {
            font-size: 0.82rem;
            line-height: 1.7;
            letter-spacing: 0.1em;
            white-space: normal;
        }
    }

    .about-values {
        margin-top: 4.5rem;
    }

    .about-values__grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1.25rem;
    }

    .about-value {
        min-height: 5rem;
        padding: 1.5rem;
        border: 1px solid var(--color-accent-teal);
        border-radius: 1rem;
    }

    .about-value h3 {
        margin: 0 0 0.75rem;
        color: var(--color-text-strong);
        font-size: 1.35rem;
    }

    .about-value p:last-child {
        margin: 0;
        font-size: 1.05rem;
        text-indent: 0;
    }

    .about-member-join {
        margin-top: 4.5rem;
    }

    @media (max-width: 700px) {
        .about-values__grid {
            grid-template-columns: 1fr;
        }

        .about-value {
            min-height: auto;
        }
    }
</style>
