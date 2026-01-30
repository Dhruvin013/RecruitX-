"use client";

import Link from "next/link";

export default function InterviewPrepPage() {
    const prepModules = [
        {
            title: "Technical Interviews",
            icon: "code",
            description: "Data structures, algorithms, and system design questions",
            link: "/resources/interview-prep/technical",
            color: "primary",
            topics: ["Arrays & Strings", "Trees & Graphs", "System Design", "SQL"],
        },
        {
            title: "Behavioral Interviews",
            icon: "chat",
            description: "STAR method framework and common behavioral questions",
            link: "/resources/interview-prep/behavioral",
            color: "secondary",
            topics: ["Leadership", "Teamwork", "Conflict Resolution", "Achievements"],
        },
        {
            title: "Mock Interviews",
            icon: "video",
            description: "Practice with simulated interview environments",
            link: "/resources/interview-prep/mock-interview",
            color: "accent",
            topics: ["Timed Sessions", "Real Questions", "Performance Tracking", "Feedback"],
        },
    ];

    const quickTips = [
        {
            title: "Research the Company",
            description: "Understand their products, culture, and recent news",
        },
        {
            title: "Practice Common Questions",
            description: "Prepare answers for frequently asked questions",
        },
        {
            title: "Prepare Questions",
            description: "Have thoughtful questions ready for the interviewer",
        },
        {
            title: "Test Your Setup",
            description: "For virtual interviews, check your tech beforehand",
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="gradient-bg text-white py-16">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl font-bold mb-4">Interview Preparation Center</h1>
                        <p className="text-xl text-blue-100">
                            Master every type of interview with expert guidance and practice
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-12">
                {/* Prep Modules */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {prepModules.map((module) => (
                        <Link
                            key={module.title}
                            href={module.link}
                            className="card card-hover group"
                        >
                            <div className={`w-16 h-16 bg-${module.color}/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                {module.icon === "code" && (
                                    <svg className={`w-8 h-8 text-${module.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                    </svg>
                                )}
                                {module.icon === "chat" && (
                                    <svg className={`w-8 h-8 text-${module.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                    </svg>
                                )}
                                {module.icon === "video" && (
                                    <svg className={`w-8 h-8 text-${module.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                    </svg>
                                )}
                            </div>
                            <h3 className={`text-2xl font-bold mb-2 group-hover:text-${module.color} transition-colors`}>
                                {module.title}
                            </h3>
                            <p className="text-gray-600 mb-4">{module.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {module.topics.map((topic) => (
                                    <span key={topic} className="text-xs px-3 py-1 bg-muted rounded-full text-gray-600">
                                        {topic}
                                    </span>
                                ))}
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Quick Tips */}
                <div className="section-divider"></div>
                <h2 className="text-3xl font-bold mb-8 text-center">Quick Interview Tips</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {quickTips.map((tip, index) => (
                        <div key={tip.title} className="card">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                                <span className="text-primary font-bold">{index + 1}</span>
                            </div>
                            <h3 className="font-bold mb-2">{tip.title}</h3>
                            <p className="text-sm text-gray-600">{tip.description}</p>
                        </div>
                    ))}
                </div>

                {/* Question Bank Preview */}
                <div className="card mb-12">
                    <h2 className="text-2xl font-bold mb-6">Sample Interview Questions</h2>
                    <div className="space-y-4">
                        <div className="border border-border rounded-lg p-4 hover:border-primary transition-colors">
                            <div className="flex items-start justify-between mb-2">
                                <h4 className="font-semibold text-lg">Tell me about yourself</h4>
                                <span className="text-xs px-3 py-1 bg-secondary/10 text-secondary rounded-full">Behavioral</span>
                            </div>
                            <p className="text-gray-600 text-sm">
                                Common opening question - prepare a concise 2-minute professional summary highlighting your background, key achievements, and career goals.
                            </p>
                        </div>

                        <div className="border border-border rounded-lg p-4 hover:border-primary transition-colors">
                            <div className="flex items-start justify-between mb-2">
                                <h4 className="font-semibold text-lg">Reverse a linked list</h4>
                                <span className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">Technical</span>
                            </div>
                            <p className="text-gray-600 text-sm">
                                Classic data structure problem - can be solved iteratively or recursively. Focus on explaining your approach clearly.
                            </p>
                        </div>

                        <div className="border border-border rounded-lg p-4 hover:border-primary transition-colors">
                            <div className="flex items-start justify-between mb-2">
                                <h4 className="font-semibold text-lg">Describe a time you faced a challenge</h4>
                                <span className="text-xs px-3 py-1 bg-secondary/10 text-secondary rounded-full">Behavioral</span>
                            </div>
                            <p className="text-gray-600 text-sm">
                                Use the STAR method: Situation, Task, Action, Result. Focus on what you learned and how you grew.
                            </p>
                        </div>

                        <div className="border border-border rounded-lg p-4 hover:border-primary transition-colors">
                            <div className="flex items-start justify-between mb-2">
                                <h4 className="font-semibold text-lg">Design a URL shortener</h4>
                                <span className="text-xs px-3 py-1 bg-accent/10 text-accent rounded-full">System Design</span>
                            </div>
                            <p className="text-gray-600 text-sm">
                                Discuss database design, hashing algorithms, scalability, and potential bottlenecks. Start with requirements gathering.
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 text-center">
                        <Link href="/resources/interview-prep/technical" className="btn-primary">
                            View Full Question Bank
                        </Link>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-12">
                    <h2 className="text-3xl font-bold mb-4">Ready to Ace Your Interviews?</h2>
                    <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                        Start practicing with our comprehensive interview preparation resources
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Link href="/resources/interview-prep/mock-interview" className="btn-primary">
                            Take Mock Interview
                        </Link>
                        <Link href="/resources/interview-prep/technical" className="btn-secondary">
                            Browse Questions
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
