"use client";

interface User {
    id: string;
    name: string;
    email: string;
    role: "student" | "interviewer" | "admin";
    university?: string;
    status: "active" | "pending" | "inactive";
    joinedDate: string;
}

export default function UserManagement() {
    const users: User[] = [
        {
            id: "1",
            name: "Alice Johnson",
            email: "alice@university.edu",
            role: "student",
            university: "MIT",
            status: "active",
            joinedDate: "2026-01-15",
        },
        {
            id: "2",
            name: "Bob Smith",
            email: "bob@techcorp.com",
            role: "interviewer",
            status: "active",
            joinedDate: "2025-12-10",
        },
        {
            id: "3",
            name: "Carol Davis",
            email: "carol@university.edu",
            role: "student",
            university: "Stanford",
            status: "pending",
            joinedDate: "2026-01-28",
        },
    ];

    const getRoleBadge = (role: string) => {
        const colors = {
            student: "bg-blue-100 text-blue-700",
            interviewer: "bg-purple-100 text-purple-700",
            admin: "bg-red-100 text-red-700",
        };
        return colors[role as keyof typeof colors] || "bg-gray-100 text-gray-700";
    };

    const getStatusBadge = (status: string) => {
        const colors = {
            active: "bg-success/20 text-success",
            pending: "bg-yellow-100 text-yellow-700",
            inactive: "bg-gray-100 text-gray-600",
        };
        return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-700";
    };

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-semibold">User Management</h3>
                    <p className="text-sm text-secondary mt-1">Manage and verify platform users</p>
                </div>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Search users..."
                        className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                        <option>All Roles</option>
                        <option>Students</option>
                        <option>Interviewers</option>
                        <option>Admins</option>
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">User</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Role</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">University/Org</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Status</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Joined</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                <td className="py-4 px-4">
                                    <div>
                                        <div className="font-medium text-foreground">{user.name}</div>
                                        <div className="text-xs text-secondary">{user.email}</div>
                                    </div>
                                </td>
                                <td className="py-4 px-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRoleBadge(user.role)}`}>
                                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                                    </span>
                                </td>
                                <td className="py-4 px-4">
                                    <span className="text-sm">{user.university || "N/A"}</span>
                                </td>
                                <td className="py-4 px-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(user.status)}`}>
                                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                                    </span>
                                </td>
                                <td className="py-4 px-4">
                                    <span className="text-sm text-secondary">{user.joinedDate}</span>
                                </td>
                                <td className="py-4 px-4">
                                    <div className="flex gap-2">
                                        {user.status === "pending" && (
                                            <button className="px-3 py-1 bg-success text-white text-xs rounded hover:bg-success/90">
                                                Approve
                                            </button>
                                        )}
                                        <button className="px-3 py-1 bg-gray-100 text-secondary text-xs rounded hover:bg-gray-200">
                                            Edit
                                        </button>
                                        <button className="px-3 py-1 bg-red-50 text-red-600 text-xs rounded hover:bg-red-100">
                                            Remove
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
