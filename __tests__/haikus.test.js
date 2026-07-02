const haikus = require('../haikus.json');
const fs = require('fs');
const path = require('path');

describe('Haikus Data', () => {
  it('should be a non-empty array', () => {
    expect(Array.isArray(haikus)).toBe(true);
    expect(haikus.length).toBeGreaterThan(0);
  });

  it('should contain exactly 5 haikus', () => {
    expect(haikus).toHaveLength(5);
  });

  describe('each haiku', () => {
    it('should have a text property', () => {
      haikus.forEach(haiku => {
        expect(haiku).toHaveProperty('text');
        expect(typeof haiku.text).toBe('string');
        expect(haiku.text.length).toBeGreaterThan(0);
      });
    });

    it('should have an image property', () => {
      haikus.forEach(haiku => {
        expect(haiku).toHaveProperty('image');
        expect(typeof haiku.image).toBe('string');
        expect(haiku.image.length).toBeGreaterThan(0);
      });
    });

    it('should have image files with valid extensions', () => {
      const validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
      haikus.forEach(haiku => {
        const ext = path.extname(haiku.image).toLowerCase();
        expect(validExtensions).toContain(ext);
      });
    });

    it('should reference image files that exist in public/images', () => {
      const imagesDir = path.join(__dirname, '..', 'public', 'images');
      haikus.forEach(haiku => {
        const imagePath = path.join(imagesDir, haiku.image);
        expect(fs.existsSync(imagePath)).toBe(true);
      });
    });

    it('should have haiku text in proper format (contains newlines)', () => {
      haikus.forEach(haiku => {
        expect(haiku.text).toContain('\n');
        const lines = haiku.text.split('\n');
        expect(lines.length).toBe(3);
      });
    });

    it('should have non-empty lines in each haiku', () => {
      haikus.forEach(haiku => {
        const lines = haiku.text.split('\n');
        lines.forEach(line => {
          expect(line.trim().length).toBeGreaterThan(0);
        });
      });
    });
  });
});
