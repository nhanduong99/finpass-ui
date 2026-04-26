import { SysRolePageAction } from "./sys-role-page-action";

export class SysRolePage {
  sysRolePageId!: number;
  sysRoleKey!: string;
  rolePageName!: string;
  rolePageRoute!: string;
  sortOrder!: number;
  sysRolePageAction!: SysRolePageAction[];
  sysRolePageActionCount!: number;
  id?:number;
}
