<script lang="ts">
  import ManateeLogo from '$lib/components/ManateeLogo.svelte';
  import PlayingCard from '$lib/components/PlayingCard.svelte';

  let selectedCard = $state('white-short');

  const overlongCardText = Array.from(
    { length: 80 },
    (_, index) =>
      `Another unnecessary detail in this deliberately overlong response, numbered ${index + 1}, continues the story well beyond what belongs on a card.`,
  ).join(' ');

  const whiteCards = [
    { id: 'white-short', text: 'Illegal immigrants.', watermark: 'BASE' },
    { id: 'white-medium', text: 'A fat bald man from the internet.', watermark: 'HOLIDAY' },
    {
      id: 'white-long',
      text: 'The unbelievably long consequence of an excessively complicated plan, involving an international committee, several suspiciously specific spreadsheets, and one person who insisted the whole thing would be easy.',
      watermark: 'LONG TEXT DECK',
    },
    { id: 'white-overflow', text: overlongCardText, watermark: 'SCROLL' },
  ];
  const handCards = whiteCards.map((card) => ({ ...card, minFontSize: 3, maxFontSize: 17 }));

  const blackCards = [
    { id: 'black-short', text: 'Why am I Sticky?', watermark: 'BASE' },
    { id: 'black-medium', text: "Why can't I sleep at night?", watermark: 'HOLIDAY' },
    {
      id: 'black-blanks',
      text: '___ is a sure sign of ___,\nunless you are ___. Then it is probably just ___.',
      watermark: 'PROMPTS',
      pickCount: 2,
    },
    { id: 'black-overflow', text: overlongCardText, watermark: 'SCROLL' },
  ];
</script>

<svelte:head>
  <title>Manatees Card and Theme Preview</title>
  <meta name="description" content="Preview Manatees cards and the dark theme." />
</svelte:head>

