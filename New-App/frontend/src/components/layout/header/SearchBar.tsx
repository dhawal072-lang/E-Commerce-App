
import { Search } from 'lucide-react'
import './SearchBar.css'

function SearchBar() {
  return (
    <form className="search-bar" role="search" onSubmit={(event) => event.preventDefault()}>
      <input
        type="search"
        placeholder="Search for products, brands and more..."
        aria-label="Search products"
      />
      <button type="submit" aria-label="Search">
        <Search size={21} />
      </button>
    </form>
  )
}

export default SearchBar
