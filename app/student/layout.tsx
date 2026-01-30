export default function StudentLayout({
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
                            <h2 className="text-2xl font-bold text-primary">RecruitX</h2>
                            <div className="hidden md:flex gap-6">
                                <a href="/student" className="text-secondary hover:text-foreground transition-colors">
                                    Dashboard
                                </a>
                                <a href="/student/assessments" className="text-secondary hover:text-foreground transition-colors">
                                    Assessments
                                </a>
                                <a href="/student/progress" className="text-secondary hover:text-foreground transition-colors">
                                    Progress
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            {/* Notification Bell */}
                            <button className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors">
                                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>
                                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
                            </button>

                            {/* Profile */}
                            <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
                                <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-semibold text-sm">JD</span>
                                </div>
                                <span className="hidden md:block text-sm font-medium">John Doe</span>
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
