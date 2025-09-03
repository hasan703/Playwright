import { test, expect, request } from '@playwright/test';

test.describe('Add New Request Type Scenarios', () => {

  let apiContext;

  test.beforeAll(async ({ playwright }) => {
    apiContext = await request.newContext({
      baseURL: 'https://test.myeschoolhome.com',
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJqdGkiOiI2NkAyQDkwMDAxIiwiaWF0IjoxNzU2MTAyNDYwLCJzdWIiOiJzdWJqZWN0IiwiaXNzIjoiaXNzdWVyIiwiZXhwIjoxNzU2MTA5NjYzLCJ1c2VySWQiOjY2LCJ1c2VyVHlwZSI6Miwic2Vzc2lvbklkIjo5MDAwMSwidGVhY2hlclR5cGUiOjEsImhhc2hJZCI6IjQxYzlmYmQ5MjQyZjkzODEzZDQ2YzY0ZDMwYzVlNDVkZDY2M2FjOTE0MDMxZGUxNjViNDVkMDM4MmQyNzFjYmMiLCJ0YXJnZXQiOiIvIiwicmVtZW1iZXJNZSI6ZmFsc2UsInVzZXJQZXJtaXNzaW9ucyI6Ils0LCA1LCA2LCA3XSIsInVzZXJTZWNvbmRhcnlQZXJtaXNzaW9ucyI6IntcImNhblZpZXdHcmFkZXNcIjp0cnVlLFwiY2FuRWRpdEdyYWRlc1wiOnRydWUsXCJjYW5WaWV3RXhhbXNcIjp0cnVlLFwiY2FuRGVsZXRlTWVzc2FnZXNcIjp0cnVlLFwidmlld0FnZW5kYURpc2FibGVkXCI6ZmFsc2UsXCJlZGl0QWdlbmRhRGlzYWJsZWRcIjpmYWxzZX0iLCJpc1Bob25lIjpmYWxzZSwicmVxdWVzdFNyYyI6IlBPUlRBTCIsInBsYXRmb3JtIjoiRGVza3RvcCJ9.ZgXMOrMtdDt2m9XVESHcdvn0agjXdRrZcWHeegdU25E' // replace token
      }
    });
  });

  const createPayload = (overrides = {}) => ({
    allowedForParents: true,
    allowedForStudents: true,
    allowedForTeachers: true,
    attachmentsId: [],
    description: "Default description",
    enableShowReceivers: false,
    enableTargetUserModification: false,
    extraFields: JSON.stringify([
      {
        guid: "cacf8c79-9933-6a6b-516c-cddac2cbe59b",
        description: "tt",
        type: "shortanswer",
        answer: null,
        isRequired: true,
        isNumeric: true,
        restrictedNumericRange: true,
        min: "5",
        max: "55"
      }
    ]),
    importedAttachmentsId: [],
    isRequestDescriptionRequired: true,
    isRequestTitleRequired: true,
    receiverIdList: [
      { id1: 231, id2: 2, sessionId: 10204 },
      { id1: 226, id2: 2, sessionId: 10204 }
    ],
    removedAttachmentsId: [],
    rightToLeft: false,
    selectedRequestType: 3,
    sendForParents: false,
    sendForStudents: false,
    senderIdList: [],
    title: "Default Title",
   
  });

  test('✅ Scenario 1: Valid request', async () => {
    const response = await apiContext.post('/connect/webservice/manage/requestType/addNewRequestType', {
      data: createPayload({ title: "Valid Request", description: "This is valid" })
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log('Scenario 1 Response:', body);
  });

  test('❌ Scenario 2: Missing title', async () => {
    const response = await apiContext.post('/connect/webservice/manage/requestType/addNewRequestType', {
      data: createPayload({ title: "" })
    });

    expect([400, 422]).toContain(response.status()); // expected error for example for this case without title the server should return 400 or 422 but it returning 200 ok !!!
    const body = await response.json();
    console.log('Scenario 2 Response:', body);
  });

  test('⚠️ Scenario 3: Invalid numeric range', async () => {
    const invalidExtraFields = JSON.stringify([
      {
        guid: "cacf8c79-9933-6a6b-516c-cddac2cbe59b",
        description: "tt",
        type: "shortanswer",
        answer: null,
        isRequired: true,
        isNumeric: true,
        restrictedNumericRange: true,
        min: "t", // invalid min
        max: "50"   // invalid max
      }
    ]);

    const response = await apiContext.post('/connect/webservice/manage/requestType/addNewRequestType', {
      data: createPayload({ extraFields: invalidExtraFields })
    });

    expect([400, 422]).toContain(response.status()); 
    const body = await response.json();
    console.log('Scenario 3 Response:', body);
  });

});
