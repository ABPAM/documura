function NavigationComponent() {
  return (
    <aside
      id="sidebar"
      className="hidden md:flex flex-col w-64 flex-shrink-0 border-r overflow-y-auto"
      style={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0" }}
    >
      <nav className="p-4 space-y-6">
        <div className="sidebar-category text-left">
          <h3
            className="text-xs font-semibold uppercase tracking-wider mb-2"
            style={{ color: "#94a3b8" }}
          >
            Getting Started
          </h3>
          <ul className="space-y-1">
            <li>
              <a
                href="#introduction"
                className="sidebar-item active block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-blue-100 text-indigo-600"
              >
                Introduction
              </a>
            </li>
            <li>
              <a
                href="#installation"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Installation
              </a>
            </li>
            <li>
              <a
                href="#quickstart"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Quick Start
              </a>
            </li>
          </ul>
        </div>
        <div className="sidebar-category text-left">
          <h3
            className="text-xs font-semibold uppercase tracking-wider mb-2"
            style={{ color: "#94a3b8" }}
          >
            Core Concepts
          </h3>
          <ul className="space-y-1">
            <li>
              <a
                href="#architecture"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Architecture
              </a>
            </li>
            <li>
              <a
                href="#configuration"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Configuration
              </a>
            </li>
            <li>
              <a
                href="#routing"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Routing
              </a>
            </li>
            <li>
              <a
                href="#middleware"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Middleware
              </a>
            </li>
          </ul>
        </div>
        <div className="sidebar-category text-left">
          <h3
            className="text-xs font-semibold uppercase tracking-wider mb-2"
            style={{ color: "#94a3b8" }}
          >
            Components
          </h3>
          <ul className="space-y-1">
            <li>
              <a
                href="#buttons"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Buttons
              </a>
            </li>
            <li>
              <a
                href="#forms"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Forms
              </a>
            </li>
            <li>
              <a
                href="#modals"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Modals
              </a>
            </li>
            <li>
              <a
                href="#tables"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Tables
              </a>
            </li>
          </ul>
        </div>
        <div className="sidebar-category text-left">
          <h3
            className="text-xs font-semibold uppercase tracking-wider mb-2"
            style={{ color: "#94a3b8" }}
          >
            API Reference
          </h3>
          <ul className="space-y-1">
            <li>
              <a
                href="#authentication"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Authentication
              </a>
            </li>
            <li>
              <a
                href="#endpoints"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Endpoints
              </a>
            </li>
            <li>
              <a
                href="#errors"
                className="sidebar-item block px-3 py-2 transition-all hover:pl-4 text-sm rounded-lg bg-transparent hover:bg-sky-50 text-gray-500"
              >
                Error Handling
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  );
}

export default NavigationComponent;
