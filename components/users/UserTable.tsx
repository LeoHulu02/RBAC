import { Edit, Trash2, UserPlus } from "lucide-react";

import { PermissionGate } from "@/components/auth/PermissionGate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import users from "@/data/users.json";
import type { User } from "@/types/auth";

const typedUsers = users as User[];

export function UserTable() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle>User Management</CardTitle>
          <CardDescription>Manage employee accounts and assigned roles.</CardDescription>
        </div>
        <PermissionGate permission="user.manage">
          <Button size="sm">
            <UserPlus className="h-4 w-4" />
            Add User
          </Button>
        </PermissionGate>
      </CardHeader>
      <CardContent>
        <Table>
          <THead>
            <TR>
              <TH>Name</TH>
              <TH>Department</TH>
              <TH>Role</TH>
              <TH>Status</TH>
              <TH className="text-right">Action</TH>
            </TR>
          </THead>
          <TBody>
            {typedUsers.map((user) => (
              <TR key={user.id}>
                <TD>
                  <p className="font-medium text-slate-950">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </TD>
                <TD>{user.department}</TD>
                <TD>
                  <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                    {user.role}
                  </Badge>
                </TD>
                <TD>
                  <Badge variant={user.isActive ? "success" : "danger"}>
                    {user.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TD>
                <TD>
                  <div className="flex justify-end gap-2">
                    <PermissionGate permission="user.manage">
                      <Button variant="outline" size="sm">
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </PermissionGate>
                  </div>
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  );
}
