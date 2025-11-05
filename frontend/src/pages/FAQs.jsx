import React, { useState } from "react";
import "./FAQs.css";

function FAQs() {
  const faqList = [
    {
      question: "What is the duration of each course?",
      answer: "Each course typically ranges from 2 to 6 months, depending on the subject and mode of learning."
    },
    {
      question: "Do you provide placement assistance?",
      answer: "Yes, we offer 100% placement support including mock interviews, resume building, and referrals."
    },
    {
      question: "Are the courses available online?",
      answer: "Yes! We offer Online, Offline, and Hybrid learning options for your flexibility."
    },
    {
      question: "Will I get a certificate after course completion?",
      answer: "Absolutely. Every student receives an industry-recognized certificate upon successful completion."
    },
    {
      question: "Can I attend a demo class before enrolling?",
      answer: "Yes, we provide a free demo class for each course. Just fill out the registration form to request one."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faqs-page">
      <h1>Frequently Asked Questions</h1>
      <div className="faq-list">
        {faqList.map((faq, index) => (
          <div
            key={index}
            className={`faq-item ${openIndex === index ? "open" : ""}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">{faq.question}</div>
            {openIndex === index && <div className="faq-answer">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQs;
