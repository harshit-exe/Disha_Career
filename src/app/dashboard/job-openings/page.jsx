import JobListings from '@/components/job-opening/job-listings'
import React from 'react'
import "./style.css"
const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141629] to-[#1e2139] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#B482FF]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#926AE4]/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#B482FF]/3 rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10">
        <JobListings/>
      </div>
    </div>
  )
}

export default page
