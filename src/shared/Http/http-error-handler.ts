import { AxiosError } from 'axios';

interface ErrorHandler {
    readonly message: string;
    readonly error: AxiosError;
    logError(): void;
    getError(): AxiosError;
}

class HttpErrorHandler implements ErrorHandler {
    public readonly message: string;
    public readonly error: AxiosError;

    constructor(error: AxiosError) {
        this.error = error;
        const statusCode = error.response ? error.response.status : null;

        switch (statusCode) {
            case 401:
                this.message = 'Acess Denied: Please Login.';
                break;
            case 404:
                this.message = 'The requested resource does not exist.';
                break;
            default:
                this.message = 'An error has orrurred and the request was not completed';
        }
    }

    public getError(): AxiosError {
        return this.error;
    }

    public logError(): void {
        console.log(this.error); // TODO: Add to Redux state and trigger error handler
    };
}

export default HttpErrorHandler