<main>
  <header>
    <p class="eyebrow">Design preview</p>
    <h1>Manatees cards and themes</h1>
    <p class="intro">Explore card layouts, long text, and how the table looks in dark mode.</p>
  </header>
  <section aria-labelledby="dark-mode-title">
    <h2 id="dark-mode-title">Dark mode</h2>
    <div class="dark-mode-showcase">
      <div class="showcase-copy">
        <div>
          <p class="showcase-eyebrow">Game table</p>
          <h3>A calmer table for low light</h3>
          <p>Panels shift to charcoal, while white response cards become cool gray for comfortable contrast.</p>
        </div>
        <div class="showcase-status" role="status">
          <span class="status-dot" aria-hidden="true"></span>
          Waiting for players
        </div>
      </div>
      <div class="card-grid">
        <PlayingCard text="A very suspicious manatee." type="white" watermark="BASE" />
        <PlayingCard text="Why am I Sticky?" type="black" watermark="BASE" />
        <PlayingCard text="Hidden response" type="white" faceDown />
        <PlayingCard text="Hidden prompt" type="black" faceDown />
      </div>
    </div>
  </section>
  <section aria-labelledby="logo-title">
    <h2 id="logo-title">M font comparison</h2>
    <div class="logo-comparison">
      <article class="logo-option">
        <ManateeLogo mFontStyle="current" />
        <h3>Current</h3>
        <p>Bold sans</p>
      </article>
      <article class="logo-option">
        <ManateeLogo mFontStyle="serif" />
        <h3>Serif</h3>
        <p>Classic contrast</p>
      </article>
      <article class="logo-option">
        <ManateeLogo mFontStyle="rounded" />
        <h3>Rounded</h3>
        <p>Soft terminals</p>
      </article>
      <article class="logo-option">
        <ManateeLogo mFontStyle="condensed" />
        <h3>Condensed</h3>
        <p>Narrow footprint</p>
      </article>
      <article class="logo-option">
        <ManateeLogo mFontStyle="humanist" />
        <h3>Humanist</h3>
        <p>Open forms</p>
      </article>
    </div>
  </section>

  <section aria-labelledby="white-title">
    <h2 id="white-title">White cards</h2>
    <div class="card-grid">
      {#each whiteCards as card (card.id)}
        <PlayingCard
          text={card.text}
          type="white"
          watermark={card.watermark}
          interactive
          selected={selectedCard === card.id}
          onSelect={() => (selectedCard = selectedCard === card.id ? '' : card.id)} />
      {/each}
    </div>
  </section>

  <section aria-labelledby="hand-title">
    <h2 id="hand-title">Your cards (hand size)</h2>
    <div class="hand-preview">
      {#each handCards as card (card.id)}
        <PlayingCard
          text={card.text}
          type="white"
          watermark={card.watermark}
          minFontSize={card.minFontSize}
          maxFontSize={card.maxFontSize} />
      {/each}
    </div>
  </section>

  <section aria-labelledby="black-title">
    <h2 id="black-title">Black cards</h2>
    <div class="card-grid">
      {#each blackCards as card (card.id)}
        <PlayingCard text={card.text} type="black" watermark={card.watermark} pickCount={card.pickCount} />
      {/each}
    </div>
  </section>

  <section aria-labelledby="back-title">
    <h2 id="back-title">Face-down cards</h2>
    <div class="card-grid face-down-grid">
      <PlayingCard text="Hidden response" type="white" faceDown />
      <PlayingCard text="Hidden prompt" type="black" faceDown />
    </div>
  </section>
</main>

<style>
  main {
    display: grid;
    align-content: start;
    gap: 2rem;
    width: min(100% - 2rem, 72rem);
    margin: 0 auto;
    padding: 2rem 0 3rem;
    color: #202a2b;
  }

  header {
    display: grid;
    gap: 0.35rem;
  }

  .intro {
    margin: 0;
    color: #647274;
  }

  .eyebrow {
    margin: 0;
    color: #087e78;
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
  }

  h1,
  h2 {
    margin: 0;
  }

  h1 {
    font-size: 2rem;
  }

  section {
    display: grid;
    gap: 0.8rem;
  }

  section h2 {
    font-size: 1.15rem;
  }

  .showcase-copy {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .showcase-copy h3,
  .showcase-copy p {
    margin: 0;
  }

  .showcase-copy h3 {
    margin-top: 0.25rem;
    font-size: 1.1rem;
  }

  .showcase-copy p:not(.showcase-eyebrow) {
    max-width: 36rem;
    margin-top: 0.35rem;
    color: #aab4c0;
  }

  .showcase-eyebrow {
    color: #72d6c6;
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
  }

  .showcase-status {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.7rem;
    border: 1px solid #3b4652;
    border-radius: 999px;
    color: #d3dae2;
    font-size: 0.8rem;
  }

  .status-dot {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: #72d6a4;
  }

  .logo-comparison {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    align-items: start;
    gap: 0.75rem;
  }

  .logo-option {
    --manatee-belly-color: #fffefa;
    display: grid;
    justify-items: center;
    align-content: start;
    gap: 0.5rem;
    min-width: 0;
    padding: 0.65rem;
    border: 1px solid #d9e1de;
    background: #fffefa;
    text-align: center;
  }

  .logo-option :global(.manatee-logo) {
    width: 100%;
  }

  .logo-option h3,
  .logo-option p {
    margin: 0;
  }

  .logo-option h3 {
    font-size: 0.85rem;
  }

  .logo-option p {
    color: #647274;
    font-size: 0.72rem;
    line-height: 1.3;
  }

  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 11rem), 1fr));
    align-items: start;
    gap: 1rem;
    max-width: 100%;
    padding-inline: 0.65rem;
  }

  .hand-preview {
    display: flex;
    align-items: flex-start;
    gap: 0.45rem;
    min-width: 0;
    padding: 0.65rem;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: thin;
  }

  .hand-preview :global(.playing-card) {
    flex: 1 1 0;
    width: 100%;
    min-width: 0;
    max-width: 9rem;
  }

  .face-down-grid {
    width: min(100%, 24rem);
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    main {
      width: min(100% - 1rem, 72rem);
      padding-top: 1rem;
    }

    .logo-comparison {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .showcase-copy {
      flex-direction: column;
    }

    .card-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.7rem;
    }

    .hand-preview :global(.playing-card) {
      flex: 0 0 min(9rem, 42vw);
      width: min(9rem, 42vw);
    }
  }
</style>
