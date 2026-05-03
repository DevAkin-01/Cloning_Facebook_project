import { MdStorefront, MdNotifications, MdInbox, MdPerson, MdShoppingBag, MdSell, MdAdd, MdLocationOn } from "react-icons/md";
import '../Components/Css/Marketplace.css'
const Marketplace = () => {
  const items = [
    {
      id: 1,
      image:"https://images-cdn.ubuy.com.sa/64c4a6c86751b005950567d9-apple-iphone-x-64gb-unlocked-gsm-phone.jpg",
      price: "FREE",
      name: "Phones",
      location: "Lagos, Nigeria"
    },
    {
      id: 2,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIX_x9z7DxD9D5ibNRg7FIzyGKzlBWR3jnkA&s",
      price: "NGN2,500,000",
      name: "2018 Suzuki korope/mini bus",
      location: "Lagos, Nigeria"
    },
    {
      id: 3,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKwvi0koMc_EEYOFK7VHecK2xhGsb7IEkFlw&s",
      price: "NGN280,000",
      name: "Hp Envy 17 Core i7 Touchscreen",
      location: "Lagos, Nigeria"
    }
  ];

  return (
    <div className="container">
      <div className="sidebar">
        <h2 className="title">Marketplace</h2>
        <div className="search-box">Search Marketplace</div>
        
        <div className="item active"><MdStorefront className="icon" /><span>Browse all</span></div>
        <div className="item"><MdNotifications className="icon" /><span>Notifications</span></div>
        <div className="item"><MdInbox className="icon" /><span>Inbox</span></div>
        <div className="item"><MdPerson className="icon" /><span>Buying</span></div>
        <div className="item"><MdSell className="icon" /><span>Selling</span></div>
        
        <button className="create-btn"><MdAdd /> Create new listing</button>
        
        <div className="divider"></div>
        
        <div className="location-box">
          <p className="bold">Location</p>
          <p className="blue"><MdLocationOn /> Lagos, Nigeria · Within 65 km</p>
        </div>
      </div>

      <div className="big-page">
        <div className="header">
          <h3>Today's picks</h3>
          <p className="blue"><MdLocationOn /> Lagos · 65 km</p>
        </div>

        <div className="grid">
          {items.map((product) => (
            <div className="card" key={product.id}>
              <div className="img-holder">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="info">
                <p className="price">{product.price}</p>
                <p className="product-name">{product.name}</p>
                <p className="loc-text">{product.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marketplace;