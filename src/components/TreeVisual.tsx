"use client";
import { Box } from "@mui/material";
import { useState, MouseEvent } from "react";
import { ActionType, TreeNode } from "@/types/tree";
import { TreeNodeItem } from "./TreeNodeItem";
import { NodeMenu } from "./NodeMenu";
import { AddChildDialog } from "./AddChildDialog";
import { ArcherElement } from "react-archer";

interface Props {
  node: TreeNode;
  level?: number;
  onAction: (action: ActionType, node: TreeNode, extra?: any) => void;
}

export const TreeVisual = ({ node, level = 0, onAction }: Props) => {
  const indent = 250;
  const [isOpen, setIsOpen] = useState(true);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const hasChildren = Boolean(node.children?.length);

  const toggleChildren = () => {
    if (hasChildren) setIsOpen(!isOpen);
    setMenuAnchor(null);
  };

  const handleContextMenu = (e: MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setMenuAnchor(e.currentTarget);
  };

  const handleMenuAction = (action: ActionType) => {
    setMenuAnchor(null);
    if (action === "addChild") {
      setIsAddModalOpen(true);
      return;
    }
    onAction(action, node);
  };

  const handleAddChild = (label: string) => {
    onAction("addChild", node, { label });
    setIsAddModalOpen(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        direction: "rtl",
        gap: 1.2,
      }}
    >
      <ArcherElement
        id={node.id}
        relations={
          node.children?.map((child) => ({
            targetId: child.id,
            sourceAnchor: "left",
            targetAnchor: "right",
          })) || []
        }
      >
        <div>
          <TreeNodeItem
            node={node}
            hasChildren={hasChildren}
            isOpen={isOpen}
            onToggle={toggleChildren}
            onContextMenu={handleContextMenu}
          />
        </div>
      </ArcherElement>

      <NodeMenu
        anchorEl={menuAnchor}
        onClose={() => setMenuAnchor(null)}
        onAction={handleMenuAction}
        hasChildren={hasChildren}
      />

      <AddChildDialog
        open={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onConfirm={handleAddChild}
      />

      {isOpen &&
        hasChildren &&
        node.children!.map((child) => (
          <Box
            key={child.id}
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
            }}
          >
            <Box sx={{ width: indent }} />

            <TreeVisual node={child} level={level + 1} onAction={onAction} />
          </Box>
        ))}
    </Box>
  );
};
