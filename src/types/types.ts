
export interface User {
    name: {
        title: string;
        first: string;
        last: string;
    },
    location: {
        street: {
            number: number,
            name: string;
        },
        city: string;
        state: string;
        country: string;
        postcode: string;
    },
    email: string;
    login: {
        uuid: string;
    },
    phone: string;
}

export interface UsersResults {
    results: User[];
}
