"use client";

import Link from "next/link";
import { useState } from "react";

export default function ResumeBuilderPage() {
    const [selectedTemplate, setSelectedTemplate] = useState("modern");

    const templates = [
        { id: "modern", name: "Modern Professional", color: "primary" },
        { id: "classic", name: "Classic Elegant", color: "secondary" },
        { id: "ats", name: "ATS Optimized", color: "accent" },
        { id: "creative", name: "Creative Bold", color: "warning" },
        { id: "tech", name: "Tech Focused", color: "error" },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="gradient-bg text-white py-16">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl font-bold mb-4">Resume Builder</h1>
                        <p className="text-xl text-blue-100">
                            Create professional, ATS-optimized resumes in minutes
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-12">
                {/* Template Selection */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold mb-6">Choose Your Template</h2>
                    <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {templates.map((template) => (
                            <button
                                key={template.id}
                                onClick={() => setSelectedTemplate(template.id)}
                                className={`card card-hover text-center p-6 ${selectedTemplate === template.id
                                        ? "ring-4 ring-primary shadow-xl"
                                        : ""
                                    }`}
                            >
                                <div
                                    className={`w-full h-48 bg-${template.color}/10 rounded-lg mb-4 flex items-center justify-center`}
                                >
                                    <svg
                                        className={`w-16 h-16 text-${template.color}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="font-semibold">{template.name}</h3>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <div className="card">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                            <svg
                                className="w-6 h-6 text-primary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold mb-2">ATS Optimization</h3>
                        <p className="text-gray-600">
                            Our templates are designed to pass Applicant Tracking Systems with
                            keyword optimization and proper formatting.
                        </p>
                    </div>

                    <div className="card">
                        <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                            <svg
                                className="w-6 h-6 text-secondary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold mb-2">Real-Time Preview</h3>
                        <p className="text-gray-600">
                            See your resume update instantly as you type with our live preview
                            editor.
                        </p>
                    </div>

                    <div className="card">
                        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                            <svg
                                className="w-6 h-6 text-accent"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold mb-2">Export Options</h3>
                        <p className="text-gray-600">
                            Download your resume as PDF or DOCX format, ready to submit to
                            employers.
                        </p>
                    </div>
                </div>

                {/* Resume Editor Demo */}
                <div className="card mb-12">
                    <h2 className="text-2xl font-bold mb-6">Resume Editor</h2>
                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Input Section */}
                        <div className="space-y-6">
                            <div>
                                <label className="block font-semibold mb-2">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block font-semibold mb-2">Job Title</label>
                                <input
                                    type="text"
                                    placeholder="Software Engineer"
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block font-semibold mb-2">Email</label>
                                <input
                                    type="email"
                                    placeholder="john.doe@email.com"
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block font-semibold mb-2">Phone</label>
                                <input
                                    type="tel"
                                    placeholder="+1 (555) 123-4567"
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block font-semibold mb-2">Summary</label>
                                <textarea
                                    rows={4}
                                    placeholder="Professional summary..."
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* Preview Section */}
                        <div className="bg-white border-2 border-border rounded-lg p-8 shadow-lg">
                            <div className="text-center mb-6">
                                <h3 className="text-2xl font-bold text-foreground">John Doe</h3>
                                <p className="text-gray-600">Software Engineer</p>
                                <p className="text-sm text-gray-500 mt-2">
                                    john.doe@email.com | +1 (555) 123-4567
                                </p>
                            </div>
                            <div className="border-t border-border pt-4">
                                <h4 className="font-bold text-primary mb-2">SUMMARY</h4>
                                <p className="text-sm text-gray-600">
                                    Professional summary will appear here...
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex gap-4">
                        <button className="btn-primary">
                            <svg
                                className="w-5 h-5 inline mr-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                                />
                            </svg>
                            Download PDF
                        </button>
                        <button className="btn-secondary">
                            <svg
                                className="w-5 h-5 inline mr-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                                />
                            </svg>
                            Check ATS Score
                        </button>
                    </div>
                </div>

                {/* ATS Checker Section */}
                <div className="card">
                    <h2 className="text-2xl font-bold mb-4">ATS Compatibility Checker</h2>
                    <div className="bg-muted rounded-lg p-6 mb-6">
                        <div className="flex items-center justify-between mb-4">
                            <span className="font-semibold">ATS Score</span>
                            <span className="text-3xl font-bold text-accent">85/100</span>
                        </div>
                        <div className="h-4 bg-white rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-accent to-accent/70"
                                style={{ width: "85%" }}
                            ></div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <svg
                                    className="w-4 h-4 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1">Keyword Optimization</h4>
                                <p className="text-gray-600 text-sm">
                                    Good use of industry keywords and technical terms
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <svg
                                    className="w-4 h-4 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1">Standard Formatting</h4>
                                <p className="text-gray-600 text-sm">
                                    Clean structure with clear sections and headings
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-warning rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <svg
                                    className="w-4 h-4 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1">Add More Skills</h4>
                                <p className="text-gray-600 text-sm">
                                    Include 3-5 more relevant technical skills to improve matching
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-12 text-center bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-12">
                    <h2 className="text-3xl font-bold mb-4">
                        Ready to Build Your Professional Resume?
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">
                        Start creating your ATS-optimized resume today
                    </p>
                    <Link href="/student" className="btn-primary inline-block">
                        Start Building Now
                    </Link>
                </div>
            </div>
        </div>
    );
}
