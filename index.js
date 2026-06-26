//Revise all API call concepts covered on Day 4


const API_URL = "https://jsonplaceholder.typicode.com/posts"
const TOKEN = "your_token_here"

const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${TOKEN}`,
}

async function getPosts() {
    try {
        const response = await fetch(API_URL)
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        const data = await response.json();
        console.log("GET Response");
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}

async function getPost(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`)
        const data = await response.json()
        console.log("GET By ID");
        console.log(data)
    } catch (error) {
        console.log(error);
    }
}

async function getWithQuery(){
    const params = new URLSearchParams({
        userId: 1
    })
    try {
        const response = await fetch(`${API_URL}?${params}`);
        const data = await response.json();
        console.log("GET Query");
        console.log(data)
    } catch (error) {
        console.log(error);
    }
}

async function createPost() {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers,
            body: JSON.stringify({
            title: "JavaScript",
            body: "API Tutorial",
            userId: 1
        })
    })

    const data = await response.json();
    console.log("POST");
    console.log(data);
    } catch (error) {
        console.log(error)
    }
}

async function updatePost(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers,
            body: JSON.stringify({
            id,
            title: "Updated Title",
            body: "Updated Body",
            userId: 1
        })
    })
        const data = await response.json()
        console.log("PUT");
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

async function patchPost(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PATCH",
            headers,
            body: JSON.stringify({
            title: "Patched Title"
        })
    })
        const data = await response.json();

        console.log("PATCH");
        console.log(data);

    } catch (error) {

        console.log(error);

    }

}

async function deletePost(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        })
        console.log("DELETE")
        console.log(response.status)
    } catch (error) {
        console.log(error)
    }
}

async function uploadFile(file) {
    const formData = new FormData()
    formData.append("file", file)
try {
    const response = await fetch("YOUR_UPLOAD_URL", {
        method: "POST",
        body: formData
    })
        const data = await response.json()
        console.log("Upload")
        console.log(data)
    } catch (error) {
        console.log(error);
    }
}

async function downloadFile() {
    try {
        const response = await fetch("YOUR_FILE_URL")
        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        window.open(url)
    } catch (error) {
        console.log(error)
    }
}

async function timeoutExample() {
    const controller = new AbortController();
    const timeout = setTimeout(() => {
        controller.abort()
    }, 5000)

try {
    const response = await fetch(API_URL, {
        signal: controller.signal
    })
        clearTimeout(timeout)
        const data = await response.json()
        console.log("Timeout Example")
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

async function parallelCalls() {

try {
    const [posts, comments] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then(res => res.json()),
    fetch("https://jsonplaceholder.typicode.com/comments")
    .then(res => res.json())
    ])
    console.log("Parallel")
    console.log(posts)
    console.log(comments)
    } catch (error) {
        console.log(error)
    }
}

async function sequentialCalls() {

try {
const post = await fetch(`${API_URL}/1`)
    .then(res => res.json())
    const comments = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`)
    .then(res => res.json())
    console.log("Sequential")
    console.log(post)
    console.log(comments)
    } catch (error) {
        console.log(error)
    }
}

async function fetchRetry(url, retries = 3) {

try {
    const response = await fetch(url)
    if (!response.ok)
        throw new Error("Failed")
        return await response.json()
    } catch (error) {
    if (retries === 0)
        throw error
        console.log("Retrying...")
        return fetchRetry(url, retries - 1)
    }
}

async function main() {
    await getPosts()
    await getPost(1)
    await getWithQuery()
    await createPost()
    await updatePost(1)
    await patchPost(1);
    await deletePost(1);
    await timeoutExample();
    await parallelCalls()
    await sequentialCalls()
    const retryData = await fetchRetry(API_URL)
    console.log("Retry Success")
    console.log(retryData)
}
main();