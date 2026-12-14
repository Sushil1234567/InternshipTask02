const request = require('supertest');
const app = require('../src/app');

describe('DevOps Demo Application', () => {

    test('Homepage should return HTTP 200', async () => {

        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);

        expect(response.text).toContain('My DevOps Demo App');

    });

});
