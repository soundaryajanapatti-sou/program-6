
const request = require('supertest');
const app = require('./app');

describe('Node.js Application', function () {

  it('should return Hello From DSCE', async function () {
    const res = await request(app).get('/');
    if (res.body.response !== 'Hello From DSCE') {
      throw new Error('Test failed');
    }
  });

  it('should return Hello World', async function () {
    const res = await request(app).get('/will');
    if (res.body.response !== 'Hello World') {
      throw new Error('Test failed');
    }
  });

  it('should return Great!, It works!', async function () {
    const res = await request(app).get('/ready');
    if (res.body.response !== 'Great!, It works!') {
      throw new Error('Test failed');
    }
  });

});
