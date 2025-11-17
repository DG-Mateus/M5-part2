function fakeRequest(url, callback) {
    setTimeout(() => {
        callback(null, 'OK');
    }, 1000);
}


fakeRequest('http://example.com', (err, data) => console.log(data)); 