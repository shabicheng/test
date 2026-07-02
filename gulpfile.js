const gulp = require('gulp');
const imagemin = require('gulp-imagemin');

exports.default = () => (
	gulp.src('./raw_images/*')
		.pipe(imagemin())
		.on('error', (err) => {
			console.error('imagemin error:', err.message);
			this.emit('end');
		})
		.pipe(gulp.dest('./public/images'))
		.on('error', (err) => {
			console.error('gulp.dest error:', err.message);
		})
);