import { Organization, Branch, Department, Designation } from "./schemas";

export const MOCK_ORGANIZATIONS: Organization[] = [
    {
        id: "1",
        name: "Tech Solutions Inc.",
        code: "TECH-001",
        type: "Technology",
        timezone: "New_York",
        currency: "USD",
        workWeek: "Monday",
        standardHours: "8 hrs/day",
        address: "San Francisco, California, United States",
        email: "info@techsolutions.com",
        phone: "+1 (555) 123-4567",
        website: "www.techsolutions.com",
        status: "Active",
    },
    {
        id: "2",
        name: "Innovation Labs",
        code: "INNO-001",
        type: "Technology",
        timezone: "London",
        currency: "GBP",
        workWeek: "Monday",
        standardHours: "8 hrs/day",
        address: "London, England, United Kingdom",
        email: "info@innovationlabs.com",
        phone: "+44 20 7123 4567",
        website: "www.innovationlabs.com",
        status: "Active",
    },
];

export const MOCK_BRANCHES: Branch[] = [
    {
        id: "1",
        name: "Headquarters",
        code: "HQ-001",
        organization: "TechCorp",
        address: "123 Business Park, Suite 500 San Francisco, California 94102",
        geofence: "100m",
        phone: "+1 (555) 123-4567",
        email: "hq@techcorp.com",
        status: "Active",
    },
    {
        id: "2",
        name: "New York Office",
        code: "NY-001",
        organization: "TechCorp",
        address: "456 Madison Avenue New York, New York 10022",
        geofence: "150m",
        phone: "+1 (555) 234-5678",
        email: "ny@techcorp.com",
        status: "Active",
    },
    {
        id: "3",
        name: "Austin Office",
        code: "AUS-001",
        organization: "TechCorp",
        address: "789 Congress Avenue Austin, Texas 78701",
        geofence: "120m",
        phone: "+1 (555) 345-6789",
        email: "austin@techcorp.com",
        status: "Inactive",
    },
];

export const MOCK_DEPARTMENTS: Department[] = [
    { id: "1", name: "Engineering", code: "ENG", head: "Sarah Connor", status: "Active" },
    { id: "2", name: "Product", code: "PROD", head: "Kyle Reese", status: "Active" },
    { id: "3", name: "Design", code: "DSGN", head: "T-800", status: "Active" },
    { id: "4", name: "Marketing", code: "MKT", head: "John Connor", status: "Active" },
    { id: "5", name: "Sales", code: "SLS", head: "Marcus Wright", status: "Active" },
];

export const MOCK_DESIGNATIONS: Designation[] = [
    { id: "1", name: "Software Engineer", code: "SE", level: "L3", department: "Engineering", salaryRange: "$80,000 - $120,000", approvalAuthority: "No Authority" },
    { id: "2", name: "Senior Software Engineer", code: "SSE", level: "L4", department: "Engineering", salaryRange: "$120,000 - $160,000", approvalAuthority: "No Authority" },
    { id: "3", name: "Engineering Manager", code: "EM", level: "M1", department: "Engineering", salaryRange: "$150,000 - $200,000", approvalAuthority: "Can Approve" },
    { id: "4", name: "Product Manager", code: "PM", level: "L4", department: "Product", salaryRange: "$130,000 - $170,000", approvalAuthority: "Can Approve" },
    { id: "5", name: "UI/UX Designer", code: "UXD", level: "L3", department: "Design", salaryRange: "$75,000 - $110,000", approvalAuthority: "No Authority" },
];
