// solution.ts
import request from 'supertest';
import type { Response } from 'supertest';
import type { Express } from 'express';

export async function testGetAllItems(app: Express): Promise<Response> {
  return request(app).get('/items');
}

export async function testCreateItem(app: Express, itemData: object): Promise<Response> {
  return request(app).post('/items').send(itemData);
}

export async function testItemNotFound(app: Express, id: number | string): Promise<Response> {
  return request(app).get('/items/' + id);
}
