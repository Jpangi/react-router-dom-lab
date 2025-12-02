import { useState } from "react";
import { useNavigate } from "react-router";

const MailboxForm = ({ addBox }) => {
  const [formData, setFormData] = useState({
    boxOwner: "",
    boxSize: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addBox(formData);
    navigate("/mailboxes");
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Owner Name:
        <input
          type="text"
          name="boxOwner"
          value={formData.boxOwner}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Box Size:
        <select
          name="boxSize"
          value={formData.boxSize}
          onChange={handleChange}
        >
          <option>Small</option>
          <option>Medium</option>
          <option>Large</option>
        </select>
      </label>

      <button type="submit">Create Mailbox</button>
    </form>
  );
};

export default MailboxForm;
