declare module '*.css'


type SignUpType = {
    email: string;
    password: string;
    confirmPassword: string;
    firstname: string;
    lastname: string;
}

type SignInType = {
    email: string;
    password: string;
}