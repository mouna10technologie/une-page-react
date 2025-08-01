import "./Cartes.css";
function Cartes({ image, titre }) {
  return (
    <>
      <div className="div_carte">
        <img
          className="image_carte"
          src={image}
          alt="image"
          width="250px"
          height="250px"
        />
        <h3> {titre}</h3>
      </div>
    </>
  );
}
export default Cartes;
