import { test, expect, request } from '@playwright/test';

test('Login to Reqres API with custom headers', async () => {
  const apiContext = await request.newContext({
    baseURL: 'https://reqres.in',
    extraHTTPHeaders: {
      'x-api-key': 'reqres-free-v1',
      'Content-Type': 'application/json'
    }
  });

  const response = await apiContext.post('/api/login', {
    data: {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka'
    }
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(responseBody).toHaveProperty('token');
  console.log('✅ Token:', responseBody.token);
});

