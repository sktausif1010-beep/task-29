import "./App.css";
import useFetch from "./hooks/useFetch";

function App() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/photos?_limit=20"
  );
  //  The images i have directly used from the placehold.co website and paste direcly.
  const images = [
    "https://placehold.co/600x600/8BC34A/ffffff?text=600+x+600",
    "https://placehold.co/600x600/9C27B0/ffffff?text=600+x+600",
    "https://placehold.co/600x600/00E676/ffffff?text=600+x+600",
    "https://placehold.co/600x600/E91E63/ffffff?text=600+x+600",
    "https://placehold.co/600x600/F06292/ffffff?text=600+x+600",
    "https://placehold.co/600x600/1565C0/ffffff?text=600+x+600",
    "https://placehold.co/600x600/A5D6A7/ffffff?text=600+x+600",
    "https://placehold.co/600x600/6A1B9A/ffffff?text=600+x+600",
    "https://placehold.co/600x600/00BCD4/ffffff?text=600+x+600",
    "https://placehold.co/600x600/FFEB3B/ffffff?text=600+x+600",
    "https://placehold.co/600x600/FF5722/ffffff?text=600+x+600",
    "https://placehold.co/600x600/4CAF50/ffffff?text=600+x+600",
    "https://placehold.co/600x600/FF9800/ffffff?text=600+x+600"
  ];

  return (
    <div className="container">
      <h1>Photos</h1>

      {loading && <p className="message">Loading...</p>}
      {error && <p className="message">{error}</p>}
      <div className="photo-list">
        {data.map((photo, index) => (
          <div className="card" key={photo.id}>
            <img src={images[index % images.length]} alt={photo.title}/>
            <p>{photo.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;