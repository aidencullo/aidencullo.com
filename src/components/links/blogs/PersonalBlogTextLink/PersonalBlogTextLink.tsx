import React from 'react'
import Link from '@links/Link/Link'

const PersonalBlogTextLink: React.FC = () => {
  const url = "https://blog.aidencullo.com/"
  const title = "My Blog"

  return (
    <Link href={url} title={title} isExternal={true}>
      {title}
    </Link>
  )
}

export default PersonalBlogTextLink
