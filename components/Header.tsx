"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";

export default function Header() {
    const [resourcesOpen, setResourcesOpen] = useState(false);
    const [toolsOpen, setToolsOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const resourcesRef = useRef<HTMLDivElement>(null);
    const toolsRef = useRef<HTMLDivElement>(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (resourcesRef.current && !resourcesRef.current.contains(event.target as Node)) {
                setResourcesOpen(false);
            }
            if (toolsRef.current && !toolsRef.current.contains(event.target as Node)) {
                setToolsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
            <nav className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-bold gradient-text">
                        RecruitX
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link
                            href="/about"
                            className="text-foreground hover:text-primary transition-colors font-medium"
                        >
                            About
                        </Link>
                        <Link
                            href="/student"
                            className="text-foreground hover:text-primary transition-colors font-medium"
                        >
                            For Students
                        </Link>
                        <Link
                            href="/interviewer"
                            className="text-foreground hover:text-primary transition-colors font-medium"
                        >
                            For Interviewers
                        </Link>

                        {/* Resources Dropdown */}
                        <div className="relative" ref={resourcesRef}>
                            <button
                                onClick={() => {
                                    setResourcesOpen(!resourcesOpen);
                                    setToolsOpen(false);
                                }}
                                className="text-foreground hover:text-primary transition-colors font-medium flex items-center gap-1"
                            >
                                Resources
                                <svg
                                    className={`w-4 h-4 transition-transform ${resourcesOpen ? "rotate-180" : ""
                                        }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </button>

                            {resourcesOpen && (
                                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-border p-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                    <Link
                                        href="/resources/resume-builder"
                                        onClick={() => setResourcesOpen(false)}
                                        className="block p-3 rounded-lg hover:bg-muted transition-colors group"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <svg
                                                    className="w-5 h-5 text-primary"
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
                                            <div>
                                                <div className="font-semibold text-foreground group-hover:text-primary">
                                                    Resume Builder
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    Create ATS-optimized resumes
                                                </div>
                                            </div>
                                        </div>
                                    </Link>

                                    <Link
                                        href="/resources/interview-prep"
                                        onClick={() => setResourcesOpen(false)}
                                        className="block p-3 rounded-lg hover:bg-muted transition-colors group"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <svg
                                                    className="w-5 h-5 text-secondary"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="font-semibold text-foreground group-hover:text-secondary">
                                                    Interview Prep
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    Questions, tips & mock interviews
                                                </div>
                                            </div>
                                        </div>
                                    </Link>

                                    <Link
                                        href="/resources/career-center"
                                        onClick={() => setResourcesOpen(false)}
                                        className="block p-3 rounded-lg hover:bg-muted transition-colors group"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <svg
                                                    className="w-5 h-5 text-accent"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="font-semibold text-foreground group-hover:text-accent">
                                                    Career Center
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    Salary insights & career paths
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Tools Dropdown */}
                        <div className="relative" ref={toolsRef}>
                            <button
                                onClick={() => {
                                    setToolsOpen(!toolsOpen);
                                    setResourcesOpen(false);
                                }}
                                className="text-foreground hover:text-primary transition-colors font-medium flex items-center gap-1"
                            >
                                Tools
                                <svg
                                    className={`w-4 h-4 transition-transform ${toolsOpen ? "rotate-180" : ""
                                        }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </button>

                            {toolsOpen && (
                                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-border p-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                    <Link
                                        href="/tools/skills-assessment"
                                        onClick={() => setToolsOpen(false)}
                                        className="block p-3 rounded-lg hover:bg-muted transition-colors group"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <svg
                                                    className="w-5 h-5 text-primary"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="font-semibold text-foreground group-hover:text-primary">
                                                    Skills Assessment
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    Test your technical skills
                                                </div>
                                            </div>
                                        </div>
                                    </Link>

                                    <Link
                                        href="/tools/profile-analyzer"
                                        onClick={() => setToolsOpen(false)}
                                        className="block p-3 rounded-lg hover:bg-muted transition-colors group"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <svg
                                                    className="w-5 h-5 text-secondary"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="font-semibold text-foreground group-hover:text-secondary">
                                                    Profile Analyzer
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    AI-powered profile insights
                                                </div>
                                            </div>
                                        </div>
                                    </Link>

                                    <Link
                                        href="/tools/application-tracker"
                                        onClick={() => setToolsOpen(false)}
                                        className="block p-3 rounded-lg hover:bg-muted transition-colors group"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <svg
                                                    className="w-5 h-5 text-accent"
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
                                            </div>
                                            <div>
                                                <div className="font-semibold text-foreground group-hover:text-accent">
                                                    Application Tracker
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    Manage job applications
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            )}
                        </div>

                        <Link href="/admin" className="btn-outline">
                            Admin
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d={
                                    mobileMenuOpen
                                        ? "M6 18L18 6M6 6l12 12"
                                        : "M4 6h16M4 12h16M4 18h16"
                                }
                            />
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 space-y-3">
                        <Link
                            href="/about"
                            className="block py-2 text-foreground hover:text-primary font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            About
                        </Link>
                        <Link
                            href="/student"
                            className="block py-2 text-foreground hover:text-primary font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            For Students
                        </Link>
                        <Link
                            href="/interviewer"
                            className="block py-2 text-foreground hover:text-primary font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            For Interviewers
                        </Link>
                        <div className="border-t border-border my-2"></div>
                        <div className="text-sm font-semibold text-gray-500 mb-2">
                            Resources
                        </div>
                        <Link
                            href="/resources/resume-builder"
                            className="block py-2 pl-4 text-foreground hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Resume Builder
                        </Link>
                        <Link
                            href="/resources/interview-prep"
                            className="block py-2 pl-4 text-foreground hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Interview Prep
                        </Link>
                        <Link
                            href="/resources/career-center"
                            className="block py-2 pl-4 text-foreground hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Career Center
                        </Link>
                        <div className="border-t border-border my-2"></div>
                        <div className="text-sm font-semibold text-gray-500 mb-2">
                            Tools
                        </div>
                        <Link
                            href="/tools/skills-assessment"
                            className="block py-2 pl-4 text-foreground hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Skills Assessment
                        </Link>
                        <Link
                            href="/tools/profile-analyzer"
                            className="block py-2 pl-4 text-foreground hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Profile Analyzer
                        </Link>
                        <Link
                            href="/tools/application-tracker"
                            className="block py-2 pl-4 text-foreground hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Application Tracker
                        </Link>
                    </div>
                )}
            </nav>
        </header>
    );
}
