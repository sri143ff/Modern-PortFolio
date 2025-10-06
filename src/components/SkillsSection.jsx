import React, { use, useState } from "react";
import { cn } from "../lib/utils";
const skills = [
  { name: "HTML", level: "90%", category: "Frontend" },
  { name: "CSS", level: "85%", category: "Frontend" },
  { name: "JavaScript", level: "80%", category: "Frontend" },
  { name: "React", level: "75%", category: "Frontend" },
  { name: "Node.js", level: "70%", category: "Backend" },
  { name: "Express.js", level: "65%", category: "Backend" },
  { name: "MongoDB", level: "60%", category: "Backend" },
  { name: "SQL", level: "70%", category: "Backend" },
  { name: "Git", level: "80%", category: "Tools" },
  { name: "GitHub", level: "75%", category: "Tools" },
];
const categories = ["All", "Frontend", "Backend", "Tools"];
export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredSkills =skills.filter(skill => activeCategory === "All" || skill.category === activeCategory

  );
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          My <span className="text-primary">Skills</span>
        </h2>
        <div className="flex flex-wrap justify-center mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              className={cn("px-5 py-2 rounded-full duration-300 transition-colors capitalize",
                activeCategory === category?"bg-primary text-primary-foreground":
                "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-x5 card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level }}
                />
              </div>
              <div>
                <span className="text-sm text-muted-foreground">
                  {skill.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
