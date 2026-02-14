"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/primitives";
import { OrganizationList } from "@/features/organization/components/OrganizationList";
import { BranchList } from "@/features/organization/components/BranchList";
import { DepartmentList } from "@/features/organization/components/DepartmentList";
import { DesignationList } from "@/features/organization/components/DesignationList";
import { Button } from "@/components/ui/primitives";
import { Plus } from "lucide-react";

export default function OrganizationPage() {
    const [activeTab, setActiveTab] = useState("organization");

    return (
        <div className="space-y-6 max-w-[1400px] mx-auto">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold text-gray-900">Organization</h1>
                <p className="text-gray-500">Manage organization structure and settings</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <Tabs defaultValue="organization" onValueChange={setActiveTab}>
                    <div className="border-b border-gray-200 px-6 pt-2">
                        <TabsList className="w-full justify-start gap-6 h-12 bg-transparent p-0">
                            <TabsTrigger value="organization" className="pb-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600">
                                Organization Setup
                            </TabsTrigger>
                            <TabsTrigger value="branches" className="pb-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600">
                                Branches
                            </TabsTrigger>
                            <TabsTrigger value="departments" className="pb-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600">
                                Departments
                            </TabsTrigger>
                            <TabsTrigger value="designations" className="pb-3 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600">
                                Designations
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    <div className="p-6">
                        <TabsContent value="organization">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900">Organization Setup</h2>
                                    <p className="text-sm text-gray-500">Manage your organization details and settings</p>
                                </div>
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                                    <Plus className="w-4 h-4" />
                                    Add Organization
                                </Button>
                            </div>
                            <OrganizationList />
                        </TabsContent>

                        <TabsContent value="branches">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900">Branch Locations</h2>
                                    {/* <p className="text-sm text-gray-500">Manage your branch locations</p> */}
                                </div>
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                                    <Plus className="w-4 h-4" />
                                    Add Branch
                                </Button>
                            </div>
                            <BranchList />
                        </TabsContent>

                        <TabsContent value="departments">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900">Departments</h2>
                                    <p className="text-sm text-gray-500">Manage your organization departments</p>
                                </div>
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                                    <Plus className="w-4 h-4" />
                                    Add Department
                                </Button>
                            </div>
                            <DepartmentList />
                        </TabsContent>

                        <TabsContent value="designations">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900">Designations</h2>
                                    {/* <p className="text-sm text-gray-500">Manage designations</p> */}
                                </div>
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                                    <Plus className="w-4 h-4" />
                                    Add Designation
                                </Button>
                            </div>
                            <DesignationList />
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </div>
    );
}
