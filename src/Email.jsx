import "./Email.css";
function Email() {
  return (
    <>
      <div className=" div_email">
        <label for="email">
          <h3> News Letter:</h3>
          Entrer votre email:
          <input type="email" id="email" placeholder="email" />
        </label>
      </div>
    </>
  );
}
export default Email;
