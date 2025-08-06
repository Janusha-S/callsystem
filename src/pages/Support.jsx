import React from 'react';

const Support = () => {
  return (
    <div className="bg-gray-50 min-h-screen px-6 py-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Support Center</h1>
        <p className="text-gray-600 mb-10">
          We're here to help! Explore our FAQs, contact our team, or open a support ticket.
        </p>

        {/* Section: FAQs */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <details className="bg-white p-4 rounded shadow">
              <summary className="cursor-pointer font-medium text-lg">How do I request a product rental?</summary>
              <p className="mt-2 text-gray-600">You can visit our <a href="/services" className="text-blue-500 underline">Services</a> page and fill out the rental form or contact us directly.</p>
            </details>
            <details className="bg-white p-4 rounded shadow">
              <summary className="cursor-pointer font-medium text-lg">What are your support hours?</summary>
              <p className="mt-2 text-gray-600">We’re available Monday to Friday, 9:00 AM – 6:00 PM (GMT+5:30).</p>
            </details>
            <details className="bg-white p-4 rounded shadow">
              <summary className="cursor-pointer font-medium text-lg">How do I get remote IT support?</summary>
              <p className="mt-2 text-gray-600">Download <a href="https://anydesk.com/en/downloads" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">AnyDesk</a> or <a href="https://www.teamviewer.com/en/download/windows/" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">TeamViewer</a> and share your ID with our technician.</p>
            </details>
          </div>
        </div>

        {/* Section: Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-semibold text-lg mb-2">Phone Support</h3>
            <p className="text-gray-600">+94 77 439 0238</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-semibold text-lg mb-2">Email Us</h3>
            <p className="text-gray-600">support@itslanka.lk</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-semibold text-lg mb-2">Visit Us</h3>
            <p className="text-gray-600">No. 123, Colombo Road, Jaffna, Sri Lanka</p>
          </div>
        </div>

        {/* Section: Support Ticket Form */}
        <div className="bg-white p-6 rounded shadow mb-12">
          <h2 className="text-2xl font-semibold mb-4">Submit a Support Ticket</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-1">Full Name</label>
              <input type="text" className="w-full px-4 py-2 border rounded" required />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input type="email" className="w-full px-4 py-2 border rounded" required />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Issue Type</label>
              <select className="w-full px-4 py-2 border rounded">
                <option>Technical Issue</option>
                <option>Billing</option>
                <option>Rental Inquiry</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Message</label>
              <textarea className="w-full px-4 py-2 border rounded h-32" required></textarea>
            </div>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
              Submit Ticket
            </button>
          </form>
        </div>

        {/* Section: Remote Support */}
        <div className="bg-gray-100 p-6 rounded">
          <h2 className="text-xl font-semibold mb-2">Remote Support</h2>
          <p className="text-gray-600 mb-2">Need help with a technical issue? Share your AnyDesk or TeamViewer ID with us:</p>
          <ul className="list-disc pl-6 text-blue-600 space-y-1">
            <li><a href="https://anydesk.com/en/downloads" target="_blank" rel="noopener noreferrer">Download AnyDesk</a></li>
            <li><a href="https://www.teamviewer.com/en/download/windows/" target="_blank" rel="noopener noreferrer">Download TeamViewer</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Support;
