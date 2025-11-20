import React, { useState } from "react";

const FeedbackForm = () => {
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (feedback.trim() === "") return;
    setSubmitted(true);
  };

  return (
    <div style={styles.container}>
      {!submitted ? (
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.heading}>Give Us Your Feedback</h2>

          <textarea
            style={styles.textarea}
            value={feedback}
            placeholder="Write your feedback here..."
            onChange={(e) => setFeedback(e.target.value)}
          />

          <button type="submit" style={styles.button}>
            Submit
          </button>
        </form>
      ) : (
        <h3 style={styles.thankyou}>Thank you for your feedback! 🎉</h3>
      )}
    </div>
  );
};

const styles = {
  container: {
    width: "100%",
    maxWidth: "500px",
    margin: "auto",
    marginTop: "40px",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#f7f7f7",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  heading: {
    textAlign: "center",
  },

  textarea: {
    width: "100%",
    height: "120px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    resize: "none",
  },

  button: {
    padding: "12px 20px",
    backgroundColor: "#007bff",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
  },

  thankyou: {
    textAlign: "center",
    fontSize: "20px",
    color: "green",
  },
};

export default FeedbackForm;
