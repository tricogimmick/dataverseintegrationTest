console.log("ts_test.js loaded");
var MyLib = MyLib || {};
function TestFunc() {
    debugger;
    if (MyLib?.func) {
        MyLib.func();
    } else {
        alert("MyLib.func is not defined.");
    }
}

