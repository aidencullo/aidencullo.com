import React from 'react';
import NotGPTTextLink from '@links/projects/NotGPTTextLink/NotGPTTextLink';
import MusicPlayerTextLink from '@links/projects/MusicPlayerTextLink/MusicPlayerTextLink';
import PublicArchiveTextLink from '@links/projects/PublicArchiveTextLink/PublicArchiveTextLink';
import DropTextLink from '@links/projects/DropTextLink/DropTextLink';
import VimeoCloneTextLink from '@links/projects/VimeoCloneTextLink/VimeoCloneTextLink';
import './ProjectsSection.css';

const ProjectsSection: React.FC = () => {
  const projects = [
    NotGPTTextLink,
    MusicPlayerTextLink,
    PublicArchiveTextLink,
    DropTextLink,
    VimeoCloneTextLink
  ];

  return (
    <>
    {projects.map((ProjectLinkComponent, index) => (
      <li key={index}>
        <ProjectLinkComponent />
      </li>
    ))}
    </>
  );
};

export default ProjectsSection;
