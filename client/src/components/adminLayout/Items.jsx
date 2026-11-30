import React, { useEffect, useState } from "react";
import {
  Row,
  Col,
  Form,
  Table,
  Button,
  Container,
  Alert,
} from "react-bootstrap";
import axios from "axios";
import { MdEdit, MdDelete } from "react-icons/md";

const API_URL =
  "https://event-management-9dw872lwy-mahasaraswati1.vercel.app";

const Items = () => {
  const [items, setItems] = useState([]);

  const [itemData, setItemData] = useState({
    itemName: "",
    quantity: "",
    description: "",
    category: "",
    itemImage: null,
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [itemId, setItemId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // =========================
  // FETCH ITEMS
  // =========================
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setError("");

      const response = await axios.get(`${API_URL}/item`);

      setItems(response.data.items || []);

      console.log("Items:", response.data);
    } catch (error) {
      console.error("Error fetching items:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load items."
      );
    }
  };

  // =========================
  // HANDLE INPUT CHANGE
  // =========================
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "itemImage") {
      setItemData({
        ...itemData,
        itemImage: files && files.length > 0 ? files[0] : null,
      });
    } else {
      setItemData({
        ...itemData,
        [name]: value,
      });
    }
  };

  // =========================
  // RESET FORM
  // =========================
  const resetForm = () => {
    setItemData({
      itemName: "",
      quantity: "",
      description: "",
      category: "",
      itemImage: null,
    });

    setIsEditMode(false);
    setItemId(null);
  };

  // =========================
  // ADD / UPDATE ITEM
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setMessage("");
      setError("");

      const formData = new FormData();

      formData.append("itemName", itemData.itemName);
      formData.append("quantity", itemData.quantity);
      formData.append("description", itemData.description);
      formData.append("category", itemData.category);

      // Add image only if selected
      if (itemData.itemImage) {
        formData.append("itemImage", itemData.itemImage);
      }

      let response;

      if (isEditMode) {
        response = await axios.put(
          `${API_URL}/item/${itemId}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
      } else {
        response = await axios.post(
          `${API_URL}/item`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
      }

      if (response.status === 200 || response.status === 201) {
        setMessage(
          isEditMode
            ? "Item updated successfully."
            : "Item added successfully."
        );

        resetForm();
        fetchItems();
      }
    } catch (error) {
      console.error("Error saving item:", error);

      setError(
        error.response?.data?.message ||
          "Failed to save item."
      );
    }
  };

  // =========================
  // EDIT ITEM
  // =========================
  const handleEdit = (item) => {
    let categoryValue = "";

    if (item.category) {
      if (typeof item.category === "object") {
        categoryValue =
          item.category._id ||
          item.category.name ||
          "";
      } else {
        categoryValue = item.category;
      }
    }

    setItemData({
      itemName: item.itemName || "",
      quantity: item.quantity || "",
      description: item.description || "",
      category: categoryValue,
      itemImage: null,
    });

    setItemId(item._id);
    setIsEditMode(true);

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // DELETE ITEM
  // =========================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Do you really want to delete this item?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setMessage("");
      setError("");

      const response = await axios.delete(
        `${API_URL}/item/${id}`
      );

      setItems((prevItems) =>
        prevItems.filter((item) => item._id !== id)
      );

      setMessage(
        response.data?.message ||
          "Item deleted successfully."
      );
    } catch (error) {
      console.error("Error deleting item:", error);

      setError(
        error.response?.data?.message ||
          "Failed to delete item."
      );
    }
  };

  // =========================
  // CATEGORY DISPLAY
  // =========================
  const getCategoryName = (category) => {
    if (!category) {
      return "";
    }

    if (typeof category === "object") {
      return category.name || category.categoryName || "";
    }

    return category;
  };

  // =========================
  // IMAGE URL
  // =========================
  const getImageUrl = (image) => {
    if (!image) {
      return null;
    }

    // If backend already returns a complete URL
    if (
      image.startsWith("http://") ||
      image.startsWith("https://")
    ) {
      return image;
    }

    return `${API_URL}/uploads/${image}`;
  };

  return (
    <Container className="mt-5 mb-5">

      {/* =========================
          PAGE TITLE
      ========================= */}
      <h2 className="mb-4">
        {isEditMode ? "Edit Item" : "Add Item"}
      </h2>

      {/* =========================
          SUCCESS MESSAGE
      ========================= */}
      {message && (
        <Alert
          variant="success"
          dismissible
          onClose={() => setMessage("")}
        >
          {message}
        </Alert>
      )}

      {/* =========================
          ERROR MESSAGE
      ========================= */}
      {error && (
        <Alert
          variant="danger"
          dismissible
          onClose={() => setError("")}
        >
          {error}
        </Alert>
      )}

      {/* =========================
          ITEM FORM
      ========================= */}
      <Form onSubmit={handleSubmit}>

        {/* ITEM NAME + QUANTITY */}
        <Row>
          <Col sm={6}>
            <Form.Group className="mb-3">
              <Form.Label>
                Item Name
              </Form.Label>

              <Form.Control
                type="text"
                name="itemName"
                value={itemData.itemName}
                onChange={handleChange}
                placeholder="Enter item name"
                required
              />
            </Form.Group>
          </Col>

          <Col sm={6}>
            <Form.Group className="mb-3">
              <Form.Label>
                Quantity
              </Form.Label>

              <Form.Control
                type="number"
                name="quantity"
                value={itemData.quantity}
                onChange={handleChange}
                placeholder="Enter quantity"
                min="1"
                required
              />
            </Form.Group>
          </Col>
        </Row>

        {/* CATEGORY + IMAGE */}
        <Row>
          <Col sm={6}>
            <Form.Group className="mb-3">
              <Form.Label>
                Category
              </Form.Label>

              <Form.Control
                type="text"
                name="category"
                value={itemData.category}
                onChange={handleChange}
                placeholder="Enter category name"
                required
              />
            </Form.Group>
          </Col>

          <Col sm={6}>
            <Form.Group className="mb-3">
              <Form.Label>
                Image
              </Form.Label>

              <Form.Control
                type="file"
                name="itemImage"
                onChange={handleChange}
                accept="image/*"
              />
            </Form.Group>
          </Col>
        </Row>

        {/* DESCRIPTION */}
        <Form.Group className="mb-3">
          <Form.Label>
            Description
          </Form.Label>

          <Form.Control
            as="textarea"
            name="description"
            value={itemData.description}
            onChange={handleChange}
            rows={3}
            placeholder="Enter item description"
          />
        </Form.Group>

        {/* BUTTONS */}
        <Button
          className="mt-2 me-2"
          variant={
            isEditMode ? "warning" : "primary"
          }
          type="submit"
        >
          {isEditMode
            ? "Update Item"
            : "Add Item"}
        </Button>

        {isEditMode && (
          <Button
            className="mt-2"
            variant="secondary"
            type="button"
            onClick={resetForm}
          >
            Cancel
          </Button>
        )}
      </Form>

      {/* =========================
          ITEM LIST
      ========================= */}
      <h3 className="mt-5 mb-3">
        Item List
      </h3>

      <Table
        striped
        bordered
        hover
        responsive
      >
        <thead>
          <tr>
            <th>Item Name</th>
            <th>Quantity</th>
            <th>Category</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.length > 0 ? (
            items.map((item) => (
              <tr key={item._id}>

                {/* ITEM NAME */}
                <td>
                  {item.itemName}
                </td>

                {/* QUANTITY */}
                <td>
                  {item.quantity}
                </td>

                {/* CATEGORY */}
                <td>
                  {getCategoryName(
                    item.category
                  )}
                </td>

                {/* IMAGE */}
                <td>
                  {item.itemImage ? (
                    <img
                      src={getImageUrl(
                        item.itemImage
                      )}
                      alt={
                        item.itemName ||
                        "Item"
                      }
                      width="50"
                      height="50"
                      style={{
                        objectFit: "cover",
                        borderRadius: "5px",
                      }}
                    />
                  ) : (
                    <span>
                      No Image
                    </span>
                  )}
                </td>

                {/* ACTIONS */}
                <td>

                  {/* EDIT */}
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() =>
                      handleEdit(item)
                    }
                  >
                    <MdEdit />
                  </Button>

                  {/* DELETE */}
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() =>
                      handleDelete(
                        item._id
                      )
                    }
                  >
                    <MdDelete />
                  </Button>

                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="5"
                className="text-center"
              >
                No items found.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
};

export default Items;
