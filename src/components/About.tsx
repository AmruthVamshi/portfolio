export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">Get to know me better</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Software Developer</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              I'm a passionate full-stack developer with expertise in modern web technologies. 
              I enjoy building scalable, performant applications using React, TypeScript, 
              and cutting-edge tools. On the backend, I work with Node.js and Python to create robust APIs and server-side solutions. 
              I thrive in collaborative environments and love turning ideas into reality through code.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              With a strong foundation in both frontend and backend development, I enjoy creating 
              seamless user experiences and robust server-side solutions. I'm always eager to learn 
              new technologies and tackle challenging problems.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div>
                <h4 className="font-semibold text-blue-600 dark:text-blue-400">Frontend</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">React, TypeScript, Next.js</p>
              </div>
              <div>
                <h4 className="font-semibold text-blue-600 dark:text-blue-400">Backend</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Node.js, Python, APIs</p>
              </div>
              <div>
                <h4 className="font-semibold text-blue-600 dark:text-blue-400">Database</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">MongoDB, PostgreSQL</p>
              </div>
              <div>
                <h4 className="font-semibold text-blue-600 dark:text-blue-400">Tools</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Git, Docker, AWS</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="w-80 h-80 mx-auto rounded-full bg-gradient-to-br from-blue-400 to-purple-600 p-1">
              <div className="w-full h-full rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <div className="text-6xl">👨‍💻</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
