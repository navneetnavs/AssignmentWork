"use client";

import { useDepartments } from "../api";
import { Badge } from "@/components/ui/primitives";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Edit2, Trash2, Users } from "lucide-react";

export function DepartmentList() {
    const { data: departments, isLoading } = useDepartments();

    if (isLoading) {
        return <div className="space-y-4">
            {[1, 2, 3].map(i => <div key={i} className="h-16 bg-gray-50 rounded-lg animate-pulse"></div>)}
        </div>;
    }

    return (
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <Table>
                <TableHeader className="bg-gray-50/50">
                    <TableRow>
                        <TableHead className="w-[300px] text-xs font-semibold text-gray-500 uppercase tracking-wider h-10">Department</TableHead>
                        <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider h-10">Head of Department</TableHead>
                        <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider h-10">Parent Department</TableHead>
                        <TableHead className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider h-10">Status</TableHead>
                        <TableHead className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider pr-6 h-10">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {departments?.map((dept) => (
                        <TableRow key={dept.id} className="hover:bg-gray-50/80">
                            <TableCell className="font-medium py-3 px-4">
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold text-gray-900">{dept.name}</span>
                                    <span className="text-xs text-gray-500">Code: {dept.code}</span>
                                </div>
                            </TableCell>
                            <TableCell className="py-3 px-4">
                                <div className="flex items-center gap-2 text-sm text-gray-900">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs text-blue-600 font-medium">
                                        {dept.head?.charAt(0)}
                                    </div>
                                    {dept.head || "-"}
                                </div>
                            </TableCell>
                            <TableCell className="text-sm text-gray-600 py-3 px-4">
                                {dept.parentDepartment || "-"}
                            </TableCell>
                            <TableCell className="text-center py-3 px-4">
                                <Badge variant={dept.status === "Active" ? "success" : "default"}>{dept.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right pr-6 py-3 px-4">
                                <div className="flex justify-end gap-2">
                                    <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
