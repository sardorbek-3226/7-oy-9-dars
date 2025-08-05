import { useState } from "react";
import { useDispatch } from "react-redux";
import { auth, db } from "../firebase/config";
import { signOut } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { logOut } from "../app/features/userSlice";

export const useLogout = () => {
  const [isPending, setIsPending] = useState(false);
  const dispatch = useDispatch();

  const logout = async () => {
  setIsPending(true);
  try {
    const user = auth.currentUser;
    if (user) {
      await updateDoc(doc(db, "users", user.uid), {
        online: false,
      });
    }

    await signOut(auth);
    dispatch(logOut());
    toast.success(`See you!`);
  } catch (error) {
    toast.error(error.message);
  } finally {
    setIsPending(false);
  }
};


  return { logout, isPending };
};
