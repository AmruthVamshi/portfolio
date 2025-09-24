import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, MapPin, Building, Code, Users, Zap } from 'lucide-react'

const experiences = [
  {
    company: 'Es Magico Experiences Pvt Ltd',
    period: 'Dec 2020 - Jul 2024',
    role: 'Software Engineer',
    location: 'Mumbai, India',
    projects: [
      {
        name: 'Epic Global',
        achievements: [
          'Developed backend services for multi-marketplace e-commerce platform managing 50,000+ product listings using NestJS, PostgreSQL, Prisma ORM, Redis, Keycloak',
          'Architected marketplace adapter pattern integrating 5+ platforms (Amazon, eBay, Shopify, Walmart, Rakuten), reducing integration time by 40%',
          'Designed content versioning system with A/B testing, increasing marketing campaign speed by 30%',
          'Built queue-based bulk processing system handling 100+ concurrent operations, improving throughput by 65%',
          'Implemented enterprise authentication with Keycloak and RBAC, ensuring 100% compliance'
        ]
      },
      {
        name: 'Samagra (Indian Governance)',
        achievements: [
          'Built microservice-based LLM chatbot platform using NestJS, MinIO, Redis, PostgreSQL, OpenAI APIs',
          'Scaled services achieving 1000+ requests/second through multi-tier caching and RabbitMQ',
          'Developed chatbot testing framework using Graph Data Structures, reducing production bugs by 30%',
          'Integrated AI technologies via Hugging Face, boosting response accuracy by 25%',
          'Created automated CI/CD pipeline reducing deployment time from hours to minutes',
          'Led team of 5+ developers, improving productivity by 20%'
        ]
      },
      {
        name: 'Peppo (Dominos India)',
        achievements: [
          'Enhanced loyalty program reducing query latency by 40% through database optimization',
          'Migrated REST API to GraphQL, cutting payload size by 35%',
          'Created responsive admin dashboard using Next.js, Firebase, ClickHouse',
          'Implemented role-based auth improving user experience by 25%',
          'Conducted A/B testing leading to 15% increase in user engagement'
        ]
      }
    ]
  }
]

function ProjectCard({ project, index }: { project: typeof experiences[0]['projects'][0], index: number }) {
  return (
    <motion.div
      className="mb-8 p-6 rounded-xl bg-white/10 dark:bg-gray-800/10 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 hover:bg-white/20 dark:hover:bg-gray-800/20 transition-all duration-300"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <motion.h4 
        className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-4 flex items-center gap-2"
        whileHover={{ scale: 1.05 }}
      >
        <Code size={20} />
        {project.name}
      </motion.h4>
      <ul className="space-y-3">
        {project.achievements.map((achievement, achIndex) => (
          <motion.li
            key={achIndex}
            className="flex items-start gap-3 text-gray-600 dark:text-gray-400"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 + achIndex * 0.1 }}
          >
            <motion.div
              className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 flex-shrink-0"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: achIndex * 0.3 }}
            />
            <span className="leading-relaxed">{achievement}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/30 via-blue-50/20 to-purple-50/30 dark:from-green-900/10 dark:via-blue-900/5 dark:to-purple-900/10" />
      
      {/* Floating elements */}
      <div className="absolute inset-0">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-24 h-24 bg-gradient-to-br from-green-400/20 to-blue-400/20 rounded-full blur-xl"
            animate={{
              x: [0, 60, 0],
              y: [0, -60, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 12 + i * 2,
              repeat: Infinity,
              delay: i * 3,
            }}
            style={{
              left: `${15 + i * 20}%`,
              top: `${10 + i * 20}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Professional Experience
            <motion.span
              className="inline-block ml-2"
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💼
            </motion.span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Building scalable solutions and leading teams
          </motion.p>
        </motion.div>

        {experiences.map((exp, expIndex) => (
          <motion.div
            key={expIndex}
            className="mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: expIndex * 0.2 }}
          >
            {/* Company Header */}
            <motion.div 
              className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-white/20 dark:border-gray-700/20"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <motion.h3 
                    className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Building className="text-blue-600 dark:text-blue-400" size={24} />
                    {exp.company}
                  </motion.h3>
                  <motion.p 
                    className="text-lg font-semibold text-blue-600 dark:text-blue-400 mt-1"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {exp.role}
                  </motion.p>
                </div>
                <div className="flex flex-col md:items-end gap-2">
                  <motion.div 
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Calendar size={16} />
                    <span className="font-medium">{exp.period}</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400"
                    whileHover={{ scale: 1.05 }}
                  >
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Projects */}
            <div className="space-y-6">
              {exp.projects.map((project, projectIndex) => (
                <ProjectCard key={projectIndex} project={project} index={projectIndex} />
              ))}
            </div>
          </motion.div>
        ))}

        {/* Stats Section */}
        <motion.div 
          className="grid md:grid-cols-3 gap-6 mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {[
            { icon: Zap, label: 'Years Experience', value: '3.5+', color: 'yellow' },
            { icon: Code, label: 'Projects Delivered', value: '5+', color: 'blue' },
            { icon: Users, label: 'Team Members Led', value: '5+', color: 'green' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 rounded-xl bg-white/10 dark:bg-gray-800/10 backdrop-blur-sm border border-white/20 dark:border-gray-700/20"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div
                className={`inline-flex p-3 rounded-full bg-${stat.color}-100 dark:bg-${stat.color}-900/30 mb-4`}
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
              >
                <stat.icon className={`text-${stat.color}-600 dark:text-${stat.color}-400`} size={24} />
              </motion.div>
              <motion.h4 
                className="text-2xl font-bold text-gray-900 dark:text-white"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              >
                {stat.value}
              </motion.h4>
              <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
