// Goal: receive a text from the parent, "process" it (uppercase), then send it back.

// Listen for a message from the parent process:
process.on("message", (text) => {
    // Simulate a tiny bit of work (1 second), line "processing". Basically delays 1 second
    setTimeout(() => {
        const result = text.toUpperCase();

        // Send he result back to the parent over IPC
        // Also include this child's PID to show it's a separate OS process, babagsak sya sa text
        process.send({ pid: process.pid, result });
        
        // Exit cleanly
        process.exit(0);
    }, 1000);
});