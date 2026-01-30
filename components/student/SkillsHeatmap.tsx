"use client";

export default function SkillsHeatmap() {
    const skills = [
        { name: "JavaScript", level: 4, color: "bg-primary" },
        { name: "TypeScript", level: 3, color: "bg-blue-400" },
        { name: "React", level: 5, color: "bg-primary" },
        { name: "Node.js", level: 3, color: "bg-blue-400" },
        { name: "Python", level: 4, color: "bg-primary" },
        { name: "Java", level: 2, color: "bg-blue-300" },
        { name: "SQL", level: 4, color: "bg-primary" },
        { name: "Data Structures", level: 5, color: "bg-primary" },
        { name: "Algorithms", level: 3, color: "bg-blue-400" },
        { name: "System Design", level: 2, color: "bg-blue-300" },
    ];

    const getOpacity = (level: number) => {
        const opacities = ["opacity-20", "opacity-40", "opacity-60", "opacity-80", "opacity-100"];
        return opacities[level - 1] || "opacity-20";
    };

    return (
        <div className="card card-hover">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Skills Proficiency</h3>
                <span className="text-xs text-secondary">Based on assessments</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {skills.map((skill) => (
                    <div
                        key={skill.name}
                        className="group relative"
                    >
                        <div className={`h-24 rounded-lg ${skill.color} ${getOpacity(skill.level)} 
              transition-all duration-200 hover:scale-105 cursor-pointer
              flex items-center justify-center text-center p-2`}
                        >
                            <span className="text-white font-medium text-sm">{skill.name}</span>
                        </div>

                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 
              opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            <div className="bg-gray-900 text-white text-xs rounded py-1 px-2 whitespace-nowrap">
                                Level {skill.level}/5
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 flex items-center gap-4 text-xs text-secondary">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-primary opacity-20 rounded"></div>
                    <span>Beginner</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-primary opacity-60 rounded"></div>
                    <span>Intermediate</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-primary opacity-100 rounded"></div>
                    <span>Expert</span>
                </div>
            </div>
        </div>
    );
}
