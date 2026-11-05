import React from "react";

function Footer() {
  return (
    <footer className="flex-none border-t border-slate-800 bg-slate-900 px-8 py-4 text-center text-sm text-slate-400">
      © {new Date().getFullYear()} My React App. All rights reserved.
    </footer>
  );
}

export default Footer;