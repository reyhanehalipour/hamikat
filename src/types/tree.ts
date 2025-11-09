export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

export type ActionType = "addChild" | "delete" | "cut" | "copy" | "paste";

export type Clipboard = {
  node: TreeNode;
  mode: "cut" | "copy";
} | null;

