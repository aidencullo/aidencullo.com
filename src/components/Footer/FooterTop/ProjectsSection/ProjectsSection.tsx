import React from 'react';
import PipenvTextLink from '@links/social/pipenv/PipenvTextLink/PipenvTextLink';
import TrueorFalseTextLink from '@links/projects/TrueorFalseTextLink/TrueorFalseTextLink';
import NoMailTextLink from '@links/projects/NoMailTextLink/NoMailTextLink';
import SeatFinderTextLink from '@links/projects/SeatFinderTextLink/SeatFinderTextLink';
import NotGPTTextLink from '@links/projects/NotGPTTextLink/NotGPTTextLink';
import MusicPlayerTextLink from '@links/projects/MusicPlayerTextLink/MusicPlayerTextLink';
import PublicArchiveTextLink from '@links/projects/PublicArchiveTextLink/PublicArchiveTextLink';
import DropTextLink from '@links/projects/DropTextLink/DropTextLink';
import VimeoCloneTextLink from '@links/projects/VimeoCloneTextLink/VimeoCloneTextLink';
import './ProjectsSection.css';

const ProjectsSection: React.FC = () => {
  const projects = [
    PipenvTextLink,
    TrueorFalseTextLink,
    NoMailTextLink,
    SeatFinderTextLink,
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
