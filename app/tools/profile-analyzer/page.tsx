"use client";

import { useState } from "react";

export default function ProfileAnalyzerPage() {
    const [analyzing, setAnalyzing] = useState(false);

    const handleAnalyze = () => {
        setAnalyzing(true);
        setTimeout(() => setAnalyzing(false), 2000);
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-secondary to-secondary-hover text-white py-16">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl font-bold mb-4">AI Profile Analyzer</h1>
                        <p className="text-xl text-purple-100">
                            Get AI-powered insights to optimize your professional profile
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-12">
                <div className="max-w-5xl mx-auto">
                    {/* Analysis Card */}
                    <div className="card mb-12">
                        <h2 className="text-2xl font-bold mb-6">Profile Completeness</h2>
                        <div className="mb-8">
                            <div className="flex justify-between mb-2">
                                <span className="font-semibold">Overall Score</span>
                                <span className="text-2xl font-bold gradient-text">72%</span>
                            </div>
                            <div className="h-4 bg-muted rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-secondary to-secondary-hover"
                                    style={{ width: "72%" }}
                                ></div>
                            </div>
                            <p className="text-sm text-gray-600 mt-2">
                                Good progress! Complete the remaining sections to reach 100%
                            </p>
                        </div>

                        {/* Section Breakdown */}
                        <div className="grid md:grid-cols-2 gap-4 mb-8">
                            <div className="p-4 bg-muted rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">Basic Information</span>
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 w-24 bg-white rounded-full overflow-hidden">
                                            <div className="h-full bg-accent" style={{ width: "100%" }}></div>
                                        </div>
                                        <span className="text-sm text-accent font-semibold">100%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 bg-muted rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">Work Experience</span>
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 w-24 bg-white rounded-full overflow-hidden">
                                            <div className="h-full bg-accent" style={{ width: "80%" }}></div>
                                        </div>
                                        <span className="text-sm text-warning font-semibold">80%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 bg-muted rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">Skills & Expertise</span>
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 w-24 bg-white rounded-full overflow-hidden">
                                            <div className="h-full bg-warning" style={{ width: "65%" }}></div>
                                        </div>
                                        <span className="text-sm text-warning font-semibold">65%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 bg-muted rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">Projects & Portfolio</span>
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 w-24 bg-white rounded-full overflow-hidden">
                                            <div className="h-full bg-error" style={{ width: "40%" }}></div>
                                        </div>
                                        <span className="text-sm text-error font-semibold">40%</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button onClick={handleAnalyze} className="btn-secondary w-full">
                            {analyzing ? "Analyzing..." : "Run Full Analysis"}
                        </button>
                    </div>

                    {/* Recommendations */}
                    <div className="card mb-12">
                        <h2 className="text-2xl font-bold mb-6">AI Recommendations</h2>
                        <div className="space-y-4">
                            <div className="flex items-start gap-4 p-4 bg-accent/5 border-l-4 border-accent rounded-lg">
                                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold mb-1">Add More Projects</h3>
                                    <p className="text-gray-600 text-sm">
                                        Showcase 2-3 more projects highlighting your technical skills. Include GitHub links and live demos.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-primary/5 border-l-4 border-primary rounded-lg">
                                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold mb-1">Expand Skills Section</h3>
                                    <p className="text-gray-600 text-sm">
                                        Add 5-7 more technical skills relevant to your target role. Include proficiency levels for each skill.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-secondary/5 border-l-4 border-secondary rounded-lg">
                                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold mb-1">Improve Summary Statement</h3>
                                    <p className="text-gray-600 text-sm">
                                        Your summary should be 2-3 sentences highlighting your unique value proposition and career goals.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-warning/5 border-l-4 border-warning rounded-lg">
                                <div className="w-8 h-8 bg-warning rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold mb-1">Quantify Achievements</h3>
                                    <p className="text-gray-600 text-sm">
                                        Add metrics and numbers to your work experience (e.g., "Improved performance by 40%", "Led team of 5 developers").
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Competitive Analysis */}
                    <div className="card">
                        <h2 className="text-2xl font-bold mb-6">Competitive Analysis</h2>
                        <div className="mb-6 p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl">
                            <div className="text-center mb-4">
                                <div className="text-4xl font-bold gradient-text mb-2">Top 25%</div>
                                <p className="text-gray-600">Among similar profiles in your category</p>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-primary mb-1">8.5/10</div>
                                <p className="text-sm text-gray-600">Profile Strength</p>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-secondary mb-1">92%</div>
                                <p className="text-sm text-gray-600">Keyword Match</p>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-accent mb-1">High</div>
                                <p className="text-sm text-gray-600">Visibility Score</p>
                            </div>
                        </div>

                        <div className="mt-8 p-4 bg-muted rounded-lg">
                            <h3 className="font-semibold mb-2">🎯 Suggested Focus Areas</h3>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="flex items-start gap-2">
                                    <span className="text-primary">•</span>
                                    <span>Add certifications to stand out from competitors</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary">•</span>
                                    <span>Include open-source contributions to demonstrate community engagement</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary">•</span>
                                    <span>Update your skills to match trending job requirements</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-12 text-center bg-gradient-to-r from-secondary/10 via-primary/10 to-secondary/10 rounded-2xl p-12">
                        <h2 className="text-3xl font-bold mb-4">Ready to Optimize Your Profile?</h2>
                        <p className="text-lg text-gray-600 mb-6">
                            Implement these recommendations to increase your visibility to recruiters
                        </p>
                        <button className="btn-secondary">Update My Profile</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
