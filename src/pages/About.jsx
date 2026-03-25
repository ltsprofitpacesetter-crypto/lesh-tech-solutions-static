import { Users, Rocket, Target, Award } from 'lucide-react'

export default function About() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-20 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          About <span className="gradient-text">Lesh Tech</span>
        </h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Building tomorrow's solutions today
        </p>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Our <span className="gradient-text">Mission</span>
              </h2>
              <p className="text-gray-300 mb-4 leading-relaxed">
                At Lesh Tech Solutions, we believe that technology should empower businesses, not complicate them. Our mission is to deliver innovative, reliable, and scalable solutions that help companies of all sizes achieve their goals.
              </p>
              <p className="text-gray-300 leading-relaxed">
                We're passionate about staying at the forefront of technology trends and best practices, ensuring our clients always have access to cutting-edge solutions.
              </p>
            </div>
            <div className="glass-effect p-8 rounded-lg">
              <Rocket className="text-cyan-400 mb-4" size={48} />
              <h3 className="text-2xl font-bold mb-3">Innovation First</h3>
              <p className="text-gray-300">We constantly innovate to bring the latest technologies and best practices to our clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="gradient-text">Values</span>
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Target, title: 'Quality', desc: 'We never compromise on quality' },
              { icon: Users, title: 'Collaboration', desc: 'We work closely with our clients' },
              { icon: Award, title: 'Excellence', desc: 'We strive for excellence in everything' },
              { icon: Rocket, title: 'Innovation', desc: 'We embrace new technologies' }
            ].map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="text-center">
                  <Icon className="text-cyan-400 mx-auto mb-4" size={40} />
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-gray-400">{value.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '50+', label: 'Projects Completed' },
              { number: '40+', label: 'Happy Clients' },
              { number: '5+', label: 'Years Experience' },
              { number: '24/7', label: 'Support Available' }
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Meet Our <span className="gradient-text">Team</span>
          </h2>
          <p className="text-gray-300 mb-12">
            A dedicated team of experts passionate about delivering exceptional results
          </p>
          <div className="glass-effect p-12 rounded-lg border border-cyan-500/50">
            <h3 className="text-2xl font-bold mb-2">Lesh Tech Solutions Team</h3>
            <p className="text-gray-400">Experienced developers, designers, and consultants ready to bring your vision to life</p>
          </div>
        </div>
      </section>
    </div>
  )
}
