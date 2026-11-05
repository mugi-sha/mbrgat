import React from "react";
import Header from "./homefiles/Header";
import Content from "./homefiles/Content";
import Footer from "./homefiles/Footer";
import Sidebar from "./homefiles/Sidebar";

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send the form data
  };

  return (
    <>
      <Header />
      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar />
        <Content title="Contact Us">
          <form onSubmit={handleSubmit} className="max-w-md space-y-4">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium">
                Name
              </label>
              <input id="name" type="text" className={inputClass} />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">
                Email
              </label>
              <input id="email" type="email" className={inputClass} />
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium">
                Message
              </label>
              <textarea id="message" rows="4" className={inputClass} />
            </div>
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-5 py-2 font-medium text-white transition-colors hover:bg-blue-700"
            >
              Send message
            </button>
          </form>
        </Content>
      </div>
      <Footer />
    </>
  );
}

export default Contact;