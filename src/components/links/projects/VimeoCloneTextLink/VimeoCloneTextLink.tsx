import React from 'react'
import Link from '@links/Link/Link'

const VimeoCloneTextLink: React.FC = () => {
  const url = "https://aidencullo.github.io/vimeo-clone/"
  const title = "Vimeo Clone"

  return (
    <Link href={url} title={title} isExternal={true}>
      {title}
    </Link>
  )
}

export default VimeoCloneTextLink
