'use client';
import { Menu, MenuItem } from '@mui/material';
import { ActionType } from '@/types/tree';

interface NodeMenuProps {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onAction: (action: ActionType) => void;
  hasChildren: boolean;
}

export const NodeMenu = ({
  anchorEl,
  onClose,
  onAction,
  hasChildren,
}: NodeMenuProps) => (
  <Menu
    anchorEl={anchorEl}
    open={Boolean(anchorEl)}
    onClose={onClose}
    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    transformOrigin={{ vertical: 'top', horizontal: 'right' }}
    disableAutoFocusItem
  >
    <MenuItem onClick={() => onAction('cut')} disabled={hasChildren}>
      ✂️ برش دادن
    </MenuItem>
    <MenuItem onClick={() => onAction('copy')}>📋 کپی کردن</MenuItem>
    <MenuItem onClick={() => onAction('paste')}>📥 پیست کردن</MenuItem>
    <MenuItem onClick={() => onAction('delete')} disabled={hasChildren}>
      🗑 حذف
    </MenuItem>
    <MenuItem onClick={() => onAction('addChild')}>
      ➕ افزودن زیرشاخه
    </MenuItem>
  </Menu>
);
