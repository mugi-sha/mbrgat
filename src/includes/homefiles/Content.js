import React from "react";

// Fills the space between Header and Footer
function Content({ title, children }) {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-8 py-10">
      {title && (
        <h2 className="mb-4 text-3xl font-bold text-slate-900">{title}</h2>
      )}
      <div className="space-y-4 text-slate-600">{children}</div>
    </main>
  );
}

export default Content;