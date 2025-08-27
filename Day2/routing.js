const server = require('http');

server.createServer((req, res) => {


    if (req.url === '/about') {

        res.write("<h1>this is about page</h1>")
        res.end("");
    }
    else if (req.url === '/home') {
        res.write("<h1>this is home page</h1>");
        res.end("");

    }

    else if(req.url==='/')
    {
        res.write("<h1>this is first page</h1>");

        res.end("");
    }
    else {

        res.write("<h1>this is default page</h1>");

          
        
        // console.log("/n");
        res.end("");
    }

 


}).listen(4000, () => {

    console.log("server started...");
})