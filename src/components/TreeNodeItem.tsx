'use client';
import { Paper, Typography } from '@mui/material';
import { TreeNode } from '@/types/tree';
import { useState, MouseEvent } from 'react';

interface TreeNodeItemProps {
  node: TreeNode;
  hasChildren: boolean;
  isOpen: boolean;
  onToggle: () => void;
  onContextMenu: (e: MouseEvent<HTMLDivElement>) => void;
}

export const TreeNodeItem = ({
  node,
  hasChildren,
  isOpen,
  onToggle,
  onContextMenu,
}: TreeNodeItemProps) => {
  const [isHover, setIsHover] = useState(false);

  const nodeBg =
    isHover || (hasChildren && isOpen) ? '#ce9090' : '#fdfdfd';

  return (
    <Paper
      elevation={3}
      sx={{
        display:'inline-block',
        padding: 1,
        minWidth:200,
        textAlign: 'center',
        backgroundColor: nodeBg,
        border: '1px solid #ce9090',
        borderRadius: 2,
        fontSize: '0.7rem',
        wordWrap: 'break-word',
        overflowWrap: 'break-word',
        position: 'relative',
        cursor: 'pointer',
        transition: 'background-color 0.3s ease',
      }}
      onClick={onToggle}
      onContextMenu={onContextMenu}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      <Typography variant="body2" fontWeight={500}>
        {node.label}
      </Typography>
    </Paper>
  );
};
