"use client";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Input,
  InputLabel,
  FormControl,
} from "@mui/material";
import { useState } from "react";

interface AddChildDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (label: string) => void;
}

export const AddChildDialog = ({ open, onClose, onConfirm }: AddChildDialogProps) => {
  const [newLabel, setNewLabel] = useState("");

  const handleAddChild = () => {
    const trimmedLabel = newLabel.trim();
    if (trimmedLabel !== "") {
      onConfirm(trimmedLabel);
      setNewLabel("");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} dir="rtl">
      <DialogTitle>افزودن زیرشاخه جدید</DialogTitle>
      <DialogContent>
        <FormControl fullWidth margin="dense">
          <InputLabel htmlFor="new-child-label">عنوان زیرشاخه</InputLabel>
          <Input
            id="new-child-label"
            autoFocus
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
          />
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>انصراف</Button>
        <Button onClick={handleAddChild} variant="contained">
          افزودن
        </Button>
      </DialogActions>
    </Dialog>
  );
};
