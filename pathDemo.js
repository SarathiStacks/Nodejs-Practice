import path from 'path';
import url from 'url';

const filePath = './dir1/dir2/test.txt';
console.log(path.basename(filePath)); //test.txt
console.log(path.dirname(filePath)); //./dir1/dir2
console.log(path.extname(filePath)); //.txt'
console.log(path.parse(filePath)); //{ root: '', dir: './dir1/dir2', base: 'test.txt', ext: '.txt', name: 'test' }
console.log(path.join('dir1','dir2','test.txt')); //dir1/dir2/test.txt

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log(__filename); //C:\Users\Dell\Desktop\Nodejs\pathDemo.js
console.log(__dirname); //C:\Users\Dell\Desktop\Nodejs

//join()
const filePath2=path.join(__dirname,'dir1','dir2','test.txt');
console.log(filePath2); //C:\Users\Dell\Desktop\Nodejs\dir1\dir2\test.txt

//resolve()
const filePath3=path.resolve('dir1','dir2','test.txt');
console.log(filePath3); //C:\Users\Dell\Desktop\Nodejs\dir1\dir2\test.txt