// starter.ts
import request from 'supertest';
import type { Response } from 'supertest';
import type { Express } from 'express';

/**
 * Supertest integration test helpers.
 */
export async function testGetAllItems(app: Express): Promise<Response> {
  // TODO: Use request(app).get('/items') and return response
  throw new Error('Not implemented');
}

export async function testCreateItem(app: Express, itemData: object): Promise<Response> {
  // TODO: Use request(app).post('/items').send(itemData)
  throw new Error('Not implemented');
}

export async function testItemNotFound(app: Express, id: number | string): Promise<Response> {
  // TODO: Use request(app).get('/items/' + id)
  throw new Error('Not implemented');
}
