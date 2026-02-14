"use client";

import { useDesignations } from "../api";
import { Badge } from "@/components/ui/primitives";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Edit2, Trash2, TrendingUp } from "lucide-react";

export function DesignationList() {
    const { data: designations, isLoading } = useDesignations();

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
                        <TableHead className="w-[300px] text-xs font-semibold text-gray-500 uppercase tracking-wider h-10">Designation</TableHead>
                        <TableHead className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider h-10">Level</TableHead>
                        <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider h-10">Department</TableHead>
                        <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider h-10">Salary Range</TableHead>
                        <TableHead className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider h-10">Approval Authority</TableHead>
                        <TableHead className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider pr-6 h-10">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {designations?.map((des) => (
                        <TableRow key={des.id} className="hover:bg-gray-50/80">
                            <TableCell className="font-medium py-3 px-4">
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold text-gray-900">{des.name}</span>
                                    <span className="text-xs text-gray-500">Code: {des.code}</span>
                                </div>
                            </TableCell>
                            <TableCell className="py-3 px-4">
                                <div className="flex items-center justify-center gap-2 text-sm text-blue-600 font-medium">
                                    <TrendingUp className="w-4 h-4" />
                                    {des.level}
                                </div>
                            </TableCell>
                            <TableCell className="text-sm text-gray-600 py-3 px-4">
                                {des.department}
                            </TableCell>
                            <TableCell className="text-sm text-gray-600 font-medium py-3 px-4">
                                {des.salaryRange}
                            </TableCell>
                            <TableCell className="text-center py-3 px-4">
                                <div className={des.approvalAuthority === "Can Approve"
                                    ? "inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10"
                                    : "inline-flex items-center rounded-full bg-gray-50 px-2.5 py-0.5 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10"
                                }>
                                    {des.approvalAuthority}
                                </div>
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
