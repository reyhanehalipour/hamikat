"use client";

import { Container, Typography } from "@mui/material";
import { TreeVisual } from "@/components/TreeVisual";
import { useTree } from "@/hooks/useTree";
import { initialTree } from "@/data/TreeDada";
import { ArcherContainer } from "react-archer";

export default function Home() {
  const { treeData, handleAction } = useTree(initialTree);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        حساب‌های اصلی
      </Typography>

      <ArcherContainer
        strokeColor="#b0b3b6ff"
        strokeWidth={2}
        lineStyle="curve"
      >
        <TreeVisual node={treeData} onAction={handleAction} />
      </ArcherContainer>
    </Container>
  );
}
