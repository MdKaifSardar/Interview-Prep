function throttle(fn, limit) {
    let lastTime = null;
    let savedThis = null;
    let savedArgs = null;
    let coolDown = false;
    function throttledFn (...args) {
        if(!coolDown){
            fn.apply(this, args);
            coolDown = true;
            setTimeout(() => {
                if(savedArgs || savedThis){
                    fn.apply(savedThis, savedArgs);
                }
                coolDown = false;
            }, limit - (Date.now() - lastTime));
        }else{
            savedArgs = args;
            savedThis = this;
        }
    }
    return throttledFn;
}

module.exports = { throttle };
