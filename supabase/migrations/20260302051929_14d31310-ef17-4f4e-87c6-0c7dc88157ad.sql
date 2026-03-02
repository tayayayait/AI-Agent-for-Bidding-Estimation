
-- Create enum type for batch status
CREATE TYPE public.batch_status AS ENUM ('입력', '진행', '완료', '확정');

-- Create enum type for item status
CREATE TYPE public.item_status AS ENUM ('미확정', '확정');

-- Create batches table
CREATE TABLE public.batches (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  status public.batch_status NOT NULL DEFAULT '입력',
  total_items INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create batch_items table
CREATE TABLE public.batch_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  batch_id UUID NOT NULL REFERENCES public.batches(id) ON DELETE CASCADE,
  item_name TEXT NOT NULL,
  quantity NUMERIC(15, 3),
  unit TEXT,
  ref_page TEXT,
  matched_name TEXT,
  confidence NUMERIC(5, 2),
  status public.item_status NOT NULL DEFAULT '미확정',
  is_modified BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.batch_items ENABLE ROW LEVEL SECURITY;

-- Public read/write policies for PoC (no auth required)
CREATE POLICY "Allow all access to batches" ON public.batches FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all access to batch_items" ON public.batch_items FOR ALL USING (true) WITH CHECK (true);

-- Index for batch_items lookup
CREATE INDEX idx_batch_items_batch_id ON public.batch_items(batch_id);

-- Update timestamp trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_batches_updated_at BEFORE UPDATE ON public.batches FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_batch_items_updated_at BEFORE UPDATE ON public.batch_items FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
