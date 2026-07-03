import { getProducts } from "../models/product.js";


export const getAllProducts = async (req, res) => {
    const products = await getProducts();
    res.json(products);
};