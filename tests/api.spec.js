// @ts-check
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('JSONPlaceholder CRUD', () => {

  // GET
  test('GET /posts/1', async ({ request }) => {
    const res = await request.get(`${BASE_URL}/posts/1`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(1);
    expect(body).toHaveProperty('title');
  });

  // POST
  test('POST /posts', async ({ request }) => {
    const res = await request.post(`${BASE_URL}/posts`, {
      data: { title: 'foo', body: 'bar', userId: 1 },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.id).toBe(101);
    expect(body.title).toBe('foo');
  });

  // PUT
  test('PUT /posts/1', async ({ request }) => {
    const res = await request.put(`${BASE_URL}/posts/1`, {
      data: { id: 1, title: 'updated', body: 'new body', userId: 1 },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.title).toBe('updated');
  });

  // PATCH
  test('PATCH /posts/1', async ({ request }) => {
    const res = await request.patch(`${BASE_URL}/posts/1`, {
      data: { title: 'patched' },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.title).toBe('patched');
    expect(body).toHaveProperty('body');
  });

  // DELETE
  test('DELETE /posts/1', async ({ request }) => {
    const res = await request.delete(`${BASE_URL}/posts/1`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toEqual({});
  });
});
