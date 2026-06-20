import url from 'url';

const urlString = 'http://localhost:3000/users?id=1&name=John';

const urlObj = url.parse(urlString, true);
console.log(urlObj);
console.log(url.format(urlObj));
console.log(url.fileURLToPath(import.meta.url));
const params=new URLSearchParams(urlObj.search);
console.log(params.get('id'));
console.log(params.get('name'));