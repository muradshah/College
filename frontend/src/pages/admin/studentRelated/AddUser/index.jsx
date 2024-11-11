import { Box, Button } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";

export const AddUser = ({ setMessage, setShowPopup }) => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });
  const [viewRoles, setViewRoles] = useState([]);
  const [loading, setLoading] = useState(false);

  const Add = async () => {
    if (!data.name) {
      setMessage("Name is required");
      return;
    } else if (!data.email) {
      setMessage("Email is required");
      return;
    } else if (!data.password) {
      setMessage("Password is required");
      return;
    } else if (!data.role) {
      setMessage("Role is required");
      return;
    }

    setLoading(true);
    try {
      const result = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/userCreate`,
        data,
        { headers: { "Content-Type": "application/json" } }
      );
      if (result.data) {
        setLoading(false);
        setShowPopup(true);
        setMessage("Done Successfully");
        sessionStorage.setItem("loader", !sessionStorage.getItem("loader"));
        setData({ name: "", email: "", password: "", role: "" });
      }
    } catch (error) {
      setLoading(false);
      setShowPopup(true);
      setMessage(error?.response?.data?.error || "An error occurred");
    }
  };

  const ViewRoles = async () => {
    try {
      const result = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/allRoles`,
        { headers: { "Content-Type": "application/json" } }
      );
      if (result.data) {
        setViewRoles(result.data);
        setData((prev) => ({
          ...prev,
          role: result.data[0]?._id || "",
        }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    ViewRoles();
  }, []);

  return (
    <div>
      <Box display="flex" flexDirection="column" gap={2} p={2}>
        <h2>Add User</h2>

        {/* Name Input */}
        <Box width="50%">
          <label>Name *</label>
          <input
            className="registerInput"
            type="text"
            placeholder="Enter Name"
            value={data.name}
            onChange={(e) =>
              setData((prev) => ({ ...prev, name: e.target.value }))
            }
            required
          />
        </Box>

        {/* Email Input */}
        <Box width="50%">
          <label>Email *</label>
          <input
            className="registerInput"
            type="email"
            placeholder="Enter Email"
            value={data.email}
            onChange={(e) =>
              setData((prev) => ({ ...prev, email: e.target.value }))
            }
            required
          />
        </Box>

        <Box width="50%">
          <label>Password *</label>
          <input
            className="registerInput"
            type="password"
            placeholder="Enter Password"
            value={data.password}
            onChange={(e) =>
              setData((prev) => ({ ...prev, password: e.target.value }))
            }
            required
          />
        </Box>

        <Box width="50%">
          <label>Role *</label>
          <select
            className="registerInput"
            value={data.role}
            onChange={(event) =>
              setData((prev) => ({ ...prev, role: event.target.value }))
            }
            required
          >
            <option disabled>Select Role</option>
            {viewRoles.map((val) => (
              <option key={val._id} value={val._id}>
                {val.role}
              </option>
            ))}
          </select>
        </Box>

        {/* Add Button */}
        <Button
          variant="contained"
          onClick={Add}
          sx={{ mt: 2, width: "20%", justifyContent: "center" }}
        >
          {loading ? "Loading..." : "Add"}
        </Button>
      </Box>
    </div>
  );
};
