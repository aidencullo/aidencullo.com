import React from 'react'
import Link from '@links/Link/Link'

const AgainstAITextLink: React.FC = () => {
  const url = "https://aidencullo.github.io/ai-stories/"
  const title = "Against AI"

  return (
    <Link href={url} title={title} isExternal={true}>
      {title}
    </Link>
  )
}

export default AgainstAITextLink
