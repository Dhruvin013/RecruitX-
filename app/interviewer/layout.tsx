export default function InterviewerLayout({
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
                                <a href="/interviewer" className="text-secondary hover:text-foreground transition-colors font-medium">
                                    Dashboard
                                </a>
                                <a href="/interviewer/campaigns" className="text-secondary hover:text-foreground transition-colors">
                                    Campaigns
                                </a>
                                <a href="/interviewer/candidates" className="text-secondary hover:text-foreground transition-colors">
                                    Shortlist
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="btn-primary">
                                + New Campaign
                            </button>

                            <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
                                <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-semibold text-sm">HR</span>
                                </div>
                                <span className="hidden md:block text-sm font-medium">HR Manager</span>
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
