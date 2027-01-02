-- READ ONLY: run each SELECT separately in your authorized SQL Editor.
-- Public application schema only; change schema name only if approved.
-- A. Relations and RLS flags
SELECT n.nspname AS schema_name, c.relname AS relation_name,
       c.relkind AS relation_kind,
       CASE WHEN c.relkind IN ('r','p') THEN c.relrowsecurity END AS rls_enabled,
       CASE WHEN c.relkind IN ('r','p') THEN c.relforcerowsecurity END AS rls_forced
FROM pg_catalog.pg_class c
JOIN pg_catalog.pg_namespace n ON n.oid=c.relnamespace
WHERE n.nspname='public' AND c.relkind IN ('r','p','v','m')
ORDER BY relation_name;

-- B. Columns (no data or defaults)
SELECT table_schema,table_name,ordinal_position,column_name,data_type,udt_name,is_nullable
FROM information_schema.columns
WHERE table_schema='public'
ORDER BY table_name,ordinal_position;

-- C. Constraints (no app records)
SELECT table_schema,table_name,constraint_name,constraint_type
FROM information_schema.table_constraints
WHERE table_schema='public'
ORDER BY table_name,constraint_type,constraint_name;

-- D. Foreign-key relationship metadata
SELECT tc.table_name,kcu.column_name,ccu.table_schema AS referenced_schema,
       ccu.table_name AS referenced_table,ccu.column_name AS referenced_column,
       tc.constraint_name
FROM information_schema.table_constraints tc
JOIN information_schema.key_column_usage kcu
 ON tc.constraint_catalog=kcu.constraint_catalog
 AND tc.constraint_schema=kcu.constraint_schema AND tc.constraint_name=kcu.constraint_name
JOIN information_schema.referential_constraints rc
 ON rc.constraint_catalog=tc.constraint_catalog
 AND rc.constraint_schema=tc.constraint_schema AND rc.constraint_name=tc.constraint_name
JOIN information_schema.key_column_usage ccu
 ON ccu.constraint_catalog=rc.unique_constraint_catalog
 AND ccu.constraint_schema=rc.unique_constraint_schema AND ccu.constraint_name=rc.unique_constraint_name
 AND ccu.ordinal_position=kcu.position_in_unique_constraint
WHERE tc.table_schema='public' AND tc.constraint_type='FOREIGN KEY'
ORDER BY tc.table_name,tc.constraint_name,kcu.ordinal_position;

-- E. Policy summary (no expressions)
SELECT schemaname,tablename,policyname,permissive,roles,cmd
FROM pg_catalog.pg_policies
WHERE schemaname='public'
ORDER BY tablename,policyname;
