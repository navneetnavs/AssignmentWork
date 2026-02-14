"use client";

import { useOrganizations } from "../api";
import { Card, CardContent } from "@/components/ui/primitives";
import { Badge } from "@/components/ui/primitives";
import { Copy, Edit2, Trash2, Building2, Globe, Phone, Mail } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton"; // Need to create a skeleton or just inline loading

export function OrganizationList() {
    const { data: organizations, isLoading } = useOrganizations();

    if (isLoading) {
        return <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map(i => <div key={i} className="h-64 bg-gray-100 rounded-xl animate-pulse"></div>)}
        </div>;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {organizations?.map((org) => (
                <Card key={org.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                                    <Building2 className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-semibold text-gray-900">{org.name}</h3>
                                        <Badge variant={org.status === "Active" ? "success" : "default"}>{org.status}</Badge>
                                    </div>
                                    <div className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                                        <span>Code: {org.code}</span>
                                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                        <span>{org.type}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                    <Edit2 className="w-4 h-4" />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-6 py-4 border-y border-gray-50">
                            <div>
                                < p className="text-xs text-gray-500 mb-1">Timezone</p>
                                <p className="text-sm font-medium text-gray-900">{org.timezone.replace('_', ' ')}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Currency</p>
                                <p className="text-sm font-medium text-gray-900">{org.currency}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Work Week</p>
                                <p className="text-sm font-medium text-gray-900">{org.workWeek}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Standard Hours</p>
                                <p className="text-sm font-medium text-gray-900">{org.standardHours}</p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            {org.address && (
                                <div className="flex items-start gap-2 text-sm text-gray-600">
                                    <div className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-500">📍</div>
                                    <span>{org.address}</span>
                                </div>
                            )}
                            {org.email && (
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Mail className="w-4 h-4 text-gray-400" />
                                    <span className="truncate">{org.email}</span>
                                </div>
                            )}
                            {org.phone && (
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Phone className="w-4 h-4 text-gray-400" />
                                    <span>{org.phone}</span>
                                </div>
                            )}
                            {org.website && (
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Globe className="w-4 h-4 text-gray-400" />
                                    <a href={`https://${org.website}`} target="_blank" rel="noreferrer" className="hover:text-blue-600 hover:underline">{org.website}</a>
                                </div>
                            )}
                        </div>

                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
