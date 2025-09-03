import { test, expect, request } from '@playwright/test';


test('Invalid login should return 400', async () => {
  const apiContext = await request.newContext();
  
  const response = await apiContext.post('https://reqres.in/api/login', {
    data: {
      email: 'eve.holt@reqres.in',
      // No password sent
    },
  });

  expect(response.status()).toBe(400);
  const body = await response.json();
  expect(body.error).toBe('Missing password');
});
