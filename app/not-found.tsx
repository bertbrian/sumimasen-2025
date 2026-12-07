// Renders under the bare root layout, so it links the kit's stylesheets itself.
export default function NotFound() {
  return (
    <>
      <link rel="stylesheet" href="/assets/system.css" precedence="kit" />
      <link rel="stylesheet" href="/brand/site.css" precedence="kit" />
      <main id="top">
        <section className="section" aria-labelledby="nf-h">
          <div className="wrap stack-5 not-found">
            <a href="/" aria-label="SUMIMASEN home">
              <img className="logo-neon logo-neon--foot" src="/brand/logo-neon.png" alt="SUMIMASEN すみません" width="960" height="277" />
            </a>
            <h1 id="nf-h">Sumimasen, this page does not exist</h1>
            <p className="t-lead">The link may be old. The five condoms are one click away.</p>
            <div className="btn-row">
              <a className="btn btn--primary" href="/#products">Explore our products</a>
              <a className="btn btn--secondary" href="/">Go to the home page</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
