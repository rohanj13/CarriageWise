import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <header class="site-header">
    <a class="brand" href="/" aria-label="CarriageWise home">
      <span class="brand-mark" aria-hidden="true">C</span>
      <span>CarriageWise</span>
    </a>
    <span class="status"><span class="status-dot"></span> Your calmer commute starts here</span>
  </header>

  <main>
    <section class="intro">
      <p class="eyebrow">A better way to board</p>
      <h1>Know where to stand<br />before the train arrives.</h1>
      <p class="intro-copy">Find the carriage that suits you, and see where to wait on the platform.</p>
    </section>

    <section class="journey-card" aria-labelledby="journey-title">
      <div class="journey-heading">
        <div>
          <p class="eyebrow">Journey planner</p>
          <h2 id="journey-title">Where are you heading?</h2>
        </div>
        <span class="sample-label">Preview</span>
      </div>
      <div class="fields">
        <label>
          <span>From</span>
          <input type="text" placeholder="Choose a station" aria-label="Starting station" />
        </label>
        <span class="journey-arrow" aria-hidden="true">→</span>
        <label>
          <span>To</span>
          <input type="text" placeholder="Choose a destination" aria-label="Destination station" />
        </label>
        <button type="button" disabled>Find my train</button>
      </div>
      <p class="note">Live journey and carriage information will be available when the transport feed is connected.</p>
    </section>

    <section class="features" aria-label="What CarriageWise helps with">
      <article class="feature-card">
        <span class="feature-icon" aria-hidden="true">↔</span>
        <h3>Platform-aware</h3>
        <p>Know where to wait, even when your train is stopping short.</p>
      </article>
      <article class="feature-card">
        <span class="feature-icon" aria-hidden="true">◉</span>
        <h3>Choose your carriage</h3>
        <p>Find the carriage features that matter for your journey.</p>
      </article>
      <article class="feature-card">
        <span class="feature-icon" aria-hidden="true">▥</span>
        <h3>Check occupancy</h3>
        <p>Make a more informed choice with up-to-date crowding levels.</p>
      </article>
    </section>
  </main>
  <footer>Built to make every platform feel a little easier.</footer>
`
