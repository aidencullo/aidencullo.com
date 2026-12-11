import React from 'react'
import Link from '@links/Link/Link'

const StudyingWithChatGPTTextLink: React.FC = () => {
  const url = "https://aidencullo.github.io/studying-with-chatgpt/"
  const title = "Studying with ChatGPT"

  return (
    <Link href={url} title={title} isExternal={true}>
      {title}
    </Link>
  )
}

export default StudyingWithChatGPTTextLink
