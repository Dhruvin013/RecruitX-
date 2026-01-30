"use client";

import Link from "next/link";
import { useState } from "react";

export default function SkillsAssessmentPage() {
    const [selectedDomain, setSelectedDomain] = useState<string | null>(null);

    const assessments = [
        {
            id: "frontend",
            title: "Frontend Development",
            icon: "code",
            duration: "45 min",
            questions: 25,
            topics: ["React", "JavaScript", "CSS", "HTML"],
            difficulty: "Intermediate",
            color: "primary",
        },
        {
            id: "backend",
            title: "Backend Development",
            icon: "server",
            duration: "50 min",
            questions: 30,
            topics: ["Node.js", "Databases", "APIs", "Security"],
            difficulty: "Intermediate",
            color: "secondary",
        },
        {
            id: "fullstack",
            title: "Full Stack Development",
            icon: "layers",
            duration: "60 min",
            questions: 35,
            topics: ["Frontend", "Backend", "DevOps", "Architecture"],
            difficulty: "Advanced",
            color: "accent",
        },
        {
            id: "datastructures",
            title: "Data Structures & Algorithms",
            icon: "tree",
            duration: "90 min",
            questions: 20,
            topics: ["Arrays", "Trees", "Graphs", "DP"],
            difficulty: "Advanced",
            color: "warning",
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="gradient-bg text-white py-16">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl font-bold mb-4">Skills Assessment</h1>
                        <p className="text-xl text-blue-100">
                            Test and validate your technical skills with comprehensive assessments
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-12">
                {/* Assessment Cards */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {assessments.map((assessment) => (
                        <div
                            key={assessment.id}
                            className="card card-hover cursor-pointer"
                            onClick={() => setSelectedDomain(assessment.id)}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`w-14 h-14 bg-${assessment.color}/10 rounded-xl flex items-center justify-center`}>
                                    <svg className={`w-7 h-7 text-${assessment.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                    </svg>
                                </div>
                                <span
                                    className={`text-xs px-3 py-1 rounded-full ${assessment.difficulty === "Advanced"
                                            ? "bg-error/10 text-error"
                                            : "bg-warning/10 text-warning"
                                        }`}
                                >
                                    {assessment.difficulty}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold mb-2">{assessment.title}</h3>

                            <div className="flex gap-4 text-sm text-gray-600 mb-4">
                                <div className="flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {assessment.duration}
                                </div>
                                <div className="flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    {assessment.questions} questions
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {assessment.topics.map((topic) => (
                                    <span key={topic} className="text-xs px-3 py-1 bg-muted rounded-full">
                                        {topic}
                                    </span>
                                ))}
                            </div>

                            <button className="btn-primary w-full">Start Assessment</button>
                        </div>
                    ))}
                </div>

                {/* Features */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <div className="card text-center">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="font-bold mb-2">Instant Scoring</h3>
                        <p className="text-gray-600 text-sm">
                            Get immediate feedback with detailed score breakdown
                        </p>
                    </div>

                    <div className="card text-center">
                        <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <h3 className="font-bold mb-2">Skill Radar Chart</h3>
                        <p className="text-gray-600 text-sm">
                            Visualize your strengths across different domains
                        </p>
                    </div>

                    <div className="card text-center">
                        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h3 className="font-bold mb-2">Certificate</h3>
                        <p className="text-gray-600 text-sm">
                            Earn certificates to showcase on your profile
                        </p>
                    </div>
                </div>

                {/* Sample Results */}
                <div className="card">
                    <h2 className="text-2xl font-bold mb-6">Sample Assessment Results</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-bold mb-4">Overall Score</h3>
                            <div className="flex items-center justify-center mb-6">
                                <div className="relative w-48 h-48">
                                    <svg className="w-full h-full" viewBox="0 0 100 100">
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="40"
                                            fill="none"
                                            stroke="#E2E8F0"
                                            strokeWidth="8"
                                        />
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="40"
                                            fill="none"
                                            stroke="#3B82F6"
                                            strokeWidth="8"
                                            strokeDasharray="251.2"
                                            strokeDashoffset="62.8"
                                            strokeLinecap="round"
                                            transform="rotate(-90 50 50)"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="text-4xl font-bold gradient-text">85%</div>
                                            <div className="text-sm text-gray-600">Score</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-medium text-sm">Accuracy</span>
                                        <span className="text-sm text-gray-600">85%</span>
                                    </div>
                                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                                        <div className="h-full bg-primary" style={{ width: "85%" }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-medium text-sm">Speed</span>
                                        <span className="text-sm text-gray-600">78%</span>
                                    </div>
                                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                                        <div className="h-full bg-secondary" style={{ width: "78%" }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-medium text-sm">Completeness</span>
                                        <span className="text-sm text-gray-600">92%</span>
                                    </div>
                                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                                        <div className="h-full bg-accent" style={{ width: "92%" }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-bold mb-4">Topic Breakdown</h3>
                            <div className="space-y-4">
                                <div className="border-l-4 border-primary pl-4">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-semibold">React Fundamentals</span>
                                        <span className="text-sm px-2 py-1 bg-accent/10 text-accent rounded">Strong</span>
                                    </div>
                                    <p className="text-sm text-gray-600">9/10 correct answers</p>
                                </div>
                                <div className="border-l-4 border-secondary pl-4">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-semibold">JavaScript ES6+</span>
                                        <span className="text-sm px-2 py-1 bg-accent/10 text-accent rounded">Strong</span>
                                    </div>
                                    <p className="text-sm text-gray-600">8/10 correct answers</p>
                                </div>
                                <div className="border-l-4 border-warning pl-4">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-semibold">CSS & Styling</span>
                                        <span className="text-sm px-2 py-1 bg-warning/10 text-warning rounded">Moderate</span>
                                    </div>
                                    <p className="text-sm text-gray-600">6/10 correct answers</p>
                                </div>
                                <div className="border-l-4 border-accent pl-4">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-semibold">Performance</span>
                                        <span className="text-sm px-2 py-1 bg-accent/10 text-accent rounded">Strong</span>
                                    </div>
                                    <p className="text-sm text-gray-600">8/10 correct answers</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-12 text-center bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-12">
                    <h2 className="text-3xl font-bold mb-4">Test Your Skills Today</h2>
                    <p className="text-lg text-gray-600 mb-6">
                        Earn certificates and showcase your expertise to employers
                    </p>
                    <button className="btn-primary">Start Your First Assessment</button>
                </div>
            </div>
        </div>
    );
}
