import React from 'react'
import Link from '@links/Link/Link'

const MiscellanyTextLink: React.FC = () => {
  const url = "https://aidencullo.github.io/my-blog/"
  const title = "Miscellany"

  return (
    <Link href={url} title={title} isExternal={true}>
      {title}
    </Link>
  )
}

export default MiscellanyTextLink
