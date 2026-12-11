import React from 'react';
import PersonalBlogTextLink from '@links/blogs/PersonalBlogTextLink/PersonalBlogTextLink';
import AgainstAITextLink from '@links/blogs/AgainstAITextLink/AgainstAITextLink';
import MiscellanyTextLink from '@links/blogs/MiscellanyTextLink/MiscellanyTextLink';
import StudyingWithChatGPTTextLink from '@links/blogs/StudyingWithChatGPTTextLink/StudyingWithChatGPTTextLink';
import './BlogsSection.css';

const BlogsSection: React.FC = () => {
  const blogs = [
    PersonalBlogTextLink,
    AgainstAITextLink,
    MiscellanyTextLink,
    StudyingWithChatGPTTextLink
  ];

  return (
    <>
    {blogs.map((BlogLinkComponent, index) => (
      <li key={index}>
        <BlogLinkComponent />
      </li>
    ))}
    </>
  );
};

export default BlogsSection;
