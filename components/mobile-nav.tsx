"use client"

import type React from "react"
import { go } from "some-routing-library" // Hypothetical routing library

const MobileNav: React.FC = () => {
  return (
    <nav className="mobile-nav">
      <div className="quick-service-links">
        <button className="text-left text-sm hover:underline" onClick={() => go("#svc-cleaning-and-maintenance")}>
          Cleaning and Maintenance
        </button>
        <button className="text-left text-sm hover:underline" onClick={() => go("#svc-transport-and-travel")}>
          Transport and Travel
        </button>
      </div>
      {/* rest of code here */}
    </nav>
  )
}

export default MobileNav
