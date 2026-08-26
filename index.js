let http = require("http");

let httpServer = http.createServer(
    function(userRequest, serverResponse) {
        console.log( userRequest.url );

        let responseText;
        //if statement for what messages the server will respond to
        if (userRequest.url === '/hi') {
            responseText = 'Hello there.'
        } if (userRequest.url === '/hello') {
            responseText = 'Greetings, Freeman.';
        } if (userRequest.url === '/goodbye') {
            responseText = 'We shall meet again...';
        } else {
            responseText = 'Why are we talking again?';
        }

        serverResponse.writeHead( 200, {
            "Content-Type": "text/plain"
        });

        serverResponse.end( responseText + "\n" );
    }
);


httpServer.listen( 8000, "127.0.0.1" );