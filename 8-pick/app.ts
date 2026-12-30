const user = {
  name: "Vasiliy",
  age: 8,
  skills: ['typescript', 'javascript']
}

function pickObjectKeys<T, K extends keyof T>(obj: T, objParam: K[]){
    let newObj = {};
    objParam.forEach((item) => {
        newObj[item] = obj[item]
    })
    return newObj;
}

const res = pickObjectKeys(user, ['age', 'skills']);
console.log(res)