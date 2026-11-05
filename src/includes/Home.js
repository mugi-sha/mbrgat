import React, { useState } from "react";
import Header from "./homefiles/Header";
import Content from "./homefiles/Content";
import Footer from "./homefiles/Footer";
import Sidebar from "./homefiles/Sidebar";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar />
        <Content title="Home">
          <p>Welcome to My React App.</p>
          <p>Use the navigation above to explore the About and Contact pages.</p>

          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-slate-900">
              Counter
            </h3>
            <p className="mb-6 text-center text-5xl font-bold text-blue-600">
              {count}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setCount((prev) => prev + 1)}
                className="rounded-md bg-blue-600 px-5 py-2 font-medium text-white transition-colors hover:bg-blue-700"
              >
                Increment
              </button>
              <button
                type="button"
                onClick={() => setCount((prev) => prev - 1)}
                className="rounded-md bg-slate-800 px-5 py-2 font-medium text-white transition-colors hover:bg-slate-900"
              >
                Decrement
              </button>
              <button
                type="button"
                onClick={() => setCount(0)}
                className="rounded-md border border-slate-300 bg-white px-5 py-2 font-medium text-slate-700 transition-colors hover:bg-slate-100"
              >
                Reset
              </button>
            </div>
          </div>
        </Content>
      </div>
      <Footer />
    </>
  );
}

export default Home;
