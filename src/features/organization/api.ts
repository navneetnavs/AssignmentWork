import { useQuery } from "@tanstack/react-query";
import { Organization, Branch, Department, Designation } from "./schemas";
import { MOCK_ORGANIZATIONS, MOCK_BRANCHES, MOCK_DEPARTMENTS, MOCK_DESIGNATIONS } from "./data";

export function useOrganizations() {
    return useQuery({
        queryKey: ["organizations"],
        queryFn: async (): Promise<Organization[]> => {
            await new Promise((resolve) => setTimeout(resolve, 500));
            return MOCK_ORGANIZATIONS;
        },
    });
}

export function useBranches() {
    return useQuery({
        queryKey: ["branches"],
        queryFn: async (): Promise<Branch[]> => {
            await new Promise((resolve) => setTimeout(resolve, 500));
            return MOCK_BRANCHES;
        },
    });
}

export function useDepartments() {
    return useQuery({
        queryKey: ["departments"],
        queryFn: async (): Promise<Department[]> => {
            await new Promise((resolve) => setTimeout(resolve, 500));
            return MOCK_DEPARTMENTS;
        },
    });
}

export function useDesignations() {
    return useQuery({
        queryKey: ["designations"],
        queryFn: async (): Promise<Designation[]> => {
            await new Promise((resolve) => setTimeout(resolve, 500));
            return MOCK_DESIGNATIONS;
        },
    });
}
