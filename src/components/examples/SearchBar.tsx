import { SearchBar } from '../SearchBar'

export default function SearchBarExample() {
  const handleSearch = (query: string) => {
    console.log('Searching for:', query)
  }

  return (
    <div className="p-8">
      <SearchBar onSearch={handleSearch} />
    </div>
  )
}