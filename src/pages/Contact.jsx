import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Open WhatsApp with pre-filled message
    const text = `Hi Lesh Tech! I'm ${formData.name}. ${formData.message}`
    window.open(`https://wa.me/27790719568?text=${encodeURIComponent(text)}`, '_blank')
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-20 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Get in <span className="gradient-text">Touch</span>
        </h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Have a project in mind? Let's discuss how we can help
        </p>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-800 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-800 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-slate-800 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                    placeholder="+27 79 071 9568"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full bg-slate-800 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              
              <div className="glass-effect p-8 rounded-lg">
                <div className="flex gap-4 items-start">
                  <Phone className="text-cyan-400 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <a href="tel:+27790719568" className="text-cyan-400 hover:text-cyan-300">
                      +27 79 071 9568
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-effect p-8 rounded-lg">
                <div className="flex gap-4 items-start">
                  <Mail className="text-cyan-400 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a href="mailto:info@leshtechsolutions.com" className="text-cyan-400 hover:text-cyan-300">
                      info@leshtechsolutions.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-effect p-8 rounded-lg">
                <div className="flex gap-4 items-start">
                  <MapPin className="text-cyan-400 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold mb-1">Location</h3>
                    <p className="text-gray-400">South Africa</p>
                  </div>
                </div>
              </div>

              <div className="glass-effect p-8 rounded-lg border border-cyan-500/50 bg-cyan-500/5">
                <h3 className="font-semibold mb-3 text-cyan-400">Quick Response</h3>
                <p className="text-gray-300 text-sm">
                  Message us on WhatsApp for the fastest response. We typically reply within 2 hours.
                </p>
                <a href="https://wa.me/27790719568" target="_blank" rel="noopener noreferrer" className="btn-primary w-full mt-4 inline-block text-center">
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <div className="space-y-6">
            {[
              {
                q: 'How long does a typical project take?',
                a: 'Project timelines vary based on complexity. Simple websites take 2-4 weeks, while complex applications may take 2-3 months.'
              },
              {
                q: 'What is your pricing model?',
                a: 'We offer flexible pricing based on project scope. Contact us for a free consultation and quote.'
              },
              {
                q: 'Do you provide ongoing support?',
                a: 'Yes, we offer 24/7 support and maintenance packages for all our clients.'
              },
              {
                q: 'Can you work with my existing team?',
                a: 'Absolutely! We collaborate seamlessly with existing teams and can integrate with your current workflow.'
              }
            ].map((faq, index) => (
              <div key={index} className="glass-effect p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-2 text-cyan-400">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
