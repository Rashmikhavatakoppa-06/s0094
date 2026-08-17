const http=require("http")
const fs=require("fs");
const server=http.createServer((req,res)=>{
   
    if(req.method=="GET" && req.url=="/"){
        fs.readFile("index.html",(error,content)=>{
            res.writeHead(200,{"content-type":"text/html"});
            res.end(content)
        });
    } 
    else if(req.method=="GET" && req.url=="/about"){
        fs.readFile("about.html",(error,content)=>{
            res.writeHead(200,{"content-type":"text/html"});
            res.end(content);
        
        });
    } 
    else if(req.method=="GET" && req.url=="/courses"){     
        fs.readFile("course.html",(error,content)=>{
            res.writeHead(200,{"content-type":"text/html"});
            res.end(content);
            
        });
    }
     else if(req.method=="GET" && req.url=="/contacts"){     
        fs.readFile("contact.html",(error,content)=>{
            res.writeHead(200,{"content-type":"text/html"});
            res.end(content);
        
        });
    }
    else if(req.method=="POST" && req.url=="/contacts"){
        let body=``;
        req.on("data",(chunk)=>{
            body=body+chunk
        });
    req.on("end",()=>{
        let data=new URLSearchParams(body)
        console.log("name:",data.get("name"))
        console.log("contactno",data.get("contactno"))
        res.writeHead(200,{"content-type":"text/html"})
        res.end("<h1>your information received</h1>");
    })
}

    else{
        res.writeHead(404,{"content-type":"text/html"});
        res.end("404 page not found")
    }
})
server.listen(3000,()=>{console.log("server started")});