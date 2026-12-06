# Part 1: Node.js Internals

## 1. What is the Node.js Event Loop?
The Event Loop is the mechanism that allows Node.js to handle asynchronous operations without blocking the main JavaScript thread. It checks whether the call stack is free and schedules completed asynchronous callbacks to run.

## 2. What is Libuv and What Role Does It Play in Node.js?
Libuv is a C library used internally by Node.js. It provides the Event Loop, asynchronous I/O support, and a thread pool for operations that cannot be handled directly by the operating system.

## 3. How Does Node.js Handle Asynchronous Operations Under the Hood?
JavaScript runs on the main thread. When an asynchronous operation starts, Node.js delegates it to the operating system or Libuv. Some operations use Libuv's thread pool. When the operation completes, its callback waits in the appropriate queue until the Event Loop schedules it on the call stack.

## 4. Difference Between Call Stack, Event Queue, and Event Loop
- **Call Stack:** Executes JavaScript functions using LIFO order.
- **Event Queue:** Holds callbacks that are ready to run.
- **Event Loop:** Coordinates when ready callbacks can move to the call stack.

## 5. What is the Node.js Thread Pool and How to Set Its Size?
The thread pool is provided by Libuv and is used for some file-system, DNS, crypto, and compression operations. Its default size is 4 threads.

Example:

```bash
UV_THREADPOOL_SIZE=8 node index.js
```

It can also be set before relevant operations start:

```js
process.env.UV_THREADPOOL_SIZE = 8;
```

## 6. How Does Node.js Handle Blocking and Non-Blocking Code?
Blocking code prevents the main JavaScript thread from continuing until the operation finishes. Example: `fs.readFileSync()`.

Non-blocking code starts an operation and allows Node.js to continue doing other work while waiting. Example: `fs.readFile()`.

Node.js performs best when long I/O operations use asynchronous, non-blocking APIs.
