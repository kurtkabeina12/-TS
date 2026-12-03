abstract class Logger{
    abstract log(msg: string):void;
    
    printDate():void{
        this.log(new Date().toISOString());
    }

}

class MyLogger extends Logger{
    logWithDate(msg: string):void{
        this.printDate();
        this.log(msg);
    }

    log(msg: string): void {
        console.log(msg);
    }
}

