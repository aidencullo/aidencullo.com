import React from 'react'
import Link from '@links/Link/Link'

const NotGPTTextLink: React.FC = () => {
  const url = "https://aidencullo.github.io/notgpt/"
  const title = "not GPT"

  return (
    <Link href={url} title={title} isExternal={true}>
      {title}
    </Link>
  )
}

export default NotGPTTextLink
