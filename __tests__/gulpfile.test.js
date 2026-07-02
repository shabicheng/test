const gulp = require('gulp');

describe('Gulpfile Configuration', () => {
  let gulpExports;

  beforeAll(() => {
    gulpExports = require('../gulpfile');
  });

  it('should export a default task', () => {
    expect(gulpExports.default).toBeDefined();
    expect(typeof gulpExports.default).toBe('function');
  });

  it('should have gulp registered as a dependency', () => {
    expect(gulp).toBeDefined();
    expect(gulp.src).toBeDefined();
    expect(gulp.dest).toBeDefined();
  });

  it('default task should return a stream when called', () => {
    const result = gulpExports.default();
    expect(result).toBeDefined();
    expect(typeof result.pipe).toBe('function');
    result.on('end', () => {});
    result.resume();
  });
});
