import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Message sent successfully!')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2
          className="text-3xl font-bold text-green-700 text-center mb-6"
          data-aos="fade-up"
        >
          Contact Us
        </h2>
        <p
          className="text-gray-600 text-center mb-12"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Have questions or want to get involved? Send us a message below.
        </p>
        <form
          onSubmit={handleSubmit}
          className="bg-green-50 p-8 rounded-lg shadow-md space-y-6"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <div>
            <label className="block text-gray-700 font-medium mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Message</label>
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-md text-lg font-medium hover:from-green-600 hover:to-emerald-700 transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
