import UserManagement from "@/components/admin/UserManagement";

export default function UsersPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">User Management</h1>
                <p className="text-gray-600">Manage students, interviewers, and administrators</p>
            </div>

            <UserManagement />
        </div>
    );
}
