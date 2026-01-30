"use client";

import Link from "next/link";

export default function CareerCenterPage() {
    const resources = [
        {
            title: "Salary Insights",
            icon: "chart",
            description: "Compare salaries across roles, locations, and experience levels",
            link: "/resources/career-center/salary-insights",
            color: "primary",
            stats: "10k+ data points",
        },
        {
            title: "Career Paths",
            icon: "path",
            description: "Explore career progression roadmaps for various tech roles",
            link: "/resources/career-center/career-paths",
            color: "secondary",
            stats: "50+ pathways",
        },
        {
            title: "Industry Insights",
            icon: "trending",
            description: "Latest tech trends, emerging technologies, and market demand",
            link: "/resources/career-center/industry-insights",
            color: "accent",
            stats: "Updated weekly",
        },
    ];

    const trendingTopics = [
        { title: "AI/ML Engineer Salaries in 2026", views: "12.5k" },
        { title: "Cloud Computing Career Path", views: "9.8k" },
        { title: "Remote Work Compensation Trends", views: "8.2k" },
        { title: "Product Manager vs Engineering Manager", views: "7.1k" },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="gradient-bg text-white py-16">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl font-bold mb-4">Career Center</h1>
                        <p className="text-xl text-blue-100">
                            Insights, guidance, and resources for your career journey
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Resources */}
            <div className="container mx-auto px-6 py-12">
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {resources.map((resource) => (
                        <Link
                            key={resource.title}
                            href={resource.link}
                            className="card card-hover group"
                        >
                            <div className={`w-16 h-16 bg-${resource.color}/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                {resource.icon === "chart" && (
                                    <svg className={`w-8 h-8 text-${resource.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                )}
                                {resource.icon === "path" && (
                                    <svg className={`w-8 h-8 text-${resource.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                    </svg>
                                )}
                                {resource.icon === "trending" && (
                                    <svg className={`w-8 h-8 text-${resource.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                    </svg>
                                )}
                            </div>
                            <h3 className={`text-2xl font-bold mb-2 group-hover:text-${resource.color} transition-colors`}>
                                {resource.title}
                            </h3>
                            <p className="text-gray-600 mb-4">{resource.description}</p>
                            <div className="text-sm text-primary font-semibold">{resource.stats}</div>
                        </Link>
                    ))}
                </div>

                {/* Quick Salary Insights */}
                <div className="card mb-12">
                    <h2 className="text-2xl font-bold mb-6">Average Tech Salaries (2026)</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="border-l-4 border-primary pl-4">
                            <h3 className="font-bold text-lg mb-2">Software Engineer</h3>
                            <div className="text-3xl font-bold gradient-text mb-2">$120k - $180k</div>
                            <p className="text-sm text-gray-600">Based on 2-5 years experience, US market</p>
                        </div>
                        <div className="border-l-4 border-secondary pl-4">
                            <h3 className="font-bold text-lg mb-2">Senior Engineer</h3>
                            <div className="text-3xl font-bold gradient-text mb-2">$150k - $220k</div>
                            <p className="text-sm text-gray-600">Based on 5-8 years experience, US market</p>
                        </div>
                        <div className="border-l-4 border-accent pl-4">
                            <h3 className="font-bold text-lg mb-2">Product Manager</h3>
                            <div className="text-3xl font-bold gradient-text mb-2">$130k - $190k</div>
                            <p className="text-sm text-gray-600">Based on 3-6 years experience, US market</p>
                        </div>
                        <div className="border-l-4 border-warning pl-4">
                            <h3 className="font-bold text-lg mb-2">Engineering Manager</h3>
                            <div className="text-3xl font-bold gradient-text mb-2">$160k - $240k</div>
                            <p className="text-sm text-gray-600">Based on 6+ years experience, US market</p>
                        </div>
                    </div>
                    <div className="mt-6 text-center">
                        <Link href="/resources/career-center/salary-insights" className="btn-primary">
                            Explore Detailed Salary Data
                        </Link>
                    </div>
                </div>

                {/* Trending Topics */}
                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                    <div className="card">
                        <h2 className="text-xl font-bold mb-4">Trending Career Topics</h2>
                        <div className="space-y-3">
                            {trendingTopics.map((topic) => (
                                <div
                                    key={topic.title}
                                    className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-primary/5 transition-colors cursor-pointer"
                                >
                                    <span className="font-medium">{topic.title}</span>
                                    <span className="text-sm text-gray-500">{topic.views} views</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <h2 className="text-xl font-bold mb-4">Top Skills in Demand 2026</h2>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="font-medium">AI/Machine Learning</span>
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                                        <div className="h-full bg-primary" style={{ width: "95%" }}></div>
                                    </div>
                                    <span className="text-sm text-gray-600">95%</span>
                                </div>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-medium">Cloud Architecture</span>
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                                        <div className="h-full bg-secondary" style={{ width: "88%" }}></div>
                                    </div>
                                    <span className="text-sm text-gray-600">88%</span>
                                </div>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-medium">System Design</span>
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                                        <div className="h-full bg-accent" style={{ width: "82%" }}></div>
                                    </div>
                                    <span className="text-sm text-gray-600">82%</span>
                                </div>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-medium">DevOps/CI-CD</span>
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                                        <div className="h-full bg-warning" style={{ width: "75%" }}></div>
                                    </div>
                                    <span className="text-sm text-gray-600">75%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-12">
                    <h2 className="text-3xl font-bold mb-4">Plan Your Career Journey</h2>
                    <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                        Get personalized career insights and roadmap recommendations
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Link href="/resources/career-center/career-paths" className="btn-primary">
                            Explore Career Paths
                        </Link>
                        <Link href="/resources/career-center/salary-insights" className="btn-secondary">
                            Calculate Your Worth
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
