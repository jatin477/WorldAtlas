
import React from "react";

const Contact = () => {
  const handleFormSubmit = (event) => {
    event.preventDefault(); // page reload stop
    const formData = new FormData(event.target); // target = form element
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData); // { username: "...", email: "...", message: "..." }
  };

  return (
    <section className="section-contact">
      <h2 className="container-title">Contact Us</h2>

      <div className="contact-wrapper container">
        <form onSubmit={handleFormSubmit}>
          <input
            type="text"
            className="form-control"
            required
            autoComplete="off"
            placeholder="Enter your name"
            name="username"
          />

          <input
            type="text"
            className="form-control"
            required
            autoComplete="off"
            placeholder="Enter your email"
            name="email"
          />

          <textarea
            className="form-control"
            rows="10"
            required
            autoComplete="off"
            placeholder="Enter your message"
            name="message"
          ></textarea>

          <button type="submit" name="send">
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
