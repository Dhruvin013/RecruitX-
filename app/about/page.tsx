import Link from "next/link";

export default function AboutPage() {
    const team = [
        {
            name: "Dhruvin Patel",
            role: "Co-Founder & Lead Developer",
            description: "Full-stack developer and architect of RecruitX platform",
            expertise: ["TypeScript", "API Design", "System Architecture", "Cloud Services"],
            color: "primary",
        },
        {
            name: "Alin Prajapati",
            role: "Co-Founder & Lead Developer",
            description: "Core platform developer and system architect",
            expertise: ["React", "Next.js", "Node.js", "Database Design"],
            color: "secondary",
        },
        {
            name: "Vishva Patel",
            role: "Quality Assurance Lead",
            description: "Ensuring platform reliability and user experience excellence",
            expertise: ["Testing Strategy", "UI/UX Testing", "Quality Control", "Bug Tracking"],
            color: "accent",
        },
        {
            name: "Akshat Ghiwala",
            role: "Documentation Specialist",
            description: "Creating comprehensive documentation and technical content",
            expertise: ["Technical Writing", "Documentation", "User Guides", "API Docs"],
            color: "warning",
        },
    ];

    const features = [
        {
            title: "AI-Powered Recruitment",
            description: "Automated candidate screening with intelligent matching algorithms that save hours of manual work.",
            icon: "🤖",
        },
        {
            title: "Resume Builder & ATS Optimization",
            description: "Professional resume templates with real-time ATS compatibility checking to maximize application success.",
            icon: "📄",
        },
        {
            title: "Interview Preparation Center",
            description: "Comprehensive question banks, mock interviews, and expert tips for technical and behavioral rounds.",
            icon: "💬",
        },
        {
            title: "Skills Assessment Platform",
            description: "Validate technical competencies with domain-specific assessments and earn certifications.",
            icon: "📊",
        },
        {
            title: "Career Resources Hub",
            description: "Salary insights, career paths, and industry trends to guide your professional journey.",
            icon: "💼",
        },
        {
            title: "Application Tracking System",
            description: "Manage all your job applications in one place with Kanban boards and progress tracking.",
            icon: "📋",
        },
        {
            title: "AI Profile Analyzer",
            description: "Get personalized recommendations to optimize your professional profile and stand out.",
            icon: "🎯",
        },
        {
            title: "Automated Candidate Filtering",
            description: "Smart filtering system that streamlines the recruitment process from 120+ to top 3 candidates.",
            icon: "⚡",
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="gradient-bg text-white py-20">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl font-bold mb-4">About RecruitX</h1>
                        <p className="text-xl text-blue-100 mb-8">
                            Revolutionizing recruitment and career development through innovative technology
                        </p>
                    </div>
                </div>
            </div>

            {/* Mission Section */}
            <div className="container mx-auto px-6 py-16">
                <div className="max-w-4xl mx-auto">
                    <div className="card mb-16">
                        <h2 className="text-3xl font-bold mb-6 text-center">What is RecruitX?</h2>
                        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                            RecruitX is a comprehensive recruitment and career development platform designed to bridge the gap
                            between talented professionals and great opportunities. We combine cutting-edge AI technology with
                            practical career tools to create an all-in-one ecosystem for job seekers and recruiters.
                        </p>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Our platform goes beyond traditional job boards by offering interview preparation, resume optimization,
                            skills assessment, career insights, and intelligent matching - everything you need to succeed in your
                            career journey, all in one place.
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold mb-8 text-center">Platform Features</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {features.map((feature, index) => (
                                <div
                                    key={feature.title}
                                    className="card card-hover"
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="text-4xl animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                                            {feature.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                            <p className="text-gray-600">{feature.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Team Section */}
                    <div className="mb-16">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                We are a dedicated team of 8th semester Computer Engineering students from one of the best
                                universities in Northern Gujarat, passionate about transforming the recruitment landscape through technology.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {team.map((member, index) => (
                                <div
                                    key={member.name}
                                    className="card card-hover"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className={`w-16 h-16 bg-${member.color}/10 rounded-full flex items-center justify-center flex-shrink-0 animate-bounce-subtle`}>
                                            <svg className={`w-8 h-8 text-${member.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 4 0 00-7 7h14a7 4 0 00-7-7z" />
                                            </svg>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                                            <p className={`text-${member.color} font-semibold mb-2`}>{member.role}</p>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 mb-4">{member.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {member.expertise.map((skill) => (
                                            <span
                                                key={skill}
                                                className="text-xs px-3 py-1 bg-muted rounded-full"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Education Background */}
                    <div className="card bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 mb-16">
                        <div className="text-center">
                            <div className="text-5xl mb-4">🎓</div>
                            <h2 className="text-2xl font-bold mb-3">Academic Excellence</h2>
                            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                                All four team members are pursuing Computer Engineering at one of Northern Gujarat's
                                premier institutions. Currently in our 8th semester, we've combined our academic knowledge
                                with practical development experience to build RecruitX from the ground up.
                            </p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid md:grid-cols-4 gap-6 mb-16">
                        <div className="card text-center">
                            <div className="text-4xl font-bold gradient-text mb-2">15+</div>
                            <div className="text-gray-600">Career Tools</div>
                        </div>
                        <div className="card text-center">
                            <div className="text-4xl font-bold gradient-text mb-2">AI</div>
                            <div className="text-gray-600">Powered Features</div>
                        </div>
                        <div className="card text-center">
                            <div className="text-4xl font-bold gradient-text mb-2">100%</div>
                            <div className="text-gray-600">Student Built</div>
                        </div>
                        <div className="card text-center">
                            <div className="text-4xl font-bold gradient-text mb-2">4</div>
                            <div className="text-gray-600">Team Members</div>
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div className="text-center bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-12">
                        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Career?</h2>
                        <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                            Join thousands of professionals who are already using RecruitX to land their dream jobs
                        </p>
                        <div className="flex gap-4 justify-center flex-wrap">
                            <Link href="/student" className="btn-primary">
                                Get Started
                            </Link>
                            <Link href="/resources/resume-builder" className="btn-secondary">
                                Explore Features
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
