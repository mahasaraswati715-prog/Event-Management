import express from "express";
import {
  createItem,
  deleteItem,
  getItemById,
  getItems,
  updateItem,
} from "../controllers/ItemController.js";
import upload from "../middlewares/upload.js";

const itemRoutes = express.Router();

itemRoutes.post("/", upload.single("itemImage"), createItem);
itemRoutes.get("/", getItems);
itemRoutes.get("/:id", getItemById);
itemRoutes.put("/:id", upload.single("itemImage"), updateItem);
itemRoutes.delete("/:id", deleteItem);

export default itemRoutes;