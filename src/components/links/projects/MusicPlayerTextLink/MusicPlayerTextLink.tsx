import React from 'react'
import Link from '@links/Link/Link'

const MusicPlayerTextLink: React.FC = () => {
  const url = "https://aidencullo.github.io/music-player/"
  const title = "Music Player"

  return (
    <Link href={url} title={title} isExternal={true}>
      {title}
    </Link>
  )
}

export default MusicPlayerTextLink
