import './CurrentProjects.css'

export default function CurrentProjects() {
  return (
    <section className="current-projects" aria-labelledby="current-projects-title">
      <p className="current-projects-blogs"><a href="https://aidencullo.github.io/blogs/">All my blogs</a></p>
      <h2 id="current-projects-title">Current projects</h2>
      <ul>
        <li><a href="https://aidencullo.github.io/songs-of-the-week/">Songs of the Week</a></li>
        <li>
          <a href="https://aidencullo.github.io/telegram-news-agent/">Telegram News Agent</a>
          <ul>
            <li><a href="https://aidencullo.github.io/telegram-news-agent/chat/">Local AI Chat</a></li>
          </ul>
        </li>
        <li><a href="https://todo-app-4cn.pages.dev/">Todo Lists</a></li>
        <li><a href="https://aidencullo.github.io/vimeo-clone/">Vimeo Clone</a></li>
        <li><a href="https://aidencullo.github.io/music-player/">Music Player</a></li>
        <li><a href="https://aidencullo.github.io/public-archive/">The Library of the Internet</a></li>
        <li><a href="https://aidencullo.github.io/drop/">Drop</a></li>
      </ul>
    </section>
  )
}
