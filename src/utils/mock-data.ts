export interface User {
    id: string;
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    status: 'active' | 'inactive';
    city: string;
    state: string;
    zip: string;
    genre: string;
    dob: string;
}

export const users: User[] = [
    {
        id: '1',
        username: 'john_doe',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '28352835',
        status: 'active',
        city: 'New Medenine',
        state: 'Tunis',
        zip: '10001',
        genre: 'Mâle',
        dob: '01/01/1970',
    },
    {
        id: '2',
        username: 'jane_smith',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        phone: '58365836',
        status: 'inactive',
        city: 'Los Mahdia',
        state: 'Béja',
        zip: '90001',
        genre: 'Femelle',
        dob: '02/02/1980',
    },
];

