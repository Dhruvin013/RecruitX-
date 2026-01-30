"use client";

export default function SystemAnalytics() {
    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid md:grid -cols-4 gap-4">
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                        <span className="text-xs text-success font-semibold">+12%</span>
                    </div>
                    <p className="text-sm text-secondary mb-1">Total Students</p>
                    <p className="text-3xl font-bold text-foreground">2,450</p>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                        </div>
                        <span className="text-xs text-success font-semibold">+8%</span>
                    </div>
                    <p className="text-sm text-secondary mb-1">Active Assessments</p>
                    <p className="text-3xl font-bold text-foreground">18</p>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <span className="text-xs text-success font-semibold">+25%</span>
                    </div>
                    <p className="text-sm text-secondary mb-1">Hiring Conversion</p>
                    <p className="text-3xl font-bold text-foreground">12.5%</p>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                        </div>
                        <span className="text-xs text-primary font-semibold">Live</span>
                    </div>
                    <p className="text-sm text-secondary mb-1">Platform Usage</p>
                    <p className="text-3xl font-bold text-foreground">94%</p>
                </div>
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
                <div className="card">
                    <h3 className="text-lg font-semibold mb-6">Student Growth Trend</h3>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {[42, 55, 48, 68, 72, 65, 88, 92, 85, 95, 98, 105].map((height, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                <div
                                    className="w-full bg-gradient-to-t from-primary to-blue-400 rounded-t-lg hover:opacity-80 transition-opacity cursor-pointer"
                                    style={{ height: `${height}%` }}
                                    title={`Month ${i + 1}: ${height}% capacity`}
                                ></div>
                                <span className="text-xs text-secondary">
                                    {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card">
                    <h3 className="text-lg font-semibold mb-6">Conversion Funnel</h3>
                    <div className="space-y-4">
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-secondary">Registered Students</span>
                                <span className="text-sm font-semibold">2,450</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-8">
                                <div className="bg-primary h-8 rounded-full flex items-center justify-center" style={{ width: '100%' }}>
                                    <span className="text-white text-xs font-medium">100%</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-secondary">Completed Assessments</span>
                                <span className="text-sm font-semibold">1,840</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-8">
                                <div className="bg-blue-500 h-8 rounded-full flex items-center justify-center" style={{ width: '75%' }}>
                                    <span className="text-white text-xs font-medium">75%</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-secondary">Shortlisted (Top 10%)</span>
                                <span className="text-sm font-semibold">245</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-8">
                                <div className="bg-success h-8 rounded-full flex items-center justify-center" style={{ width: '10%' }}>
                                    <span className="text-white text-xs font-medium">10%</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-secondary">Hired</span>
                                <span className="text-sm font-semibold">306</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-8">
                                <div className="bg-yellow-500 h-8 rounded-full flex items-center justify-center" style={{ width: '12.5%' }}>
                                    <span className="text-white text-xs font-medium">12.5%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
