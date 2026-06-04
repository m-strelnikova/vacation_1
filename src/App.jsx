import './App.css'
import ImageComponent from "./components/ImageComponent"
import VideoComponent from './components/VideoComponent';
import ParagraphsComponent from './components/ParagraphsComponent'
import ListsComponent from './components/ListsComponent';

function App() {
  return (
    <div>
      <h1>My vacation in <span>Tbilisi, Georgia</span></h1>
      <div class="images-video-container">
        <ImageComponent />
        <VideoComponent />
      </div>

      <ParagraphsComponent />

      <ListsComponent /> 
    </div>
  )
}

export default App;
