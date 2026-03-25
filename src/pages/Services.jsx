import { Code2, Smartphone, Zap, Cog, Lightbulb, CheckCircle2 } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies',
      features: ['Responsive Design', 'Fast Performance', 'SEO Optimized', 'Secure & Scalable']
    },
    {
      icon: Smartphone,
      title: 'Mobile Applications',
      description: 'Native iOS and Android apps, plus cross-platform solutions',
      features: ['iOS Development', 'Android Development', 'React Native', 'User-Friendly UI']
    },
    {
      icon: Zap,
      title: 'AI & Machine Learning',
      description: 'Intelligent systems that learn and improve over time',
      features: ['Predictive Analytics', 'Chatbots', 'Image Recognition', 'Data Analysis']
    },
    {
      icon: Cog,
      title: 'Business Automation',
      description: 'Automate repetitive tasks and streamline your workflows',
      features: ['Process Automation', 'Integration Services', 'Workflow Optimization', 'Cost Reduction']
    },
    {
      icon: Lightbulb,
      title: 'Consulting',
      description: 'Expert guidance on technology strategy and implementation',
      features: ['Tech Strategy', 'Architecture Design', 'Best Practices', 'Training']
    },
    {
      icon: CheckCircle2,
      title: 'Support & Maintenance',
      description: '24/7 support to keep your systems running smoothly',
      features: ['Bug Fixes', 'Updates', 'Monitoring', 'Optimization']
    }
  ]

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-20 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Our <span className="gradient-text">Services</span>
        </h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Comprehensive technology solutions tailored to your business needs
        </p>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div key={index} className="glass-effect p-8 rounded-lg hover:border-cyan-400/50 transition group">
                  <Icon className="text-cyan-400 mb-4 group-hover:scale-110 transition" size={40} />
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-400 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-300 text-sm">
                        <CheckCircle2 size={16} className="text-cyan-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="gradient-text">Process</span>
          </h2>
          <div className="space-y-8">
            {[
              { num: '01', title: 'Discovery', desc: 'We understand your business goals and requirements' },
              { num: '02', title: 'Planning', desc: 'We create a detailed roadmap for your project' },
              { num: '03', title: 'Development', desc: 'We build your solution with cutting-edge technology' },
              { num: '04', title: 'Testing', desc: 'We thoroughly test for quality and performance' },
              { num: '05', title: 'Launch', desc: 'We deploy your solution and ensure smooth operation' },
              { num: '06', title: 'Support', desc: 'We provide ongoing support and optimization' }
            ].map((step, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="text-3xl font-bold gradient-text min-w-16">{step.num}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
