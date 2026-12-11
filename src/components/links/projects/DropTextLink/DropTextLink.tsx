import React from 'react'
import Link from '@links/Link/Link'

const DropTextLink: React.FC = () => {
  const url = "https://aidencullo.github.io/drop/"
  const title = "Drop"

  return (
    <Link href={url} title={title} isExternal={true}>
      {title}
    </Link>
  )
}

export default DropTextLink
