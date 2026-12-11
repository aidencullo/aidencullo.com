import React from 'react'
import Link from '@links/Link/Link'

const PublicArchiveTextLink: React.FC = () => {
  const url = "https://aidencullo.github.io/public-archive/"
  const title = "Library of the Internet"

  return (
    <Link href={url} title={title} isExternal={true}>
      {title}
    </Link>
  )
}

export default PublicArchiveTextLink
