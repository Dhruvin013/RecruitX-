"use client";

import Link from "next/link";

interface Challenge {
    id: string;
    title: string;
    company: string;
    difficulty: "Easy" | "Medium" | "Hard";
    deadline: string;
    participants: number;
    status: "active" | "upcoming";
}

export default function ActiveChallenges() {
    const challenges: Challenge[] = [
        {
            id: "1",
            title: "Full-Stack Developer Challenge",
            company: "TechCorp",
            difficulty: "Medium",
            deadline: "2026-02-15",
            participants: 120,
            status: "active",
        },
        {
            id: "2",
            title: "Top 3 Java Developers",
            company: "InnovateSoft",
            difficulty: "Hard",
            deadline: "2026-02-20",
            participants: 85,
            status: "active",
        },
        {
            id: "3",
            title: "Python Data Engineer",
            company: "DataFlow Inc",
            difficulty: "Medium",
            deadline: "2026-02-10",
            participants: 64,
            status: "active",
        },
    ];

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case "Easy": return "bg-success/10 text-success";
            case "Medium": return "bg-yellow-100 text-yellow-700";
            case "Hard": return "bg-red-100 text-red-700";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    const getTimeRemaining = (deadline: string) => {
        const now = new Date();
        const end = new Date(deadline);
        const diff = end.getTime() - now.getTime();
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
        return days > 0 ? `${days} days left` : "Expired";
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Active Challenges</h3>
                <Link href="/student/assessments" className="text-primary text-sm hover:underline">
                    View All
                </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {challenges.map((challenge) => (
                    <div key={challenge.id} className="card card-hover group">
                        <div className="flex items-start justify-between mb-3">
                            <span className={`text-xs font-medium px-2 py-1 rounded-full ${getDifficultyColor(challenge.difficulty)}`}>
                                {challenge.difficulty}
                            </span>
                            <span className="text-xs text-secondary">{challenge.participants} participants</span>
                        </div>

                        <h4 className="font-semibold text-foreground mb-1 line-clamp-2">
                            {challenge.title}
                        </h4>
                        <p className="text-sm text-secondary mb-4">{challenge.company}</p>

                        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                            <div className="flex items-center gap-1 text-sm text-secondary">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-xs">{getTimeRemaining(challenge.deadline)}</span>
                            </div>
                        </div>

                        <Link
                            href={`/student/assessment/${challenge.id}`}
                            className="btn-primary text-center block w-full group-hover:shadow-lg transition-shadow"
                        >
                            Start Challenge
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
