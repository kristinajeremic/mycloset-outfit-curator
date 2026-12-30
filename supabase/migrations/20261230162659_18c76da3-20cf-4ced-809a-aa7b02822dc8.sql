CREATE TABLE public.wardrobe_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 100),
  category text NOT NULL CHECK (category IN ('Tops','Bottoms','Dresses','Jackets','Shoes','Accessories')),
  brand text NOT NULL CHECK (char_length(btrim(brand)) BETWEEN 1 AND 100),
  color text NOT NULL CHECK (char_length(btrim(color)) BETWEEN 1 AND 50),
  size text NOT NULL CHECK (char_length(btrim(size)) BETWEEN 1 AND 30),
  season text NOT NULL CHECK (season IN ('Spring','Summer','Autumn','Winter','All Seasons')),
  image_url text NOT NULL,
  notes text CHECK (char_length(notes) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now(),
  -- image_url is a path inside the owner's folder of the private bucket
  CONSTRAINT image_in_own_folder CHECK (image_url LIKE user_id::text || '/%')
);
CREATE INDEX wardrobe_items_user_created_idx ON public.wardrobe_items (user_id, created_at DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.wardrobe_items TO authenticated;
GRANT ALL ON public.wardrobe_items TO service_role;
ALTER TABLE public.wardrobe_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own items" ON public.wardrobe_items FOR ALL TO authenticated
  USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id);

CREATE TABLE public.outfits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 100),
  description text CHECK (char_length(description) <= 500),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX outfits_user_created_idx ON public.outfits (user_id, created_at DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.outfits TO authenticated;
GRANT ALL ON public.outfits TO service_role;
ALTER TABLE public.outfits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own outfits" ON public.outfits FOR ALL TO authenticated
  USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id);

CREATE TABLE public.outfit_items (
  outfit_id uuid NOT NULL REFERENCES public.outfits(id) ON DELETE CASCADE,
  wardrobe_item_id uuid NOT NULL REFERENCES public.wardrobe_items(id) ON DELETE CASCADE,
  PRIMARY KEY (outfit_id, wardrobe_item_id)
);
CREATE INDEX outfit_items_wardrobe_item_idx ON public.outfit_items (wardrobe_item_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.outfit_items TO authenticated;
GRANT ALL ON public.outfit_items TO service_role;
ALTER TABLE public.outfit_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own outfit items" ON public.outfit_items FOR ALL TO authenticated
  USING (outfit_id IN (SELECT id FROM public.outfits WHERE user_id = (select auth.uid())))
  WITH CHECK (
    outfit_id IN (SELECT id FROM public.outfits WHERE user_id = (select auth.uid()))
    AND wardrobe_item_id IN (SELECT id FROM public.wardrobe_items WHERE user_id = (select auth.uid()))
  );

-- Saves an outfit and its items together, as the calling user (RLS applies).
CREATE FUNCTION public.create_outfit(p_name text, p_description text, p_item_ids uuid[])
RETURNS uuid LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE v_id uuid;
BEGIN
  IF coalesce(cardinality(p_item_ids), 0) = 0 THEN
    RAISE EXCEPTION 'An outfit needs at least one item';
  END IF;
  INSERT INTO outfits (name, description) VALUES (btrim(p_name), nullif(btrim(p_description), '')) RETURNING id INTO v_id;
  INSERT INTO outfit_items (outfit_id, wardrobe_item_id) SELECT v_id, x FROM (SELECT DISTINCT unnest(p_item_ids) AS x) s;
  RETURN v_id;
END $$;
REVOKE EXECUTE ON FUNCTION public.create_outfit(text, text, uuid[]) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.create_outfit(text, text, uuid[]) TO authenticated, service_role;

CREATE POLICY "Users read own clothing images" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'clothing-images' AND (storage.foldername(name))[1] = (select auth.uid())::text);
CREATE POLICY "Users upload own clothing images" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'clothing-images' AND (storage.foldername(name))[1] = (select auth.uid())::text);
CREATE POLICY "Users update own clothing images" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'clothing-images' AND (storage.foldername(name))[1] = (select auth.uid())::text)
  WITH CHECK (bucket_id = 'clothing-images' AND (storage.foldername(name))[1] = (select auth.uid())::text);
CREATE POLICY "Users delete own clothing images" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'clothing-images' AND (storage.foldername(name))[1] = (select auth.uid())::text);