const https = require('https');

function request(method, path, data = null) {
    return new Promise((resolve, reject) => {
        const url = `https://acces32-door-default-rtdb.asia-southeast1.firebasedatabase.app/${path}.json`;
        const urlObj = new URL(url);
        const options = {
            method: method,
            hostname: urlObj.hostname,
            path: urlObj.pathname,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => { body += chunk; });
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    body: body
                });
            });
        });

        req.on('error', (err) => { reject(err); });

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

async function run() {
    try {
        console.log("=== WRITING TEST USER ===");
        const writeRes = await request('POST', 'users', { username: 'TESTUSER', password: 'TESTPASSWORD' });
        console.log("Write Status Code:", writeRes.statusCode);
        console.log("Write Body:", writeRes.body);

        console.log("\n=== READING USERS ===");
        const readRes = await request('GET', 'users');
        console.log("Read Status Code:", readRes.statusCode);
        console.log("Read Body:", readRes.body);
    } catch (e) {
        console.error("Error:", e);
    }
}

run();
