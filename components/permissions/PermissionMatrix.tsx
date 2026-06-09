import { CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import permissions from "@/data/permissions.json";
import roles from "@/data/roles.json";
import type { Permission, Role } from "@/types/rbac";

const typedPermissions = permissions as Permission[];
const typedRoles = roles as Role[];

export function PermissionMatrix() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Permission Matrix</CardTitle>
        <CardDescription>
          Role-to-permission mapping used by route guards and UI visibility.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <THead>
            <TR>
              <TH>Permission</TH>
              <TH>Category</TH>
              {typedRoles.map((role) => (
                <TH key={role.id}>{role.label}</TH>
              ))}
            </TR>
          </THead>
          <TBody>
            {typedPermissions.map((permission) => (
              <TR key={permission.key}>
                <TD>
                  <p className="font-medium text-slate-950">{permission.label}</p>
                  <p className="text-xs text-slate-500">{permission.key}</p>
                </TD>
                <TD>
                  <Badge>{permission.category}</Badge>
                </TD>
                {typedRoles.map((role) => (
                  <TD key={role.id}>
                    {role.permissions.includes(permission.key) ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <span className="text-slate-300">-</span>
                    )}
                  </TD>
                ))}
              </TR>
            ))}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  );
}
