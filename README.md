# Fruits and Cards API

Requires Node.js 18 or newer. No packages need to be installed.

## Run

From this folder, run `npm start`. The default port is 3000.
To change it in PowerShell, run `$env:PORT = "4000"; npm start`.

## GET endpoints

| URL | Response |
| --- | --- |
| http://localhost:3000/api/fruits | JSON array of fruits |
| http://localhost:3000/api/cards | JSON array of card models |

Edit the arrays in server.js to change the static data.

## Tests

Run `npm test`.
"# node-api" 
