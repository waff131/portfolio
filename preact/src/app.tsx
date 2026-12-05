import { useState } from 'preact/hooks'

export function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="app">
      <section className="screen">
        <nav className="nav">
          <button
            className="nav-link"
            aria-current={currentPage === 'home'}
            onClick={() => {
              setCurrentPage('home')
            }}
          >
            Home
          </button>
          <button
            className="nav-link"
            aria-current={currentPage === 'contact'}
            onClick={() => {
              setCurrentPage('contact')
            }}
          >
            Contact
          </button>
          <button
            className="nav-link"
            aria-current={currentPage === 'showcase'}
            onClick={() => {
              setCurrentPage('showcase')
            }}
          >
            Showcase
          </button>
        </nav>

        <div className="card" key={currentPage}>
          {currentPage === 'home' && (
            <section className="home-view">
              <div className="profile">
                <img
                  className="profile-avatar"
                  alt="profile picture"
                  src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.u19AzMjO0qBwNb4A15GvFAAAAA%3Fr%3D0%26pid%3DApi&f=1&ipt=49f97b5f2fe977d5446625d44aa9288366426a766fc2fa2b83bfdf7c2d142627&ipo=images"
                />
                <div className="profile-details">
                  <span className="profile-name">waffen</span>
                  <span className="profile-role">Design & Software Designer</span>
                </div>
              </div>

              <div className="intro">
                <p className="intro-title">
                  Hi! I'm Waff, a<br />
                  Software Developer
                  <br />& UI, UX Designer.
                </p>
                <p className="intro-subtitle">
                  I can help you with designing modern
                  <br />
                  and minimal websites or with any other
                  <br />
                  graphical task.
                </p>
                <button className="intro-button" onClick={() => setCurrentPage('showcase')}>
                  See my work
                </button>
              </div>
            </section>
          )}

          {currentPage === 'contact' && (
            <section className="contact-view">
              <div className="contact-content">
                <div className="contact-intro">
                  <span className="contact-title">Let’s get started</span>
                  <p className="contact-description">
                    Got an idea you would like me to
                    <br />
                    work on? Or how about just a
                    <br />
                    friendly chat.
                  </p>
                </div>
                <div className="contact-form">
                  <div className="form-fields">
                    <input
                      disabled
                      title="unavailable"
                      type="email"
                      placeholder="Email"
                      className="form-input"
                    />
                    <input
                      disabled
                      title="unavailable"
                      type="text"
                      placeholder="Name"
                      className="form-input"
                    />
                  </div>
                  <textarea
                    disabled
                    title="unavailable"
                    placeholder="Leave a message"
                    className="form-message"
                    rows={3}
                  />
                </div>
              </div>
              <hr className="divider" />
              <div className="social-links">
                <a
                  href="https://discord.com/users/1563457168877817927"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Discord"
                >
                  <svg
                    className="social-icon is-active"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width="32"
                    height="32"
                  >
                    <path d="M18.59 5.89c-1.23-.57-2.54-.99-3.92-1.23c-.17.3-.37.71-.5 1.04c-1.46-.22-2.91-.22-4.34 0c-.14-.33-.34-.74-.51-1.04c-1.38.24-2.69.66-3.92 1.23c-2.48 3.74-3.15 7.39-2.82 10.98c1.65 1.23 3.24 1.97 4.81 2.46c.39-.53.73-1.1 1.03-1.69c-.57-.21-1.11-.48-1.62-.79c.14-.1.27-.21.4-.31c3.13 1.46 6.52 1.46 9.61 0c.13.11.26.21.4.31c-.51.31-1.06.57-1.62.79c.3.59.64 1.16 1.03 1.69c1.57-.49 3.17-1.23 4.81-2.46c.39-4.17-.67-7.78-2.82-10.98Zm-9.75 8.78c-.94 0-1.71-.87-1.71-1.94s.75-1.94 1.71-1.94s1.72.87 1.71 1.94c0 1.06-.75 1.94-1.71 1.94m6.31 0c-.94 0-1.71-.87-1.71-1.94s.75-1.94 1.71-1.94s1.72.87 1.71 1.94c0 1.06-.75 1.94-1.71 1.94" />
                  </svg>
                </a>
                <svg
                  className="social-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  width="24"
                  height="24"
                >
                  <path d="M13.95 4.24C11.86 1 7.58.04 4.27 2.05C1.04 4.06 0 8.44 2.09 11.67l.17.26l-.7 2.62l2.62-.7l.26.17c1.13.61 2.36.96 3.58.96c1.31 0 2.62-.35 3.75-1.05c3.23-2.1 4.19-6.39 2.18-9.71Zm-1.83 6.74c-.35.52-.79.87-1.4.96c-.35 0-.79.17-2.53-.52c-1.48-.7-2.71-1.84-3.58-3.15c-.52-.61-.79-1.4-.87-2.19c0-.7.26-1.31.7-1.75c.17-.17.35-.26.52-.26h.44c.17 0 .35 0 .44.35c.17.44.61 1.49.61 1.58c.09.09.05.76-.35 1.14c-.22.25-.26.26-.17.44c.35.52.79 1.05 1.22 1.49c.52.44 1.05.79 1.66 1.05c.17.09.35.09.44-.09c.09-.17.52-.61.7-.79c.17-.17.26-.17.44-.09l1.4.7c.17.09.35.17.44.26c.09.26.09.61-.09.87Z" />
                </svg>
                <svg
                  className="social-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="28"
                  height="28"
                >
                  <path d="m18.73 5.41l-1.28 1L12 10.46L6.55 6.37l-1.28-1A2 2 0 0 0 2 7.05v11.59A1.36 1.36 0 0 0 3.36 20h3.19v-7.72L12 16.37l5.45-4.09V20h3.19A1.36 1.36 0 0 0 22 18.64V7.05a2 2 0 0 0-3.27-1.64" />
                </svg>
              </div>
            </section>
          )}

          {currentPage === 'showcase' && (
            <section className="showcase-view">
              <span className="showcase-title">Showcase</span>
              <p className="showcase-subtitle">
                Your feedback means a lot, whether it's
                <br />
                praise or criticism.
              </p>
              <button className="showcase-button">Visual Design</button>
              <button disabled title="unavailable" className="showcase-button is-disabled">
                Applications & Websites
              </button>
            </section>
          )}
        </div>
      </section>
    </div>
  )
}