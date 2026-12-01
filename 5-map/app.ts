class MyMap{
    backet: Record<number, string> = {};
    hash: Record<number, string> = {};
    constructor(backet?: {}, hash?: {}){    
        this.backet = backet ?? {};
        this.hash = hash ?? {};
    }

    set(key: number, value: string){
        return this.backet[key] = value
    }

    get(key: number){
        return this.backet[key]
    }

    delete(key: number){
        delete this.backet[key]
    }
    clear(){
        this.backet = {}
    }
}

const us1 = new MyMap();
const us2 = new MyMap({ 1: 'a' });