import React from 'react';
import { FolderGit2 } from 'lucide-react';

const PROJECT_ICON_PATHS: Record<string, string> = {
  onyxchat: '/project-icons/onyxchat.svg',
  'blade-launcher': '/project-icons/blade-launcher.webp',
  'shield-protocol': '/project-icons/shield-protocol.png',
  kryptonide: '/project-icons/kryptonide.png',
  'sednium-cowork': '/project-icons/sednium-cowork.svg',
  sednicon: '/project-icons/sednicon.svg',
};

interface ProjectIconProps {
  projectId: string;
  projectName?: string;
  className?: string;
}

export const ProjectIcon: React.FC<ProjectIconProps> = ({
  projectId,
  projectName = 'Project',
  className = 'w-5 h-5',
}) => {
  const iconSrc = PROJECT_ICON_PATHS[projectId];

  if (iconSrc) {
    return (
      <img
        src={iconSrc}
        alt={`${projectName} icon`}
        loading="eager"
        decoding="sync"
        draggable={false}
        className={`object-cover select-none ${className}`}
      />
    );
  }

  return <FolderGit2 className={className} />;
};
