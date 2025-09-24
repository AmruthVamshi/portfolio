import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, Star, Eye, Brain, Globe } from 'lucide-react'
import clsx from 'clsx'

const projects = [
  {
    id: 1,
    title: 'Morphological NMT',
    description: 'Built a Hindi to English neural machine translation model utilizing morphological rich information of the source language that produces results comparable to state-of-the-art models.',
    image: '🧠',
    tech: ['Python', 'PyTorch', 'Stanza', 'OpenNMT', 'SentencePiece', 'Fairseq'],
    github: 'https://github.com',
    live: '',
    featured: true,
    stats: { stars: 45, views: 1200 },
    period: 'Dec 2020 - Feb 2021',
    category: 'Machine Learning'
  },
  {
    id: 2,
    title: 'One Social Network',
    description: 'Containerized web application consolidating user homepages from Twitter, Reddit, LinkedIn, Facebook, and Instagram into a single platform with secure authentication and responsive design.',
    image: '🌐',
    tech: ['Python', 'Flask', 'React.js', 'Docker'],
    github: 'https://github.com',
    live: 'https://demo.com',
    featured: true,
    stats: { stars: 78, views: 2100 },
    period: 'Dec 2019 - Jan 2020',
    category: 'Full-Stack Development'
  }
]

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Machine Learning':
        return <Brain size={16} className="text-purple-500" />
      case 'Full-Stack Development':
        return <Globe size={16} className="text-blue-500" />
      default:
        return <Star size={16} className="text-yellow-500" />
    }
  }

  return (
    <motion.div
      ref={ref}
      className={clsx(
        'group relative rounded-2xl border border-gray-200/20 dark:border-gray-700/20',
        'bg-white/10 dark:bg-gray-800/10 backdrop-blur-sm',
        'hover:bg-white/20 dark:hover:bg-gray-800/20',
        'transition-all duration-500 hover:shadow-2xl hover:-translate-y-3',
        'p-6 overflow-hidden'
      )}
      initial={{ opacity: 0, y: 50, rotateX: 10 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        animate={{
          background: [
            'linear-gradient(45deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1), rgba(236,72,153,0.1))',
            'linear-gradient(135deg, rgba(236,72,153,0.1), rgba(59,130,246,0.1), rgba(139,92,246,0.1))',
            'linear-gradient(225deg, rgba(139,92,246,0.1), rgba(236,72,153,0.1), rgba(59,130,246,0.1))',
          ]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <motion.div 
            className="text-6xl"
            animate={{ 
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
          >
            {project.image}
          </motion.div>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-bold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {project.title}
          </h3>
          <div className="flex items-center gap-2">
            {project.featured && (
              <motion.span 
                className="px-3 py-1 text-xs bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ⭐ Featured
              </motion.span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3 text-sm text-gray-600 dark:text-gray-400">
          {getCategoryIcon(project.category)}
          <span>{project.category}</span>
          <span>•</span>
          <span>{project.period}</span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech, techIndex) => (
            <motion.span
              key={tech}
              className="px-3 py-1 text-sm bg-gray-100/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 rounded-full backdrop-blur-sm border border-gray-200/30 dark:border-gray-600/30"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.2 + techIndex * 0.1 }}
              whileHover={{ scale: 1.1 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="projects" className="py-20 bg-gray-50/50 dark:bg-gray-800/20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              delay: i * 2,
            }}
            style={{
              left: `${20 + i * 20}%`,
              top: `${10 + i * 15}%`,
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
            Personal Projects
            <motion.span
              className="inline-block ml-2"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🚀
            </motion.span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Machine Learning, Full-Stack Development & Innovation
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
