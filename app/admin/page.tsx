import SystemAnalytics from "@/components/admin/SystemAnalytics";
import UserManagement from "@/components/admin/UserManagement";

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
                <p className="text-secondary">System overview and management console</p>
            </div>

            {/* System Analytics */}
            <SystemAnalytics />

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-6">
                <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
                            <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0">
                                <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium">New assessment created</p>
                                <p className="text-xs text-secondary mt-1">TechCorp - "Full-Stack Developer Challenge"</p>
                                <p className="text-xs text-secondary mt-1">2 hours ago</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium">12 new students registered</p>
                                <p className="text-xs text-secondary mt-1">From Stanford University cohort</p>
                                <p className="text-xs text-secondary mt-1">5 hours ago</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
                            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <svg className="w-4 h-4 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium">Interviewer credentials pending</p>
                                <p className="text-xs text-secondary mt-1">3 new interviewer accounts awaiting verification</p>
                                <p className="text-xs text-secondary mt-1">1 day ago</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3 className="text-lg font-semibold mb-4">System Insights</h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                            <div className="flex items-center gap-2 mb-2">
                                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                                <h4 className="font-semibold text-sm">Peak Usage Time</h4>
                            </div>
                            <p className="text-xs text-secondary">Most assessments completed between 2-5 PM EST</p>
                        </div>

                        <div className="p-4 bg-success/5 rounded-lg border border-success/20">
                            <div className="flex items-center gap-2 mb-2">
                                <svg className="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <h4 className="font-semibold text-sm">Top Performing University</h4>
                            </div>
                            <p className="text-xs text-secondary">MIT students have 15% higher average scores</p>
                        </div>

                        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                            <div className="flex items-center gap-2 mb-2">
                                <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <h4 className="font-semibold text-sm">Action Required</h4>
                            </div>
                            <p className="text-xs text-secondary">3 pending interviewer verifications</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* User Management */}
            <UserManagement />
        </div>
    );
}
