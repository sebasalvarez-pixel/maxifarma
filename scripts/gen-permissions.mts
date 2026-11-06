import { writeFileSync } from "node:fs";
import { permissionsSql } from "../src/domain/rbac.ts";

writeFileSync(new URL("../supabase/migrations/20261106000300_permissions.sql", import.meta.url), permissionsSql());
console.log("supabase/migrations/20261106000300_permissions.sql actualizado");
