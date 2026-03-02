import { useEffect } from "react";
import { ConfirmModal } from "./ConfirmModal";

export function useUnsavedChangesGuard(hasUnsavedChanges: boolean) {
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);
}

export function UnsavedNavigationGuard({
  isOpen,
  onConfirm,
  onCancel,
}: {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <ConfirmModal
      open={isOpen}
      onOpenChange={(open) => !open && onCancel()}
      title="저장되지 않은 변경 사항이 있습니다"
      description="현재 페이지의 모든 미저장 작업이 손실됩니다. 정말로 이동하시겠습니까?"
      onConfirm={onConfirm}
    />
  );
}
