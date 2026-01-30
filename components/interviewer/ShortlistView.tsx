"use client";

interface Candidate {
    id: string;
    name: string;
    email: string;
    proficiencyScore: number;
    efficiencyScore: number;
    timeTaken: number; // in minutes
    totalScore: number;
    rank: number;
    status: "top3" | "top10" | "qualified" | "disqualified";
}

export default function ShortlistView() {
    const candidates: Candidate[] = [
        {
            id: "1",
            name: "Alice Johnson",
            email: "alice@university.edu",
            proficiencyScore: 95,
            efficiencyScore: 92,
            timeTaken: 42,
            totalScore: 94,
            rank: 1,
            status: "top3",
        },
        {
            id: "2",
            name: "Bob Smith",
            email: "bob@university.edu",
            proficiencyScore: 90,
            efficiencyScore: 88,
            timeTaken: 38,
            totalScore: 90,
            rank: 2,
            status: "top3",
        },
        {
            id: "3",
            name: "Carol Davis",
            email: "carol@university.edu",
            proficiencyScore: 88,
            efficiencyScore: 85,
            timeTaken: 45,
            totalScore: 87,
            rank: 3,
            status: "top3",
        },
        {
            id: "4",
            name: "David Lee",
            email: "david@university.edu",
            proficiencyScore: 85,
            efficiencyScore: 82,
            timeTaken: 50,
            totalScore: 84,
            rank: 4,
            status: "top10",
        },
        {
            id: "5",
            name: "Emma Wilson",
            email: "emma@university.edu",
            proficiencyScore: 82,
            efficiencyScore: 80,
            timeTaken: 55,
            totalScore: 81,
            rank: 5,
            status: "top10",
        },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "top3":
                return <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">🏆 Top 3</span>;
            case "top10":
                return <span className="px-3 py-1 bg-success/20 text-success text-xs font-semibold rounded-full">✨ Top 10%</span>;
            case "qualified":
                return <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">Qualified</span>;
            default:
                return <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">Rejected</span>;
        }
    };

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-semibold">Candidate Shortlist</h3>
                    <p className="text-sm text-secondary mt-1">Ranked by automated scoring algorithm</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-secondary text-sm">
                        Export CSV
                    </button>
                    <button className="btn-secondary text-sm">
                        Filter
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Rank</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Candidate</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Proficiency</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Efficiency</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Time</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Total Score</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Status</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-secondary">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {candidates.map((candidate) => (
                            <tr key={candidate.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                <td className="py-4 px-4">
                                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm">
                                        {candidate.rank}
                                    </div>
                                </td>
                                <td className="py-4 px-4">
                                    <div>
                                        <div className="font-medium text-foreground">{candidate.name}</div>
                                        <div className="text-xs text-secondary">{candidate.email}</div>
                                    </div>
                                </td>
                                <td className="py-4 px-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-primary h-2 rounded-full"
                                                style={{ width: `${candidate.proficiencyScore}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-sm font-medium">{candidate.proficiencyScore}%</span>
                                    </div>
                                </td>
                                <td className="py-4 px-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-success h-2 rounded-full"
                                                style={{ width: `${candidate.efficiencyScore}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-sm font-medium">{candidate.efficiencyScore}%</span>
                                    </div>
                                </td>
                                <td className="py-4 px-4">
                                    <span className="text-sm">{candidate.timeTaken} min</span>
                                </td>
                                <td className="py-4 px-4">
                                    <span className="text-lg font-bold text-primary">{candidate.totalScore}%</span>
                                </td>
                                <td className="py-4 px-4">
                                    {getStatusBadge(candidate.status)}
                                </td>
                                <td className="py-4 px-4">
                                    <div className="flex gap-2">
                                        <button className="p-2 hover:bg-primary/10 rounded-lg transition-colors" title="View Code">
                                            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        </button>
                                        <button className="p-2 hover:bg-success/10 rounded-lg transition-colors" title="Schedule Interview">
                                            <svg className="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-6 flex items-center justify-between text-sm text-secondary">
                <div>Showing 5 of 120 candidates</div>
                <div className="flex gap-2">
                    <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">Previous</button>
                    <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">Next</button>
                </div>
            </div>
        </div>
    );
}
