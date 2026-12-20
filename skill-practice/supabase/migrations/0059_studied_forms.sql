-- Una spunta personale, non un requisito d'esame né una registrazione di pratica.
-- marked_at è il momento della spunta, non la data della prima lezione.
CREATE TABLE public.studied_forms (
  user_id uuid NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  skill_id uuid NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
  marked_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, skill_id)
);
CREATE INDEX studied_forms_skill_idx ON public.studied_forms (skill_id);
ALTER TABLE public.studied_forms ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.studied_forms FROM PUBLIC, anon, authenticated;
GRANT SELECT, DELETE, INSERT (user_id, skill_id) ON public.studied_forms TO authenticated;

-- Come list_locked_skill_outline, include i gradi futuri senza leggere contenuti
-- didattici. Un'unica definizione del denominatore e delle forme spuntabili.
CREATE FUNCTION public.list_form_curriculum()
RETURNS TABLE (
  skill_id uuid,
  discipline public.discipline,
  minimum_grade_value int,
  studied boolean
)
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT s.id, s.discipline, s.minimum_grade_value, sf.skill_id IS NOT NULL
  FROM public.user_profiles p
  JOIN public.skills s ON s.school_id = p.school_id
  LEFT JOIN public.studied_forms sf ON sf.user_id = p.id AND sf.skill_id = s.id
  WHERE p.id = (SELECT auth.uid())
    AND NOT s.is_extra
    AND s.category IN ('forme', 'armi_forma')
    AND (
      p.content_access_mode = 'all_school_content'
      OR (s.discipline = 'shaolin' AND p.assigned_level_shaolin <> 0)
      OR (s.discipline = 'taichi' AND p.assigned_level_taichi <> 0)
    )
  ORDER BY s.id
$$;
REVOKE EXECUTE ON FUNCTION public.list_form_curriculum() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.list_form_curriculum() TO authenticated;

CREATE POLICY studied_forms_read ON public.studied_forms
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
CREATE POLICY studied_forms_insert ON public.studied_forms
  FOR INSERT TO authenticated WITH CHECK (
    user_id = (SELECT auth.uid())
    AND skill_id IN (SELECT c.skill_id FROM public.list_form_curriculum() c)
  );
CREATE POLICY studied_forms_delete ON public.studied_forms
  FOR DELETE TO authenticated USING (user_id = (SELECT auth.uid()));
