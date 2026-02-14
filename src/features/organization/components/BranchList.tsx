"use client";

import { useBranches } from "../api";
import { Card, CardContent } from "@/components/ui/primitives";
import { Badge } from "@/components/ui/primitives";
import { Edit2, Trash2, MapPin, Mail, Phone, Lock, Unlock } from "lucide-react";

export function BranchList() {
    const { data: branches, isLoading } = useBranches();

    if (isLoading) {
        return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <div key={i} className="h-64 bg-gray-100 rounded-xl animate-pulse"></div>)}
        </div>;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {branches?.map((branch) => (
                <Card key={branch.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="font-semibold text-gray-900">{branch.name}</h3>
                                    <Badge variant={branch.status === "Active" ? "success" : "default"}>{branch.status}</Badge>
                                </div>
                                <div className="text-xs text-gray-500 mt-1">
                                    Code: {branch.code} • Org: {branch.organization}
                                </div>
                            </div>

                            <div className="flex gap-1">
                                <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                    <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-3 pt-3 border-t border-gray-50">
                            {branch.address && (
                                <div className="flex items-start gap-2 text-sm text-gray-600">
                                    <div className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400"><MapPin className="w-3.5 h-3.5" /></div>
                                    <span className="text-xs">{branch.address}</span>
                                </div>
                            )}
                            {branch.geofence && (
                                <div className="flex items-center gap-2 text-xs text-gray-500 pl-6">
                                    <span className="inline-flex items-center gap-1 bg-gray-100 px-1.5 py-0.5 rounded text-[10px] font-medium text-gray-600">
                                        Geofence: {branch.geofence}
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="mt-4 pt-3 border-t border-gray-50 space-y-2">
                            {branch.phone && (
                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                    <span className="text-gray-400">Phone:</span>
                                    <span>{branch.phone}</span>
                                </div>
                            )}
                            {branch.email && (
                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                    <span className="text-gray-400">Email:</span>
                                    <span className="truncate">{branch.email}</span>
                                </div>
                            )}
                        </div>

                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
