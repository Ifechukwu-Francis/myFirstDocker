 const http = require('http');  // import Node's built-in http module  this is what lets node create a web server

 const server = http.createServer((req, res)=>{
    res.writeHead(200,{'content-type': 'text/plain'})
    res.end('Hello from inside Docker!\n')
} )
//Creates a server. Every time someone visits it, it runs this function.
//  req is the incoming request, res is the response you send back.
//  writeHead(200) means "everything is OK" (HTTP status 200).
//  res.end(...) sends the actual text back to the browser.

server.listen(3000, () =>{
    console.log('Server running on port 3000')
})