async function fetchData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();

        // Log the first 5 items to the console
        console.log(data.slice(0, 5));
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

fetchData();