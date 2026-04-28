import bcrypt from "bcrypt";
import { UserMaster } from "./userMaster.model";

// CREATE USER
export const createUserMasterService = async (
  name: string,
  phone: string,
  password: string,
  role: string
) => {
  const existingUser = await UserMaster.findOne({
    phone,
    is_deleted: false,
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await UserMaster.create({
    name,
    contactNumber: phone,
    password: hashedPassword,
    original_password: password,
    role,
    is_signup: true,
    is_deleted: false,
  });

  return user;
};

// GET ALL USERS
export const getUserMasterService = async () => {
  return await UserMaster.find({ is_deleted: false }).sort({
    createdAt: -1,
  });
};

// UPDATE USER
export const updateUserMasterService = async (
  id: string,
  name: string,
  phone: string,
  role: string
) => {
  return await UserMaster.findByIdAndUpdate(
    id,
    { name, contactno: phone, role },
    { new: true }
  );
};

// SOFT DELETE USER
export const deleteUserMasterService = async (id: string) => {
  return await UserMaster.findByIdAndUpdate(
    id,
    { is_deleted: true },
    { new: true }
  );
};