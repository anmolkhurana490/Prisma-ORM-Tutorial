import { createUser, findUserByEmail, updateUser, deleteUser } from './auth/auth.repository.js';

async function main() {
    const newUser = await createUser({
        email: "alice1234@gmail.com",
        name: "Alice",
    });
    console.log("New user created:", newUser);

    const foundUser = await findUserByEmail("alice1234@gmail.com");
    console.log("User found:", foundUser);

    const updatedUser = await updateUser(newUser.id, { name: "Alice Smith" });
    console.log("User updated:", updatedUser);

    await deleteUser(newUser.id);
    console.log("User deleted");
}

main()