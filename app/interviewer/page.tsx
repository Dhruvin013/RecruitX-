import ShortlistView from "@/components/interviewer/ShortlistView";

export default function InterviewerDashboard() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold mb-2">Interviewer Dashboard</h1>
                <p className="text-secondary">Manage campaigns and review top candidates</p>
            </div>

            {/* Stats Overview */}
            <div className="grid md:grid-cols-4 gap-4">
                <div className="card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-secondary mb-1">Active Campaigns</p>
                            <p className="text-2xl font-bold text-foreground">3</p>
                        </div>
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-secondary mb-1">Total Submissions</p>
                            <p className="text-2xl font-bold text-foreground">120</p>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-secondary mb-1">Auto-Shortlisted</p>
                            <p className="text-2xl font-bold text-foreground">12</p>
                            <p className="text-xs text-success mt-1">Top 10%</p>
                        </div>
                        <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-secondary mb-1">Interviews Scheduled</p>
                            <p className="text-2xl font-bold text-foreground">8</p>
                        </div>
                        <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Active Campaigns */}
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="card card-hover">
                    <div className="flex items-center justify-between mb-3">
                        <span className="px-2 py-1 bg-success/20 text-success text-xs font-semibold rounded">Active</span>
                        <span className="text-xs text-secondary">5 days left</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Full-Stack Developer Challenge</h3>
                    <p className="text-sm text-secondary mb-4">TechCorp • 120 participants</p>
                    <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                            <span className="text-secondary">Completion Rate</span>
                            <span className="font-medium">85%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                    </div>
                    <button className="btn-secondary w-full text-sm">
                        View Details
                    </button>
                </div>

                <div className="card card-hover">
                    <div className="flex items-center justify-between mb-3">
                        <span className="px-2 py-1 bg-success/20 text-success text-xs font-semibold rounded">Active</span>
                        <span className="text-xs text-secondary">10 days left</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Top 3 Java Developers</h3>
                    <p className="text-sm text-secondary mb-4">InnovateSoft • 85 participants</p>
                    <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                            <span className="text-secondary">Completion Rate</span>
                            <span className="font-medium">72%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: '72%' }}></div>
                        </div>
                    </div>
                    <button className="btn-secondary w-full text-sm">
                        View Details
                    </button>
                </div>

                <div className="card card-hover bg-gradient-to-br from-primary/5 to-blue-50 border-primary/20">
                    <div className="flex items-center justify-center h-full min-h-[200px]">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <h3 className="font-semibold mb-2">Create New Campaign</h3>
                            <p className="text-sm text-secondary mb-4">Start a new challenge</p>
                            <button className="btn-primary">
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Shortlist Table */}
            <ShortlistView />
        </div>
    );
}
