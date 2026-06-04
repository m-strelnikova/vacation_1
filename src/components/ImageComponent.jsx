import myPhoto from './../img/Tbilisi-views.jpg';

function ImageComponent() {
    return (
        <div>
            <p>A street in Tbilisi</p>
            <img src={myPhoto} alt="Tbilisi town views" width="400px" />
        </div>
    );
}
export default ImageComponent; 