import { useEffect, useState } from "react";
import api from "../../api/api";

function ContactMessages() {

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const [replyText, setReplyText] = useState({});

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {

    try {

      const res = await api.get(
        "/contact-messages/all/"
      );

      setMessages(res.data);

    } catch (error) {

      console.log(
        "Error fetching contact messages:",
        error
      );

    } finally {

      setLoading(false);
    }
  };

  const sendReply = async (id) => {

    try {

      if (!replyText[id]?.trim()) {

        alert("Please enter reply message");

        return;
      }

      await api.patch(
        `/contact-messages/${id}/reply/`,
        {
          admin_reply: replyText[id],
        }
      );

      alert("Reply sent successfully");

      fetchMessages();

    } catch (error) {

      console.log(error);

      alert("Failed to send reply");
    }
  };

  const deleteMessage = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await api.delete(
        `/contact-messages/${id}/`
      );

      alert("Message deleted successfully");

      fetchMessages();

    } catch (error) {

      console.log(error);

      alert("Failed to delete message");
    }
  };

  if (loading) {

    return (
      <h2>
        Loading contact messages...
      </h2>
    );
  }

  return (

    <div style={{ padding: "20px" }}>

      <h2 style={{ marginBottom: "20px" }}>
        Admin Contact Messages
      </h2>

      {messages.length > 0 ? (

        messages.map((item) => (

          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              marginBottom: "20px",
              background: "#fff",
            }}
          >

            <h3>
              {item.subject || "No Subject"}
            </h3>

            <p>
              <strong>Name:</strong>{" "}
              {item.name}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {item.email}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {item.phone}
            </p>

            <p>
              <strong>Message:</strong>{" "}
              {item.message || "No message"}
            </p>

            <p>
              <strong>Submitted:</strong>{" "}
              {new Date(
                item.created_at
              ).toLocaleString()}
            </p>

            {item.admin_reply && (

              <div
                style={{
                  marginTop: "15px",
                  padding: "12px",
                  background: "#f3f4f6",
                  borderRadius: "8px",
                }}
              >

                <strong>
                  Admin Reply:
                </strong>

                <p style={{ marginTop: "8px" }}>
                  {item.admin_reply}
                </p>

                {item.replied_at && (

                  <small>
                    Replied on:{" "}
                    {new Date(
                      item.replied_at
                    ).toLocaleString()}
                  </small>
                )}

              </div>
            )}

            <div style={{ marginTop: "15px" }}>

              <textarea
                rows="4"
                placeholder="Write reply..."
                value={
                  replyText[item.id] || ""
                }
                onChange={(e) =>
                  setReplyText({
                    ...replyText,
                    [item.id]: e.target.value,
                  })
                }
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                }}
              />

              <button
                onClick={() =>
                  sendReply(item.id)
                }
                style={{
                  marginTop: "10px",
                  marginRight: "10px",
                  padding: "10px 18px",
                  border: "none",
                  borderRadius: "6px",
                  background: "#16a34a",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Send Reply
              </button>

              <button
                onClick={() =>
                  deleteMessage(item.id)
                }
                style={{
                  marginTop: "10px",
                  padding: "10px 18px",
                  border: "none",
                  borderRadius: "6px",
                  background: "#dc2626",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Delete Message
              </button>

            </div>

          </div>
        ))

      ) : (

        <h3>
          No contact messages found
        </h3>

      )}

    </div>
  );
}

export default ContactMessages;