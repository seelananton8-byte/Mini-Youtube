import { useState } from "react";
import SearchBar from "./SearchBar";
import VideoList from "./VideoList";
import axios from "axios";
import VideoDetails from "./VideoDetails";

function App() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const KEY = "AIzaSyBJE6ydUPzS9U8nnOEcU1XoUVldV-yUvZ8";

  const onSearch = async (searchTerm) => {
    const res = await axios.get("https://www.googleapis.com/youtube/v3/search", {
      params: {
        q: searchTerm,
        part: "snippet",
        maxResults: 5,
        key:KEY,
      },
    });

    setVideos(res.data.items);
    setSelectedVideo(res.data.items[0]); 
  };

  return (
    <div className="ui container" style={{ marginTop: "20px" }}>
      <SearchBar onFormSubmit={onSearch} />

      <div className="ui grid">
        <div className="ui row">
          
          <div className="eleven wide column">
            <VideoDetails video={selectedVideo} />
          </div>

          <div className="five wide column">
            <VideoList videos={videos} onVideoSelect={setSelectedVideo} />
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
