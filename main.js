//Part 1
//-----

//Q1
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./big.txt')
// const readStream = fs.createReadStream(filePath, { encoding: 'utf-8' })
// readStream.on('data', (chunk)=>{
//     console.log('=================================')
//     console.log({chunk})
//     console.log('=================================')
// })
//==============================================================================

//Q2
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./source.txt')
// const destFile = path.resolve('./dest.txt')
// const readStream = fs.createReadStream(filePath, {encoding: 'utf-8'})
// const writeStream = fs.createWriteStream(destFile)
// readStream.on('data', (chunk)=>{
//     writeStream.write(chunk)
// })
//==============================================================================

//Q3
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./source.txt')
// const {createGzip} = require('node:zlib')
// const destZIPPath = path.resolve('./dest.txt.gz')
// const zip = createGzip()
// const readStream = fs.createReadStream(filePath, {encoding: 'utf-8'})
// const writeZipStream = fs.createWriteStream(destZIPPath)
// readStream.pipe(zip).pipe(writeZipStream)
//==============================================================================

//Part2
//------

//Q1
// const http = require('node:http')
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./data.json')
// const port = 3000

// http.createServer((req, res) => {
//     const { url, method } = req

//     if (url === '/user' && method === "POST") {
//         let data = ''
//         req.on("data", (chunk) => {
//             data += chunk
//         })

//         req.on('end', () => {
//             let newUser = JSON.parse(data)
//             fs.readFile(filePath, { encoding: 'utf-8' }, (error, chunk) => {
//                 if (error) {
//                     console.log({ error })
//                 }
//                 const users = JSON.parse(chunk)
//                 const checkUserExist = users.find(user => {
//                     return user.email === newUser.email
//                 })
//                 if (checkUserExist) {
//                     res.writeHead(400, { 'Content-Type': 'application/json' })
//                     return res.end(JSON.stringify({ error: 'Email already exists' }))
//                 }
//                 users.push(newUser)
//                 fs.writeFile(filePath, JSON.stringify(users, null, 2), (error) => {
//                     if (error) {
//                         console.log(error)
//                     }
//                     res.writeHead(201, { 'Content-Type': 'application/json' })
//                     res.end(JSON.stringify({ message: 'User added successfully' }))
//                 })
//             })

//         })

//     }
// }).listen(port, () => {
//     console.log(`server run at port ... ${port}`)
// })
//==============================================================================

//Q2
// const http = require('node:http')
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./data.json')
// const port = 3000
// http.createServer((req, res) => {
//     const { url, method } = req
//     if (url.startsWith("/user/") && method === "PATCH") {
//         const id = parseInt(url.split("/")[2])
//         if (isNaN(id)) {
//             res.writeHead(400, { 'Content-Type': 'application/json' })
//             return res.end(JSON.stringify({ error: 'Invalid ID' }))
//         }
//         let data = ''
//         req.on("data", (chunk) => {
//             data += chunk
//         })
//         req.on('end', () => {
//             let updateData = JSON.parse(data)
//             fs.readFile(filePath, { encoding: 'utf-8' }, (error, fileData) => {
//                 if (error) {
//                     console.log({ error })
//                 }
//                 const users = JSON.parse(fileData)
         
//                 const userIndex = users.findIndex(user => user.id === id)

//                 if (userIndex === -1) {
//                     res.writeHead(404, { 'Content-Type': 'application/json' })
//                     return res.end(JSON.stringify({ error: 'User id not found' }))
//                 }

//                 users[userIndex] = {
//                     ...users[userIndex],
//                     ...updateData
//                 }

//                 fs.writeFile(filePath, JSON.stringify(users, null, 2), err => {
//                     if (err) {
//                         res.writeHead(500, { 'Content-Type': 'application/json' })
//                         return res.end(JSON.stringify({ error: 'Write failed' }))
//                     }

//                     res.writeHead(200, { 'Content-Type': 'application/json' })
//                     res.end(JSON.stringify({
//                         message: 'User updated successfully',
//                         user: users[userIndex]
//                     }))
//                 })

//             })
//         })
//     }
// }).listen(port, () => [
//             console.log(`Server is running at port::: ${port}`)
//])
//=======================================================================

//Q4
// const http = require('node:http')
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./data.json')
// const port = 3000

// http.createServer((req, res)=>{
//     const {url, method} = req
//     if(url === "/user" && method === "GET"){
//         fs.readFile(filePath, {encoding: 'utf-8'}, (error, data)=>{
//             if(error){
//                  res.writeHead(500, { 'Content-Type': 'application/json' })
//                 return res.end(JSON.stringify({ error: 'Failed to read file' }))
//             }
//             const users = JSON.parse(data)
//             res.writeHead(200, {'content-type':'application/json'})
//             res.end(JSON.stringify(users))
//         })
//     }
// }).listen(port, ()=>{
//     console.log(`Server running successfully at port:: ${port}`)
// })
//=========================================================================

//Q5
//const http = require('node:http')
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./data.json')
// const port = 3000

// http.createServer((req, res)=>{
//     const {url, method} = req
//     if(url.startsWith("/user/") && method === "GET"){
//         const id = parseInt(url.split("/")[2])
//         if (isNaN(id)) {
//             res.writeHead(400, { 'Content-Type': 'application/json' })
//             return res.end(JSON.stringify({ error: 'Invalid ID' }))
//         }

//         fs.readFile(filePath, {encoding: 'utf-8'}, (error, data)=>{
//             if(error){
//                 res.writeHead(500, { 'Content-Type': 'application/json' })
//                 return res.end(JSON.stringify({ error: 'Failed to read file' }))
//             }
//             const users = JSON.parse(data)
//             const user = users.find(user => user.id === id)
//              if (!user) {
//                 res.writeHead(404, { 'Content-Type': 'application/json' })
//                 return res.end(JSON.stringify({ error: 'User id not found' }))
//             }
//              res.writeHead(200, { 'Content-Type': 'application/json' })
//             res.end(JSON.stringify(user))

//         })
//     }
// }).listen(port,()=>{
//     console.log(`Server running successfully at port:: ${port}`)
// })
//================================================================================

//part3
//------

//Q1
/*
The Event Loop is a continuous loop that checks the Call Stack and Event Queue to execute asynchronous callbacks after the current stack is empty.
*/
//================================================================================

//Q2
/*
Libuv is a C/C++ library that manages non-blocking I/O and the thread pool in Node.js.
and it's handles async operations like file or network tasks without blocking the main thread.
*/
//================================================================================

//Q3
/*
Node.js uses Event Loop + Libuv.
*/
//================================================================================

//Q4
/*
Call Stack: Functions currently running 
Event Queue: Callbacks ready to run after the stack is empty
Event Loop: Checks stack & queue and executes callbacks
*/
//================================================================================

//Q5
/*
Thread Pool: a set of threads in Libuv to execute CPU-heavy or async tasks without blocking.
and it handles size by use -> UV_THREADPOOL_SIZE=8 node app.js
*/
//================================================================================

//Q6
/*Blocking Code: stops the Event Loop until the task finishes.
Non-Blocking Code: sends the task to the Event Loop or Thread Pool and executes the callback later without blocking.
*/