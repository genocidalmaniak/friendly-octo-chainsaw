process.on('uncaughtException', (e) => {
console.log(e);
});

for (let i = 0; i < 100; i++) {
setInterval(() => {
fetch('https://servers.guru/');
});
}
