export default function Home() {
  return (
    <div className="container">
      <header className="header">
        <h1>My Simple Next.js page</h1>
      </header>

      <main className="main">
        <div className="content">
          <h2>Welcome to our homepage</h2>
          <div className="image-container">
            <img src="/R.jpeg" alt="Sample website image" className="sample-image" />
          </div>
          <p>My name is ali ahmad i am AI student .</p>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; AI Automation Expart .</p>
      </footer>
    </div>
  )
}