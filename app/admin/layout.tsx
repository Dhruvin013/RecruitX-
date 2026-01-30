export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background">
            {/* Navigation */}
            <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-8">
                            <h2 className="text-2xl font-bold text-primary">RecruitX Admin</h2>
                            <div className="hidden md:flex gap-6">
                                <a href="/admin" className="text-secondary hover:text-foreground transition-colors font-medium">
                                    Dashboard
                                </a>
                                <a href="/admin/users" className="text-secondary hover:text-foreground transition-colors">
                                    User Management
                                </a>
                                <a href="/admin/analytics" className="text-secondary hover:text-foreground transition-colors">
                                    Analytics
                                </a>
                                <a href="/admin/audit-log" className="text-secondary hover:text-foreground transition-colors">
                                    Audit Log
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-sm">
                                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                                <span className="text-secondary">System Health: Good</span>
                            </div>

                            <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
                                <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-semibold text-sm">AD</span>
                                </div>
                                <span className="hidden md:block text-sm font-medium">Admin</span>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {children}
            </div>
        </div>
    );
}
