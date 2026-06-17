import fs from 'fs/promises';
//readfile()-callback function

//

//readfilesync()-synchronous method

//readfile-promises method

/*fs.readFile('test.txt','utf-8')
.then((data)=>{
    console.log(data);
})
.catch((err)=>{
    console.log(err);
})*/

//read file async-await method

const readFile=async ()=>{
    try{
        const data=await fs.readFile('test.txt','utf-8');
        console.log(data);
    } catch (err) {
        console.log(err);
    }
};
readFile();

//write file

const writeFile=async ()=>{
    try{
        await fs.writeFile('test.txt','Hello World');
        console.log('File written successfully');
    } catch (err) {
        console.log(err);
    }
};
writeFile();

//appendfile()
const appendFile=async ()=>{
    try{
        await fs.appendFile('test.txt','\nHello World');
        console.log('File appended successfully');
    } catch (err) {
        console.log(err);
    }
};
appendFile();