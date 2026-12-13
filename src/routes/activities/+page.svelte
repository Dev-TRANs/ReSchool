<script lang="ts">
    import EduNexus1Webp from "#lib/assets/images/EduNexus002.webp";
    import EduNexus1Fallback from "#lib/assets/images/EduNexus002.jpg";
    import VrChatWebp from "#lib/assets/images/VrChat001.webp";
    import VrChatFallback from "#lib/assets/images/VrChat001.jpg";
    import Mirai1Webp from "#lib/assets/images/MiraiSchool004.webp";
    import Mirai1Fallback from "#lib/assets/images/MiraiSchool004.png";

    const activities = [
        {
            name: "Edu Nexus",
            subtitle: "教育に関心のある学生のネットワーク",
            image: { webp: EduNexus1Webp, fallback: EduNexus1Fallback },
            text: [
                "教育や児童福祉に関心のある高校生・大学生が、学校や地域を越えてつながるコミュニティです。「もっと話してみたい」「何かしてみたい」という思いを持つ仲間と出会えます。",
                "オンラインイベント「Edu Nexercise」を月に1回開催。テーマごとに経験や考えを語り合います。宿泊イベント「Pop! Step! Camp!」や、LINEグループでの交流も行っています。",
                "教育観について対話する宿泊イベント「Pop! Step! Camp!」も開催しました。LINEグループには65名が参加しています（2026年11月15日時点）。"
            ]
        },
        {
            name: "キノシタ",
            subtitle: "メタバース上の学生の居場所",
            image: { webp: VrChatWebp, fallback: VrChatFallback },
            text: [
                "VRChatで開く学生向けの交流イベントです。樹の下で偶然出会った友人とゆっくり話すように、学校や住む場所を越えて、学生同士が気軽に集まれる場をつくっています。",
                "友達や顔見知りが増え、自分にとって心地よい居場所が広がるきっかけを、学生自身の手でつくることを大切にしています。通信制高校の高校生、不登校の中学生が多く参加しています。",
                "コミュニティは80名を超えています（2026年10月時点）。"
            ],
        },
        {
            name: "未来の学校デザインプロジェクト",
            subtitle: "未来の学びを考える",
            image: { webp: Mirai1Webp, fallback: Mirai1Fallback },
            text: [
                "「こんな学校だったら通いたい」。子どもたち自身の声から、これからの学校や学びを考えるプロジェクトです。静岡の未来を拓く会と連携し、高校生・大学生が企画や運営に関わります。",
                "2025年に静岡県で開催した「メタクラ」は、静岡の未来を拓く会と連携し、静岡市教育委員会の後援を受けました。この取り組みは2026年1月のRe:School設立以前から続いています。2026年10月には、小学生向けの「キミの学校をつくろう！」を静岡の未来を拓く会と共同運営し、街の発見や模造紙への表現、発表を通して子どもの声を学校や地域に届けました。",
                "2025年には静岡の未来を拓く会と連携し、静岡市教育委員会の後援を受けた「メタクラ」が開催されました。"
            ],
        },
        {
            name: "フリースクール立ち上げプロジェクト",
            subtitle: "新しい学びの場づくり",
            image: null,
            text: [
                "学校以外にも、子どもが自分のペースで過ごし、好きなことや「やってみたい」を見つけられる場所を増やしたいと考えています。",
                "調布で、一人ひとりの思いや関心を大切にするフリースクールの立ち上げを進めています。少人数から始める方向で、参加者の集め方、場所、運営方法を検討しています。",
            ],
        },
    ];
</script>

<svelte:head>
    <title>活動内容｜Re:School</title>
    <meta
        name="description"
        content="Edu Nexus、キノシタ、未来の学校デザイン、フリースクール立ち上げなど、Re:Schoolの活動内容を紹介します。"
    />
    <meta property="og:title" content="活動内容｜Re:School" />
    <meta
        property="og:description"
        content="Edu Nexus、キノシタ、未来の学校デザイン、フリースクール立ち上げなど、Re:Schoolの活動内容を紹介します。"
    />
</svelte:head>

<main>
    <div class="page-content">
        <h1>活動内容</h1>
        <hr />
        <p class="page-lead">
            対話を通して出会い、関心を行動へ変えて、学びの場をひろげています。
        </p>
        <div class="activity-list">
            {#each activities as activity, index}
                <article class="activity-card" class:has-image={Boolean(activity.image)} class:reverse={index % 2 === 1}>
                    {#if activity.image}
                    <div class="activity-card__image">
                        <picture>
                            <source srcset={activity.image.webp} type="image/webp" />
                            <img
                                src={activity.image.fallback}
                                alt={activity.name + "の活動の様子"}
                            />
                        </picture>
                    </div>
                    {/if}
                    <div class="activity-card__body">
                        <p class="activity-card__subtitle">
                            {activity.subtitle}
                        </p>
                        <h2>{activity.name}</h2>
                        {#each activity.text as paragraph}<p>
                                {paragraph}
                            </p>{/each}
                    </div>
                </article>
            {/each}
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
    .page-lead {
        width: 100%;
        max-width: none;
        margin: 2rem 0 3.5rem;
        font-size: clamp(1.05rem, 2vw, 1.25rem);
        text-indent: 0;
    }
    .activity-list {
        display: grid;
        gap: 3.5rem;
    }
    .activity-card {
        display: grid;
        gap: 2rem;
        align-items: center;
    }
    .activity-card.has-image {
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    }
    .activity-card:not(.has-image) {
        position: relative;
        grid-column: 1 / -1;
        grid-template-columns: 100% !important;
        width: 100% !important;
        max-width: none !important;
        padding: 0;
        margin: 0;
        border: none;
        border-radius: 0;
    }
    .activity-card:not(.has-image) .activity-card__body {
        width: 100%;
        max-width: none;
    }
    .activity-card:not(.has-image) .activity-card__body p {
        width: 100%;
        max-width: none;
    }
    .activity-card.reverse {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    }
    .activity-card.reverse:where(.has-image) .activity-card__image {
        order: 2;
    }
    .activity-card__image {
        overflow: hidden;
        border-radius: 1rem;
        background: var(--color-image-fallback);

        picture {
            display: block;
            width: 100%;
        }

        img {
            display: block;
            width: 100%;
            height: auto;
        }
    }
    .activity-card__body {
        padding: 0.5rem 0;
    }
    .activity-card__subtitle {
        margin: 0 0 0.35rem;
        color: var(--color-accent-teal);
        font-weight: 700;
        letter-spacing: 0.08em;
        text-indent: 0;
    }
    .activity-card h2 {
        margin: 0 0 1rem;
        color: var(--color-text-strong);
        font-size: clamp(1.4rem, 3vw, 2.1rem);
    }
    .activity-card__body
        p:not(.activity-card__subtitle):not(.activity-card__meta) {
    }
    @media (max-width: 700px) {
        .page-lead {
            width: 100%;
            max-width: none;
        }
        .activity-list {
            gap: 2.75rem;
        }
        .activity-card,
        .activity-card.reverse,
        .activity-card.has-image {
            grid-template-columns: 1fr;
            gap: 1.25rem;
        }
        .activity-card:not(.has-image) {
            grid-column: 1 / -1;
            grid-template-columns: 100% !important;
            width: 100% !important;
            max-width: none !important;
            padding: 0;
        }
        .activity-card.reverse .activity-card__image {
            order: 0;
        }
    }
</style>
