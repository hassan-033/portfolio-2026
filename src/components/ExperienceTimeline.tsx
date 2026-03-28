import { motion } from 'framer-motion';
import { experiences } from '../data/experience';

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-24 px-4 bg-[#080808] min-h-screen text-white relative">
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white drop-shadow-md">
            Experience & Education
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My journey through computational physics, AI engineering, and full-stack development.
          </p>
        </div>

        <div className="relative border-l border-gray-800 ml-4 md:ml-0 pl-8 md:pl-0 space-y-12 before:absolute before:inset-0 before:ml-[-1px] before:-translate-x-1/2 before:h-full before:w-[2px] before:bg-gradient-to-b before:from-indigo-600 before:via-purple-600 before:to-transparent">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative md:flex md:justify-between md:items-start group"
            >
              <div className="absolute w-4 h-4 bg-indigo-600 rounded-full mt-1.5 -left-[2.1rem] md:left-1/2 md:-translate-x-1/2 border-4 border-[#080808] z-10 group-hover:bg-purple-500 transition-colors" />

              <div className="md:w-5/12 text-left md:text-right pr-4 pb-4 md:pb-0">
                <h3 className="text-xl font-bold text-gray-100 group-hover:text-indigo-400 transition-colors">
                  {exp.role}
                </h3>
                <h4 className="text-lg text-gray-300 font-medium">{exp.company}</h4>
                <p className="text-sm font-mono text-indigo-400/80 mt-1 uppercase tracking-wide">
                  {exp.startDate} - {exp.endDate}
                </p>
              </div>

              <div className="md:w-5/12 pl-4 pt-2 md:pt-0">
                <p className="text-gray-400 leading-relaxed text-sm">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-[#111] border border-gray-800 text-gray-300 text-xs rounded-md shadow-sm group-hover:border-indigo-500/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
