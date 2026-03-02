import { useState, useMemo, useCallback, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, CheckCircle2 } from "lucide-react";
import { BatchItem, ItemStatus } from "@/types/batch";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

// 분리된 컴포넌트 임포트
import { BottomActionBar } from "@/components/BottomActionBar";
import { DetailDrawer } from "@/components/DetailDrawer";
import { ConfirmModal } from "@/components/ConfirmModal";

interface StepReviewProps {
  batchId: string;
  items: BatchItem[];
  isLoading: boolean;
  isReadOnly: boolean;
  onConfirmAll: () => void;
  onItemUpdate: (id: string, updates: Partial<BatchItem>) => void;
  pdfUrl?: string | null;
  pdfText?: string | null;
}

const StepReview = ({ batchId, items, isLoading, isReadOnly, onConfirmAll, onItemUpdate, pdfUrl, pdfText }: StepReviewProps) => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ItemStatus>("all");
  const [selectedItem, setSelectedItem] = useState<BatchItem | null>(null);
  const [editingCell, setEditingCell] = useState<{ id: string; field: string } | null>(null);
  const [editValue, setEditValue] = useState("");
  
  // 모달 상태 분리
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  const filtered = useMemo(() => {
    let result = items;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (i) => i.item_name.toLowerCase().includes(q) || i.matched_name?.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") {
      result = result.filter((i) => i.status === statusFilter);
    }
    return result;
  }, [items, search, statusFilter]);

  // 참조 및 가상 스크롤 설정
  const parentRef = useRef<HTMLDivElement>(null);
  
  const rowVirtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 53, // 예상 기본 행 높이
    overscan: 10,
  });

  const stats = useMemo(() => ({
    total: items.length,
    confirmed: items.filter((i) => i.status === "확정").length,
    unconfirmed: items.filter((i) => i.status === "미확정").length,
    modified: items.filter((i) => i.is_modified).length,
  }), [items]);

  const handleDoubleClick = (item: BatchItem, field: string) => {
    if (isReadOnly) return;
    setEditingCell({ id: item.id, field });
    setEditValue(field === "quantity" ? (item.quantity?.toString() ?? "") : "");
  };

  const handleEditCommit = useCallback(async () => {
    if (!editingCell) return;
    const { id, field } = editingCell;
    if (field === "quantity") {
      const num = parseFloat(editValue);
      if (isNaN(num) || num < 0) {
        toast({ title: "오류", description: "유효한 숫자를 입력하세요.", variant: "destructive" });
        return;
      }
      // 소수점 3자리 확인
      const parts = editValue.split(".");
      if (parts[1] && parts[1].length > 3) {
        toast({ title: "오류", description: "소수점 3자리까지만 입력 가능합니다.", variant: "destructive" });
        return;
      }
      onItemUpdate(id, { quantity: num, is_modified: true });
    }
    setEditingCell(null);
  }, [editingCell, editValue, onItemUpdate]);

  const handleConfirmSave = async () => {
    setIsConfirming(true);
    try {
      const { error } = await supabase
        .from("batches")
        .update({ status: "확정" as any })
        .eq("id", batchId);
      if (error) throw error;
      
      const { error: itemsError } = await supabase
        .from("batch_items")
        .update({ status: "확정" as any })
        .eq("batch_id", batchId);
      if (itemsError) throw itemsError;

      toast({ title: "확정 저장 완료", description: `${stats.total}건이 확정되었습니다.` });
      onConfirmAll();
    } catch (e: any) {
      toast({ title: "오류", description: e.message, variant: "destructive" });
    } finally {
      setIsConfirming(false);
      setShowConfirmDialog(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 12 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-surface border rounded-md">
        <p className="text-muted-foreground mb-4">매칭된 결과가 없습니다.</p>
      </div>
    );
  }

  const virtualItems = rowVirtualizer.getVirtualItems();

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] relative pb-[64px]">
      {/* Search and Filters */}
      <div className="flex items-center justify-between gap-4 mb-4 shrink-0">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
          <Input
            placeholder="품목명 또는 매칭명 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10" // h-10(40px) overriding globally set 44px if needed, keeping mostly consistent
          />
        </div>
        <div className="flex items-center gap-2">
          <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v as any); }}>
            <SelectTrigger className="w-32 bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              <SelectItem value="미확정">미확정</SelectItem>
              <SelectItem value="확정">확정</SelectItem>
            </SelectContent>
          </Select>
          {!isReadOnly && (
            <Button variant="outline" size="default" onClick={() => setShowConfirmDialog(true)}>
              <CheckCircle2 className="h-4 w-4 mr-2" />
              일괄 확정
            </Button>
          )}
        </div>
      </div>

      {/* Virtual Table Area */}
      <div 
        className="flex-1 w-full border border-border rounded-md overflow-auto bg-surface shadow-1"
        ref={parentRef}
        style={{ scrollBehavior: 'smooth' }}
      >
        <Table className="w-full relative">
          <TableHeader className="sticky top-0 z-[var(--z-sticky)] bg-surface-2 shadow-sm">
            <TableRow className="hover:bg-transparent">
              <TableHead scope="col" className="w-[60px] text-center">#</TableHead>
              <TableHead scope="col" className="min-w-[280px]">품목명</TableHead>
              <TableHead scope="col" className="min-w-[200px]">매칭명</TableHead>
              <TableHead scope="col" className="w-[120px] text-right">공량</TableHead>
              <TableHead scope="col" className="w-[80px]">단위</TableHead>
              <TableHead scope="col" className="w-[100px]">참조페이지</TableHead>
              <TableHead scope="col" className="w-[80px]">신뢰도</TableHead>
              <TableHead scope="col" className="w-[80px]">상태</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {virtualItems.length > 0 && (
              <tr style={{ height: `${virtualItems[0]?.start ?? 0}px` }} />
            )}
            
            {virtualItems.map((virtualRow) => {
              const item = filtered[virtualRow.index];
              const idx = virtualRow.index;
              const isSelected = selectedItem?.id === item.id;
              
              return (
                <TableRow
                  key={item.id}
                  data-index={virtualRow.index}
                  ref={rowVirtualizer.measureElement}
                  className={cn(
                    "cursor-pointer group",
                    isSelected ? "bg-primary-50 hover:bg-primary-50 border-primary-600/20" : "hover:bg-surface-2",
                    isReadOnly && "cursor-default"
                  )}
                  onClick={() => setSelectedItem(item)}
                >
                  <TableCell className="text-muted-foreground text-[13px] tabular-nums text-center">
                    {idx + 1}
                  </TableCell>
                  <TableCell className="font-medium text-[14px]">
                    {item.item_name}
                  </TableCell>
                  <TableCell className="text-[14px] text-muted-foreground">
                    {item.matched_name ?? "-"}
                  </TableCell>
                  <TableCell
                    className="text-right tabular-nums text-[14px]"
                    onDoubleClick={() => handleDoubleClick(item, "quantity")}
                  >
                    {editingCell?.id === item.id && editingCell.field === "quantity" ? (
                      <Input
                        autoFocus
                        type="number"
                        step="0.001"
                        value={editValue}
                        aria-label="품목 공량 수정"
                        onChange={(e) => setEditValue(e.target.value)}
                        onBlur={handleEditCommit}
                        onKeyDown={(e) => e.key === "Enter" && handleEditCommit()}
                        className="h-8 w-24 text-right ml-auto px-2"
                      />
                    ) : (
                      <span className={cn(
                        item.is_modified && "text-primary-700 font-bold",
                        !isReadOnly && "group-hover:text-primary-600 transition-colors"
                      )} title={!isReadOnly ? "더블클릭하여 수정" : undefined}>
                        {item.quantity?.toFixed(3) ?? "-"}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-[13px] text-center">{item.unit ?? "-"}</TableCell>
                  <TableCell className="text-[13px] text-center">{item.ref_page ?? "-"}</TableCell>
                  <TableCell>
                    {item.confidence != null && (
                      <Badge variant={item.confidence >= 80 ? "default" : item.confidence >= 50 ? "secondary" : "destructive"} className="text-xs">
                        {item.confidence}%
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.status === "확정" ? "default" : "outline"} className="text-[12px]">
                      {item.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
            
            {virtualItems.length > 0 && (
              <tr style={{ height: `${rowVirtualizer.getTotalSize() - (virtualItems[virtualItems.length - 1]?.end ?? 0)}px` }} />
            )}
          </TableBody>
        </Table>
      </div>

      {/* 분리된 하단 액션바 적용 */}
      <BottomActionBar 
        stats={stats}
        isReadOnly={isReadOnly}
        onConfirm={() => setShowConfirmDialog(true)}
      />

      {/* 분리된 우측 서랍장 적용 */}
      <DetailDrawer 
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        pdfUrl={pdfUrl ?? undefined}
        pdfText={pdfText ?? undefined}
      />

      {/* 분리된 컨펌 모달 적용 */}
      <ConfirmModal
        open={showConfirmDialog}
        onOpenChange={setShowConfirmDialog}
        title="전체 확정 저장"
        description={`${stats.total}건의 매칭 결과를 확정하시겠습니까? 확정 후에는 수정이 불가합니다.`}
        onConfirm={handleConfirmSave}
        isConfirming={isConfirming}
      />
    </div>
  );
};

export default StepReview;
