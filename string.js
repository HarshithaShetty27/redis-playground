const client = require("./client");

async function init() {
    // await client.set("msg:1", "Hello World! from NodeJs...");
    // await client.expire("user:3", 10);
    const res = await client.get("msg:1");
    console.log("result->", res);
}

init();