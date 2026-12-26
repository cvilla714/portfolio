import React, { useState } from "react";
import emailjs from "emailjs-com";
import { useForm } from "react-hook-form";

const Contact = () => {
  const [SuccessMessage, setSuccessMessage] = useState("");
  const [sendError, setSendError] = useState(false);
  const [sending, setSending] = useState(false);

  const { register, handleSubmit, errors } = useForm();

  const email = "cosmelvg@gmail.com";
  const serviceID = "service_di6bqzs";
  const templateID = "template_jkssitf";
  const userID = "user_Q8mEyJ8twBkZBWtvxm1eV";

  const onSubmit = (data, event) => {
    setSending(true);
    setSuccessMessage("");
    setSendError(false);
    emailjs
      .send(
        serviceID,
        templateID,
        {
          name: data.name,
          phone: data.phone,
          email: data.email,
          subject: data.subject,
          description: data.description,
        },
        userID
      )
      .then(() => {
        setSuccessMessage("Message sent! I'll contact you as soon as possible.");
        event.target.reset();
      })
      .catch(() => setSendError(true))
      .finally(() => setSending(false));
  };

  return (
    <div id="contact" className="contacts">
      <div className="text-center">
        <h1>contact me</h1>
        <p>
          Email me at <a href={`mailto:${email}`}>{email}</a> or fill out the form, and I'll contact you as soon as possible.
        </p>
      </div>
      <div className="container">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="row">
            <div className="col-md-6 col-xs-12">
              {/* NAME INPUT */}
              <div className="text-center">
                <input
                  id="name"
                  aria-label="Name"
                  type="text"
                  className="form-control"
                  placeholder="Name"
                  name="name"
                  ref={register({
                    required: "Please enter your name",
                    maxLength: {
                      value: 100,
                      message: "Please enter a name with 100 characters or fewer",
                    },
                  })}
                />
                <div className="line"></div>
              </div>
              <span className="error-message">{errors.name && errors.name.message}</span>
              {/* PHONE INPUT */}
              <div className="text-center">
                <input
                  id="phone"
                  aria-label="Phone number"
                  type="tel"
                  className="form-control"
                  placeholder="Phone Number (optional)"
                  name="phone"
                  ref={register}
                />
                <div className="line"></div>
              </div>
              {/* EMAIL INPUT */}
              <div className="text-center">
                <input
                  id="email"
                  aria-label="Email"
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  name="email"
                  ref={register({
                    required: "Please enter your email address",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid Email",
                    },
                  })}
                />
                <div className="line"></div>
              </div>
              <span className="error-message">{errors.email && errors.email.message}</span>
              {/* SUBJECT INPUT */}
              <div className="text-center">
                <input
                  id="subject"
                  aria-label="Subject"
                  type="text"
                  className="form-control"
                  placeholder="Subject"
                  name="subject"
                  ref={register({
                    required: "Please enter a subject",
                  })}
                />
                <div className="line"></div>
              </div>
              <span className="error-message">{errors.subject && errors.subject.message}</span>
            </div>
            <div className="col-md-6 col-xs-12">
              {/* DESCRIPTION INPUT */}
              <div className="text-center">
                <textarea
                  id="description"
                  aria-label="Message"
                  type="text"
                  className="form-control"
                  placeholder="Your message"
                  name="description"
                  ref={register({
                    required: "Please write a message",
                  })}
                ></textarea>
                <div className="line"></div>
              </div>
              <span className="error-message">{errors.description && errors.description.message}</span>
              <button className="btn-main-offer contact-btn" type="submit" disabled={sending}>
                {sending ? "Sending..." : "Send message"}
              </button>
              <p className="form-status" role="status">
                <span className="success-message">{SuccessMessage}</span>
                {sendError && (
                  <span className="error-message">
                    Your message could not be sent. Please email me at <a href={`mailto:${email}`}>{email}</a>.
                  </span>
                )}
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
