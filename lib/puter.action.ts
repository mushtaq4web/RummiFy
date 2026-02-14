import puter from "@heyputer/puter.js";

export const signIN = async () => await puter.auth.signIn();
export const singOut =  () =>  puter.auth.signOut();

export const getCurrentUser = () => {
    try{
        return puter.auth.getUser();
    } catch { 
        return null;
    }
}