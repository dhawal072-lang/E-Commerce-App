
import { UserRound, Heart, ShoppingCart, Menu } from 'lucide-react'
import SearchBar from './SearchBar'
import './Navbar.css'

function Navbar() {
  return (
    <header className="main-navbar">
      <a href="/" className="brand-logo">
        <span className="brand-symbol">♧</span>
        <span>Style<span>Verse</span></span>
      </a>

      <nav className="desktop-navigation" aria-label="Main navigation">
        <a href="/men">Men</a>
        <a href="/women">Women</a>
        <a href="/kids">Kids</a>
        <a href="/accessories">Accessories</a>
        <a href="/brands">Brands</a>
        <a href="/new-arrivals">New In</a>
        <a href="/sale" className="sale-link">Sale</a>
      </nav>

      <SearchBar />

      <div className="navbar-actions">
        <a href="/account" aria-label="My account">
          <UserRound />
        </a>
        <a href="/wishlist" aria-label="Wishlist">
          <Heart />
        </a>
        <a href="/cart" aria-label="Shopping cart">
          <ShoppingCart />
        </a>
      </div>

      <button className="mobile-menu" aria-label="Open menu">
        <Menu />
      </button>
    </header>
  )
}

export default Navbar
