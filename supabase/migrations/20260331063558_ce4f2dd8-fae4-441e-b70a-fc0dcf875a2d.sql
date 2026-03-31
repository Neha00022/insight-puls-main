-- Create tracking_events table
CREATE TABLE public.tracking_events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  page TEXT NOT NULL,
  product_id TEXT,
  duration INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.tracking_events ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert tracking events (anonymous tracking)
CREATE POLICY "Anyone can insert tracking events"
  ON public.tracking_events FOR INSERT
  WITH CHECK (true);

-- Allow anyone to read tracking events (for dashboard)
CREATE POLICY "Anyone can read tracking events"
  ON public.tracking_events FOR SELECT
  USING (true);

-- Index for common queries
CREATE INDEX idx_tracking_events_product_id ON public.tracking_events (product_id);
CREATE INDEX idx_tracking_events_page ON public.tracking_events (page);
CREATE INDEX idx_tracking_events_created_at ON public.tracking_events (created_at DESC);