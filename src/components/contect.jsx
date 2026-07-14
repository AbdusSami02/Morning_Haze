import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact">
    <div className="min-h-screen bg-[#FFF8F0] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-2xl bg-white p-8 shadow-xl ring-1 ring-[#558467] sm:p-10 lg:p-12">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Get In Touch</h1>
          <p className="mt-4 text-lg text-gray-600">We'd love to hear from you. Send us a message!</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6 rounded-2xl bg-[#558467] p-8 text-white">
            <div>
              <h3 className="text-lg font-semibold">📍 Address</h3>
              <p className="mt-2 text-gray-300">123 Main Street<br />City, State 12345</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">📞 Phone</h3>
              <p className="mt-2 text-gray-300">+1 (555) 123-4567</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">✉️ Email</h3>
              <p className="mt-2 text-gray-300">contact@example.com</p>
            </div>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 shadow-sm outline-none transition focus:border-[#558467] focus:ring-2 focus:ring-[#558467]"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 shadow-sm outline-none transition focus:border-[#558467] focus:ring-2 focus:ring-[#558467]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Message subject"
                className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 shadow-sm outline-none transition focus:border-[#558467] focus:ring-2 focus:ring-[#558467]"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Your message..."
                rows="6"
                className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 shadow-sm outline-none transition focus:border-[#558467]focus:ring-2 focus:ring-blue-500/20"
              ></textarea>
            </div>

            <button type="submit" className="inline-flex items-center justify-center rounded-lg bg-[#558467] px-6 py-3 font-semibold text-white transition ">
              Send Message
            </button>
            {submitted && <p className="text-sm font-medium text-green-600">✓ Message sent successfully!</p>}
          </form>
        </div>
      </div>
    </div>
    </section>
  );
};

export default Contact;