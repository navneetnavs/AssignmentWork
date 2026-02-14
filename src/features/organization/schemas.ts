import { z } from "zod";

export const OrganizationSchema = z.object({
    id: z.string().optional(),
    name: z.string().min(1, "Organization name is required"),
    code: z.string().min(1, "Organization code is required"),
    type: z.string().min(1, "Type is required"),
    timezone: z.string().min(1, "Timezone is required"),
    currency: z.string().min(1, "Currency is required"),
    workWeek: z.string().min(1, "Work week is required"),
    standardHours: z.string().min(1, "Standard hours are required"),
    address: z.string().optional(),
    phone: z.string().optional(),
    website: z.string().url().optional().or(z.literal("")),
    email: z.string().email().optional().or(z.literal("")),
    status: z.enum(["Active", "Inactive"]).default("Active"),
    logo: z.string().optional(),
});

export const BranchSchema = z.object({
    id: z.string().optional(),
    name: z.string().min(1, "Branch name is required"),
    code: z.string().min(1, "Branch code is required"),
    organization: z.string().min(1, "Organization is required"),
    address: z.string().min(1, "Address is required"),
    geofence: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().email().optional().or(z.literal("")),
    status: z.enum(["Active", "Inactive"]).default("Active"),
});

export const DepartmentSchema = z.object({
    id: z.string().optional(),
    name: z.string().min(1, "Department name is required"),
    code: z.string().min(1, "Department code is required"),
    head: z.string().optional(),
    parentDepartment: z.string().optional(),
    status: z.enum(["Active", "Inactive"]).default("Active"),
});

export const DesignationSchema = z.object({
    id: z.string().optional(),
    name: z.string().min(1, "Designation name is required"),
    code: z.string().min(1, "Code is required"),
    level: z.string().min(1, "Level is required"),
    department: z.string().min(1, "Department is required"),
    salaryRange: z.string().min(1, "Salary range is required"),
    approvalAuthority: z.enum(["No Authority", "Can Approve"]).default("No Authority"),
});

export type Organization = z.infer<typeof OrganizationSchema>;
export type Branch = z.infer<typeof BranchSchema>;
export type Department = z.infer<typeof DepartmentSchema>;
export type Designation = z.infer<typeof DesignationSchema>;
