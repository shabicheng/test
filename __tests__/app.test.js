const request = require('supertest');
const app = require('../index');

describe('Express App', () => {
  describe('GET /', () => {
    it('should return 200 status code', async () => {
      const res = await request(app).get('/');
      expect(res.statusCode).toBe(200);
    });

    it('should return HTML content', async () => {
      const res = await request(app).get('/');
      expect(res.headers['content-type']).toMatch(/html/);
    });

    it('should contain the page title', async () => {
      const res = await request(app).get('/');
      expect(res.text).toContain('Haikus for Mona');
    });

    it('should render haiku content', async () => {
      const res = await request(app).get('/');
      expect(res.text).toContain('rain in seattle');
    });

    it('should render haiku images', async () => {
      const res = await request(app).get('/');
      expect(res.text).toContain('puddle_jumper_octodex.jpg');
    });

    it('should render all haikus', async () => {
      const haikus = require('../haikus.json');
      const res = await request(app).get('/');
      haikus.forEach(haiku => {
        expect(res.text).toContain(haiku.image);
      });
    });
  });

  describe('GET /nonexistent', () => {
    it('should return 404 for unknown routes', async () => {
      const res = await request(app).get('/nonexistent');
      expect(res.statusCode).toBe(404);
    });
  });

  describe('Static files', () => {
    it('should serve CSS file', async () => {
      const res = await request(app).get('/css/main.css');
      expect(res.statusCode).toBe(200);
      expect(res.headers['content-type']).toMatch(/css/);
    });

    it('should serve image files', async () => {
      const res = await request(app).get('/images/Robotocat.jpeg');
      expect(res.statusCode).toBe(200);
      expect(res.headers['content-type']).toMatch(/image/);
    });
  });

  describe('App configuration', () => {
    it('should use ejs as view engine', () => {
      expect(app.get('view engine')).toBe('ejs');
    });

    it('should default to port 3000', () => {
      const port = process.env.PORT || 3000;
      expect(port).toBe(3000);
    });
  });
});
