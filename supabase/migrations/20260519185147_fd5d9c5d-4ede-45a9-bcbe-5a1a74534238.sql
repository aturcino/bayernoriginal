
CREATE OR REPLACE FUNCTION public.validate_region_key()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.region_key IS NOT NULL AND NEW.region_key NOT IN (
    'oberbayern','chiemgau','allgaeu','franken','bayerischer-wald','garmisch-zugspitze','schwaben','oberpfalz'
  ) THEN
    RAISE EXCEPTION 'Invalid region_key: %', NEW.region_key;
  END IF;
  RETURN NEW;
END;
$function$;
