import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth";
import { firebaseAuth } from "./firebase";

export async function signIn(email: string, password: string): Promise<void> {
  await signInWithEmailAndPassword(firebaseAuth(), email, password);
}

export function signOut(): Promise<void> {
  return firebaseSignOut(firebaseAuth());
}

export function onAuthChange(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(firebaseAuth(), callback);
}

export async function getIdToken(): Promise<string> {
  const user = firebaseAuth().currentUser;
  if (!user) throw new Error("Not signed in");
  return user.getIdToken();
}
