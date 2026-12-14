// solution.ts
import express from 'express';
import type { Router } from 'express';

export type Product = { id: number; name: string; category: string; price: number };

export function createProductRouter(products: Product[]): Router {
  const router = express.Router();

  router.get('/', (req, res) => {
    let filtered = [...products];
    // Query values can be arrays (?a=1&a=2) or objects — narrow to string first
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const maxPrice = typeof req.query.maxPrice === 'string' ? req.query.maxPrice : undefined;

    if (category) {
      filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (maxPrice) {
      const max = parseFloat(maxPrice);
      if (!isNaN(max)) {
        filtered = filtered.filter((p) => p.price <= max);
      }
    }

    res.json(filtered);
  });

  router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID' });
    }

    const product = products.find((p) => p.id === id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  });

  return router;
}
