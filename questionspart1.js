// part1

//question1:event loop scheduling+running callbacks 
//example  fs.readfile(path,{encoding:utf-8})
//console.log(1)
//output 0   then readfile async becase read file take time but print not take 

//question2:libuv is libarary writen by c++ 
//execute async code ,run event loop

//question3:by 3 works 
//1: thread pool :defult contain 4 threads, work to cpu-heavy,blocking work 
//with no os api من الاخر ده بيشتغل للحاجات اللى بتاخد وقت 
//2:OS async I/O :work to network sockts no  threads need 
//3:main thread (event loop) : running all js callbacks+scheduling

//question4:callstack:jsمكان تنفيذ كود 
//event queue: callbacksتستنى فيها ال ,async opreations
//event loop: execute callbacksهل هو فاضى لو اه  callstack بيراقب 

//question5: 
// thread pool :defult contain 4 threads, work to cpu-heavy,blocking work 
//with no os api من الاخر ده بيشتغل للحاجات اللى بتاخد وقت 
//threadpool size by writen in terminal UV_THREADPOOL_SIZE=size

//question6:
//blocking code:stop main thread to finish current opreation(sync)
//un blocking code:node js not witing current opreation finish 
//contine execute other tasks or opreation 
//when opreation finished  its callback handle by event loop
