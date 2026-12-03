class MyNode {
  key: number;
  value: string;
  next: MyNode | null = null;

  constructor(key: number, value: string) {
    this.key = key;
    this.value = value;
  }
}

class MyMap{
    private buckets: (MyNode | null)[] = [];
    private bucketsCount = 16;
   
    constructor() {
    this.buckets = new Array(this.bucketsCount).fill(null);
    }

    private hash(key: number): number {
        return key % this.bucketsCount;
    }

set(key: number, value: string): void {
    const index = this.hash(key);
    const newNode = new MyNode(key, value);

    // Если бакет пустой
    if (this.buckets[index] === null) {
        this.buckets[index] = newNode;
        return;
    }

    // Начинаем с первого узла
    let currentNode = this.buckets[index];

    while (true) {
        // Если ключ уже существует — обновляем значение
        if (currentNode.key === key) {
            currentNode.value = value;
            return;
        }

        if (currentNode.next === null) {
            currentNode.next = newNode;
            return;
        }

        currentNode = currentNode.next;
    }
}

    get(key:number): void | string{
        const index = this.hash(key);
        let currentNode = this.buckets[index];
        
        while(currentNode !== null){
            if(currentNode.key === key){
                return currentNode.value;
            }
            currentNode = currentNode.next;
        }
        return undefined;
    }

delete(key: number): void {
    const index = this.hash(key);

    let currentNode = this.buckets[index];
    let prev: MyNode | null = null;

    while (currentNode !== null) {
        if (currentNode.key === key) {
            if (prev === null) {
                this.buckets[index] = currentNode.next;
            } else {
                prev.next = currentNode.next;
            }

            return;
        }

        prev = currentNode;
        currentNode = currentNode.next;
    }
}

    clear(): void{
        this.buckets = new Array(this.bucketsCount).fill(null);
    }
}

const us1 = new MyMap();