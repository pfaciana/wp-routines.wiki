const parser = require('parse-php-to-md');

console.time();
parser({
	src: {
		include: ['../wp-routines/src', '.php'],
		exclude: ['vendor',],
		dest: __dirname + '/json',
		encoding: 'utf-8',
		meta: {
			name: "WP Routines",
			description: "WP Routines is an in-browser console for WordPress that displays a command line style output for executed code."
		}
	},
	dest: '.',
	deleteJson: true,
	buildTOC: true,
	buildSidebar: true,
}, function () {
	console.log('Done!');
	console.timeEnd();
});