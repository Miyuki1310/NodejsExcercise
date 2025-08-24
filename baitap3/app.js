const {getData} = require('./callapi');

getData('http://jsonplaceholder.typicode.com/posts/1')
    .then(data => console.log(data))
    .catch(err => console.error(err));

const run = async() => {
    try {
        const data = await getData('http://jsonplaceholder.typicode.com/posts/1');
        console.log(data);
    } catch (err) {
        console.error(err);
    }
}
run();