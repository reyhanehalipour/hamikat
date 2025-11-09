import { useState } from "react";
import { TreeNode, ActionType, Clipboard } from "@/types/tree";

export const useTree = (initialTree: TreeNode) => {
  const [treeData, setTreeData] = useState<TreeNode>(initialTree);
  const [clipboard, setClipboard] = useState<Clipboard | null>(null);

  const generateUniqueId = (prefix: string): string =>
    `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const cloneNode = (node: TreeNode, parentId: string): TreeNode => ({
    id: generateUniqueId(parentId),
    label: node.label,
    children: node.children?.map((child) => cloneNode(child, parentId)) || [],
  });

  const removeNodeById = (node: TreeNode, id: string): TreeNode | null => {
    if (node.id === id) return node.children?.length ? { ...node } : null;

    const updatedChildren =
      node.children
        ?.map((child) => removeNodeById(child, id))
        .filter((child): child is TreeNode => child !== null) || [];

    return { ...node, children: updatedChildren };
  };

  const updateTree = (
    node: TreeNode,
    action: ActionType,
    targetNode: TreeNode,
    extra?: { label: string }
  ): TreeNode => {
    if (node.id === targetNode.id) {
      switch (action) {
        case "addChild": {
          const newChild: TreeNode = {
            id: generateUniqueId(node.id),
            label: extra!.label,
            children: [],
          };
          return { ...node, children: [...(node.children || []), newChild] };
        }
        case "paste": {
          if (!clipboard) return node;
          const newNode =
            clipboard.mode === "copy"
              ? cloneNode(clipboard.node, node.id)
              : { ...clipboard.node };
          return { ...node, children: [...(node.children || []), newNode] };
        }
      }
    }

    return {
      ...node,
      children:
        node.children?.map((child) =>
          updateTree(child, action, targetNode, extra)
        ) || [],
    };
  };

  const handleAction = (
    action: ActionType,
    targetNode: TreeNode,
    extra?: { label: string }
  ) => {
    switch (action) {
      case "cut":
      case "copy":
        setClipboard({ node: targetNode, mode: action });
        break;

      case "delete": {
        const updatedTree = removeNodeById(treeData, targetNode.id);
        if (updatedTree) setTreeData(updatedTree);
        break;
      }

      case "paste": {
        if (!clipboard) return;

        let treeToUpdate = treeData;
        if (clipboard.mode === "cut") {
          const treeWithoutCut = removeNodeById(treeData, clipboard.node.id);
          if (treeWithoutCut) treeToUpdate = treeWithoutCut;
          setClipboard(null);
        }

        setTreeData(updateTree(treeToUpdate, "paste", targetNode));
        break;
      }

      case "addChild":
        setTreeData((prev) => updateTree(prev, "addChild", targetNode, extra));
        break;
    }
  };

  return { treeData, handleAction };
};
