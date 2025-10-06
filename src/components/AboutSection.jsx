import { Briefcase, Code, User } from "lucide-react";
import React from "react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold md:text-4xl mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Passionate Web Developer</h3>
            <p className="text-muted-foreground">
              With a strong foundation in both frontend and backend
              technologies, I am dedicated to creating seamless and engaging
              user experiences. My journey in web development has equipped me
              with the skills to build responsive, dynamic, and user-friendly
              applications that meet modern standards.
            </p>
            <p className="text-muted-foreground">
              I thrive in collaborative environments and am always eager to
              learn and adapt to new technologies. Let's connect and create
              something amazing together!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Get in Touch
              </a>
              <a
                href=""
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                {" "}
                Download CV
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                <Code className="h-6 w-6 text-primary"/>
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg ">
                    Web Development
                  </h4>
                  <p className="text-muted-foreground">
                    Building responsive and dynamic web applications using modern
                    technologies.
                  </p>

                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
                 <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                <User className="h-6 w-6 text-primary"/>
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg ">
                    UI/UX Design
                  </h4>
                  <p className="text-muted-foreground">
                    Crafting intuitive and engaging user experiences through
                    thoughtful design and usability principles.
                  </p>

                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
                   <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                <Briefcase className="h-6 w-6 text-primary"/>
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg ">
                    Project Management
                  </h4>
                  <p className="text-muted-foreground">
                    Committed to delivering high-quality work and maintaining
                    a professional attitude in all aspects of my work.
                  </p>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
