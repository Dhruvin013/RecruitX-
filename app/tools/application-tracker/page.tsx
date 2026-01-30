"use client";

import { useState } from "react";

export default function ApplicationTrackerPage() {
    const [applications, setApplications] = useState([
        {
            id: 1,
            company: "Google",
            position: "Senior Software Engineer",
            status: "interview",
            appliedDate: "2026-01-15",
            lastUpdate: "2026-01-25",
            color: "primary",
        },
        {
            id: 2,
            company: "Meta",
            position: "Full Stack Developer",
            status: "screening",
            appliedDate: "2026-01-20",
            lastUpdate: "2026-01-28",
            color: "secondary",
        },
        {
            id: 3,
            company: "Microsoft",
            position: "Software Engineer II",
            status: "applied",
            appliedDate: "2026-01-25",
            lastUpdate: "2026-01-25",
            color: "accent",
        },
        {
            id: 4,
            company: "Amazon",
            position: "Backend Engineer",
            status: "offer",
            appliedDate: "2026-01-10",
            lastUpdate: "2026-01-29",
            color: "warning",
        },
    ]);

    const statuses = [
        { id: "applied", label: "Applied", count: 1, icon: "📝" },
        { id: "screening", label: "Screening", count: 1, icon: "📋" },
        { id: "interview", label: "Interview", count: 1, icon: "💬" },
        { id: "offer", label: "Offer", count: 1, icon: "🎉" },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-accent to-accent/80 text-white py-16">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl font-bold mb-4">Application Tracker</h1>
                        <p className="text-xl text-green-100">
                            Manage and track all your job applications in one place
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-12">
                {/* Stats Overview */}
                <div className="grid md:grid-cols-4 gap-6 mb-12">
                    {statuses.map((status) => (
                        <div key={status.id} className="card text-center">
                            <div className="text-4xl mb-2">{status.icon}</div>
                            <div className="text-3xl font-bold gradient-text mb-1">{status.count}</div>
                            <div className="text-gray-600">{status.label}</div>
                        </div>
                    ))}
                </div>

                {/* Application Pipeline */}
                <div className="card mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold">Application Pipeline</h2>
                        <button className="btn-primary">+ Add Application</button>
                    </div>

                    {/* Kanban Board */}
                    <div className="grid md:grid-cols-4 gap-4">
                        {statuses.map((status) => (
                            <div key={status.id}>
                                <div className="bg-muted rounded-lg p-3 mb-3">
                                    <h3 className="font-semibold text-center">
                                        {status.icon} {status.label} ({status.count})
                                    </h3>
                                </div>
                                <div className="space-y-3">
                                    {applications
                                        .filter((app) => app.status === status.id)
                                        .map((app) => (
                                            <div
                                                key={app.id}
                                                className="bg-white border border-border rounded-lg p-4 hover:shadow-lg transition-all cursor-move"
                                            >
                                                <h4 className="font-bold text-foreground mb-1">{app.company}</h4>
                                                <p className="text-sm text-gray-600 mb-3">{app.position}</p>
                                                <div className="flex items-center justify-between text-xs text-gray-500">
                                                    <span>Applied {app.appliedDate}</span>
                                                    <button className="text-primary hover:text-primary-hover">
                                                        View →
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Detailed List View */}
                <div className="card">
                    <h2 className="text-2xl font-bold mb-6">All Applications</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="text-left py-3 px-4 font-semibold">Company</th>
                                    <th className="text-left py-3 px-4 font-semibold">Position</th>
                                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                                    <th className="text-left py-3 px-4 font-semibold">Applied</th>
                                    <th className="text-left py-3 px-4 font-semibold">Last Update</th>
                                    <th className="text-left py-3 px-4 font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.map((app) => (
                                    <tr key={app.id} className="border-b border-border hover:bg-muted transition-colors">
                                        <td className="py-4 px-4 font-semibold">{app.company}</td>
                                        <td className="py-4 px-4">{app.position}</td>
                                        <td className="py-4 px-4">
                                            <span
                                                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${app.status === "offer"
                                                        ? "bg-accent/10 text-accent"
                                                        : app.status === "interview"
                                                            ? "bg-primary/10 text-primary"
                                                            : app.status === "screening"
                                                                ? "bg-secondary/10 text-secondary"
                                                                : "bg-gray-100 text-gray-600"
                                                    }`}
                                            >
                                                {statuses.find((s) => s.id === app.status)?.label}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-gray-600">{app.appliedDate}</td>
                                        <td className="py-4 px-4 text-gray-600">{app.lastUpdate}</td>
                                        <td className="py-4 px-4">
                                            <div className="flex gap-2">
                                                <button className="text-primary hover:text-primary-hover">Edit</button>
                                                <button className="text-gray-400 hover:text-error">Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Tips Section */}
                <div className="grid md:grid-cols-2 gap-8 mt-12">
                    <div className="card">
                        <h3 className="text-xl font-bold mb-4">📊 Tracking Tips</h3>
                        <ul className="space-y-2 text-gray-600">
                            <li className="flex items-start gap-2">
                                <span className="text-primary">•</span>
                                <span>Update application status immediately after each interaction</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-primary">•</span>
                                <span>Add notes about interview rounds and key discussion points</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-primary">•</span>
                                <span>Set reminders for follow-ups after interviews</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-primary">•</span>
                                <span>Track salary ranges and benefits for each position</span>
                            </li>
                        </ul>
                    </div>

                    <div className="card">
                        <h3 className="text-xl font-bold mb-4">🎯 Application Stats</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between mb-1">
                                    <span className="text-gray-600">Success Rate</span>
                                    <span className="font-bold">25%</span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                    <div className="h-full bg-accent" style={{ width: "25%" }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between mb-1">
                                    <span className="text-gray-600">Response Rate</span>
                                    <span className="font-bold">75%</span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                    <div className="h-full bg-primary" style={{ width: "75%" }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between mb-1">
                                    <span className="text-gray-600">Interview Conversion</span>
                                    <span className="font-bold">50%</span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                    <div className="h-full bg-secondary" style={{ width: "50%" }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
