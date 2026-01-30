"use client";

interface AuditLogEntry {
    id: string;
    timestamp: string;
    user: string;
    action: string;
    details: string;
    status: "success" | "warning" | "error";
}

export default function AuditLogPage() {
    const logs: AuditLogEntry[] = [
        {
            id: "1",
            timestamp: "2026-01-30 01:00:15",
            user: "Alice Johnson",
            action: "Assessment Submitted",
            details: "Full-Stack Developer Challenge - Score: 94%",
            status: "success",
        },
        {
            id: "2",
            timestamp: "2026-01-30 00:45:22",
            user: "HR Manager",
            action: "Campaign Created",
            details: "Top 3 Java Developers - TechCorp",
            status: "success",
        },
        {
            id: "3",
            timestamp: "2026-01-30 00:30:10",
            user: "Bob Smith",
            action: "Assessment Submitted",
            details: "Python Data Engineer - Score: 90%",
            status: "success",
        },
        {
            id: "4",
            timestamp: "2026-01-29 23:55:44",
            user: "Admin",
            action: "User Approved",
            details: "Carol Davis - Student verification completed",
            status: "success",
        },
        {
            id: "5",
            timestamp: "2026-01-29 23:30:12",
            user: "System",
            action: "Auto-Shortlist",
            details: "12 candidates qualified for Top 10%",
            status: "success",
        },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case "success":
                return "bg-green-100 text-green-700";
            case "warning":
                return "bg-yellow-100 text-yellow-700";
            case "error":
                return "bg-red-100 text-red-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">Audit Log</h1>
                <p className="text-gray-600">Complete trail of system activities and user actions</p>
            </div>

            <div className="card">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Search logs..."
                            className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                        <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                            <option>All Actions</option>
                            <option>Assessment Submitted</option>
                            <option>Campaign Created</option>
                            <option>User Approved</option>
                        </select>
                        <input
                            type="date"
                            className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600">
                        Export CSV
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Timestamp</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">User</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Action</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Details</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map((log) => (
                                <tr key={log.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="py-4 px-4">
                                        <span className="text-sm font-mono">{log.timestamp}</span>
                                    </td>
                                    <td className="py-4 px-4">
                                        <span className="text-sm font-medium">{log.user}</span>
                                    </td>
                                    <td className="py-4 px-4">
                                        <span className="text-sm">{log.action}</span>
                                    </td>
                                    <td className="py-4 px-4">
                                        <span className="text-sm text-gray-600">{log.details}</span>
                                    </td>
                                    <td className="py-4 px-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(log.status)}`}>
                                            {log.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
                    <div>Showing 5 of 1,247 log entries</div>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">Previous</button>
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
