import Cartes from "./Cartes";
import "./CardContainer.css";
function CardContainer({ cartes }) {
  return (
    <>
      <div className="div_CardContainer">
        {cartes.map((valeur) => (
          <Cartes image={valeur.image} titre={valeur.titre} />
        ))}
      </div>
    </>
  );
}
export default CardContainer;
