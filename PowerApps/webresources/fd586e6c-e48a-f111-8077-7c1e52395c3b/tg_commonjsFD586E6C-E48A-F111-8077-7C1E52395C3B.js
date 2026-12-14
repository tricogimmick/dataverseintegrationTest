console.log("Common.js loaded");
var MyLib = MyLib || {};
if (MyLib.func == undefined) {
    MyLib.func = function() {
        alert("Hello from MyLib!");
    }
    console.log(MyLib);
}
console.log("Common.js end");