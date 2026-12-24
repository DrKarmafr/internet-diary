function status(code) {
    if (code === 200) {
        return "Successful request";
    }
    if (code === 301) {
        return "Moved permanently";
    }
    if (code === 401) {
        return "Authentication required";
    }
    if (code === 403) {
        return "Access denied";
    }
    if (code === 404) {
        return "Not found";
    }

    return "Unknown status code";
}

console.log("Proton: " + status(200));
console.log("Google: " + status(301));
console.log("YouTube: " + status(301));
console.log("ChatGPT: " + status(200));
console.log("Saarathi Academy: " + status(200));

console.log(status(999));