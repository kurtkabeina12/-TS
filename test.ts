interface IForm {
    name: string;
    password: string;
}

const form: IForm = {
    name: 'Вася',
    password: '123'
}

type Validation<T> = {
    [K in keyof T]: {
        isValid: true;
    }
    |
    {
        isValid: false;
        errorMessage: string;
    }
}