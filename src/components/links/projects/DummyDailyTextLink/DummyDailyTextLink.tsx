import React from 'react'
import Link from '@links/Link/Link'

const DummyDailyTextLink: React.FC = () => {
  const url = "https://aidencullo.github.io/news-site/"
  const title = "The Dummy Daily"

  return (
    <Link href={url} title={title} isExternal={true}>
      {title}
    </Link>
  )
}

export default DummyDailyTextLink
