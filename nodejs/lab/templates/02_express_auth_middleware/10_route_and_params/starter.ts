// starter.ts
import express from 'express';
import type { Router } from 'express';

export type Product = { id: number; name: string; category: string; price: number };

/**
 * Creates an Express router for products.
 */
export function createProductRouter(products: Product[]): Router {
  const router = express.Router();

  // TODO:
  // 1. GET / with category and maxPrice query filtering
  //    (note: req.query values are typed string | string[] | ... — narrow them!)
  // 2. GET /:id with validation and 404 / 400 handling

  return router;
}
