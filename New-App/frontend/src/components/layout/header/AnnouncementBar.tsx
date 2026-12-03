
import './AnnouncementBar.css'

function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="announcement-left">
        <span>♧</span>
        <span>Free Shipping on orders above ₹999</span>
      </div>

      <div className="announcement-center">
        Modern Fashion for a Modern You
      </div>

      <div className="announcement-right">
        <a href="/track-order">Track Order</a>
        <span className="announcement-divider">|</span>
        <a href="/support">Help &amp; Support</a>
      </div>
    </div>
  )
}

export default AnnouncementBar
