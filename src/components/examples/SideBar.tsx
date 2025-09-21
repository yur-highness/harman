import { useState } from 'react'
import { Sidebar } from '../Sidebar'

export default function SidebarExample() {
  const [currentPage, setCurrentPage] = useState('home')
  
  return (
    <div className="h-screen">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
    </div>
  )
}