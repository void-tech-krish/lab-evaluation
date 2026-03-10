// Example of ES6 module pattern: named export
export const fetchUsers = () => {
    return [
        { id: 1, name: 'Alice Smith', email: 'alice@example.com', role: 'Admin' },
        { id: 2, name: 'Bob Jones', email: 'bob@example.com', role: 'User' },
        { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Moderator' },
    ];
};
