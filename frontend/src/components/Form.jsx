import React, { useState } from "react";

const Form = () => {
  const [url, setUrl] = useState("");
  const [emails, setEmails] = useState([]);

  const handleScrape = async () => {
    try {
      const res = await fetch("http://localhost:5000/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();

      // Safe fallback to [] if no emails
      setEmails(data.emails || []);
    } catch (error) {
      console.error("Error scraping:", error);
      setEmails([]); // reset to empty array on error
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <input
        type="text"
        placeholder="Enter website URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="border p-2 rounded w-80"
      />
      <button
        onClick={handleScrape}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Scrape Emails
      </button>

      <div className="mt-4">
        {emails.map((email, i) => (
          <p key={i}>{email}</p>
        ))}
      </div>
    </div>
  );
};

export default Form;
