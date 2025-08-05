import { useState } from "react";
import { useDispatch } from "react-redux";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase/config";
import { doc, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { login as _login } from "../app/features/userSlice";

export const useLogin = () => {
  const [isPending, setIsPending] = useState(false);
  const dispatch = useDispatch();

  const login = async (email, password) => {
    setIsPending(true);
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      if (!res.user) throw new Error("Authentication failed");

      // Firestore'ga online statusni yozish
      const userRef = doc(db, "users", res.user.uid);
      await updateDoc(userRef, {
        online: true,
      });

      dispatch(_login(res.user));
      toast.success(`Welcome, ${res.user.displayName}`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsPending(false);
    }
  };

  return { login, isPending };
};
