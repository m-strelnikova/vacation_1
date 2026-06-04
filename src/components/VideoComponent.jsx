import myVideo from "./../img/VID20251030172402.mp4"

function VideoComponent() {
    return (
        <div>
            <p>The botanical garden</p>
            <video width="300" controls>
                <source src={myVideo} type="video/mp4" />
            </video>

        </div>
    );
}

export default VideoComponent; 