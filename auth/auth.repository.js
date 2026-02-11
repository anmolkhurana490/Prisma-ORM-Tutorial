import prismaClient from "../config/db.js";

const createUser = async (userData) => {
    try {
        const user = await prismaClient.user.create({ data: userData });
        return user;
    }
    catch (error) {
        console.error("Error creating user:", error);
        throw error;
    }
};

const findUserByEmail = async (email) => {
    try {
        const user = await prismaClient.user.findUnique({ where: { email } });
        return user;
    }
    catch (error) {
        console.error("Error finding user by email:", error);
        throw error;
    }
};

const updateUser = async (userId, updateData) => {
    try {
        const updatedUser = await prismaClient.user.update({
            where: { id: userId },
            data: updateData,
        });
        return updatedUser;
    }
    catch (error) {
        console.error("Error updating user:", error);
        throw error;
    }
};

const deleteUser = async (userId) => {
    try {
        await prismaClient.user.delete({ where: { id: userId } });
    }
    catch (error) {
        console.error("Error deleting user:", error);
        throw error;
    }
};

export { createUser, findUserByEmail, updateUser, deleteUser };