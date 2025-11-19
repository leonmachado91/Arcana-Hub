"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface ConfirmationDialogProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description: string
  confirmText?: string
  cancelText?: string
  destructive?: boolean
}

export function ConfirmationDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  destructive = false,
}: ConfirmationDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent className="bg-[#1A1A1A] border-[#333333]">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-serif text-2xl text-[#FDF6E3]">{title}</AlertDialogTitle>
          <AlertDialogDescription className="text-[#C4B5A0] leading-relaxed">{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="bg-[#252525] border-[#333333] text-[#FDF6E3] hover:bg-[#333333]">
            {cancelText}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className={`${
              destructive
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-gradient-to-r from-[#FFA500] to-[#E69500] hover:from-[#E69500] hover:to-[#CC8400] text-black"
            } font-semibold`}
          >
            {confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
