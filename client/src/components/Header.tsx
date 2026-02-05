import React from "react";

const handleSearchFocus = (e: React.FocusEvent<HTMLInputElement>) => {
  e.currentTarget.style.borderColor = "#6366f1";
  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(99, 102, 241, 0.1)";
};

const handleSearchBlur = (e: React.FocusEvent<HTMLInputElement>) => {
  e.currentTarget.style.borderColor = "#e2e8f0";
  e.currentTarget.style.boxShadow = "none";
};

const handleLoginMouseOver = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.currentTarget.style.backgroundColor = "#4f46e5";
};

const handleLoginMouseOut = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.currentTarget.style.backgroundColor = "#6366f1";
};

function HeaderComponent() {
  return (
    <header
      id="header"
      className="flex-shrink-0 h-12 border-b border-blue-100 bg-white flex items-center justify-between px-4"
    >
      <div className="flex items-center gap-3">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: "#6366f1" }}
        >
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <span
          id="product-name"
          className="font-semibold text-sm"
          style={{ color: "#1e293b" }}
        >
          DevDocs
        </span>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{ backgroundColor: "#e0e7ff", color: "#4f46e5" }}
        >
          v2.0
        </span>
      </div>
      <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <svg
            className="absolute left-3 top-2 w-4 h-4"
            style={{ color: "#94a3b8" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search documentation..."
            className="w-full pl-10 pr-4 py-1.5 text-sm rounded-lg border focus:outline-none focus:ring-2 transition-all"
            style={{
              backgroundColor: "#f8fafc",
              borderColor: "#e2e8f0",
              color: "#334155",
            }}
            onFocus={handleSearchFocus}
            onBlur={handleSearchBlur}
          />
          <kbd
            className="absolute right-3 top-1.5 hidden sm:inline-flex items-center px-1.5 py-0.5 text-xs rounded"
            style={{ backgroundColor: "#e2e8f0", color: "#64748b" }}
          >
            Ctrl+K
          </kbd>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg transition-colors hover:opacity-80"
          style={{ color: "#64748b" }}
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </a>
        <button
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors"
          style={{ backgroundColor: "#6366f1", color: "#ffffff" }}
          onMouseOver={handleLoginMouseOver}
          onMouseOut={handleLoginMouseOut}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
            />
          </svg>
          <span className="hidden sm:inline">Login</span>
        </button>
      </div>
    </header>
  );
}

export default HeaderComponent;
