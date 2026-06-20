import {EventEmitter} from 'events';

const myEmitter = new EventEmitter();

function greetHandler(name){
    console.log(`hello ${name}`);

}
function goodbyeHandler(name){
    console.log(`goodbye ${name}`);       
}

myEmitter.on('greet', greetHandler);
myEmitter.on('goodbye', goodbyeHandler);

//emit events
myEmitter.emit('greet','john');
myEmitter.emit('goodbye','jane');

myEmitter.on('error', (err) => {
    console.error('An error occurred:', err);
});

//simulate the error 
myEmitter.emit('error', new Error('Something went wrong'));