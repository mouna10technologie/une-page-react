import Logos from "./Logos";
import Email from "./Email";
import "./Footer.css";
function Footer() {
  return (
    <>
      <footer>
        <div className="div_footer">
          <Logos />

          <Email />
        </div>
      </footer>
    </>
  );
}
export default Footer;
