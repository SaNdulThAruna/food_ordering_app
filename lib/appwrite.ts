import {Account, Avatars, Client, Databases, ID, Query,Storage} from "react-native-appwrite";
import {CreateUserParams, GetMenuParams, SignInParams} from "@/type";

export const appwriteConfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
    platform: "com.athena.foodordering",
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
    databaseId: '68a0bb87002f2676df5b',
    bucketId:'68c0742f000d24b35986',
    userCollectionId: '68a0bbc10025c0ec33cf',
    categoriesCollectionId:'68c06ec00020dd8f9c23',
    menuCollectionId:'68c06f39000e3c371652',
    customizationsCollectionId:'68c071740006a7e0710c',
    menuCustomizationCollectionId:'68c0728600122bed777e'
}

export const client = new Client();
client
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId)
    .setPlatform(appwriteConfig.platform)

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
const avatars = new Avatars(client);

export const createUser = async ({name, email, password}: CreateUserParams) => {
    try {
        const newAccount = await account.create(ID.unique(), email, password, name);

        if (!newAccount) throw new Error;

        await signIn({email, password});

        const avatarUrl = avatars.getInitialsURL(name);

        return await databases.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            ID.unique(),
            {
                name,
                email,
                accountId: newAccount.$id,
                avatar: avatarUrl
            }
        );

    } catch (err) {
        throw new Error(err as string);
    }
}

export const signIn = async ({email, password}: SignInParams) => {
    try {

        const session = await account.createEmailPasswordSession(email, password);


    } catch (error) {
        throw new Error(error as string);
    }
}

export const getCurrentUser = async () => {
    try {
        const currentAccount = await account.get();
        if (!currentAccount) throw new Error;

        const currentUser = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            [Query.equal('accountId', currentAccount.$id)]
        )

        if (!currentUser) throw new Error;

        return currentUser.documents[0];
    }catch (error) {
        throw new Error(error as string);
    }
}

export const getMenu = async ({category,query}:GetMenuParams) => {
    try{
        const queries:string[] = [];
        if (category) queries.push(Query.equal('categories', category));
        if (query) queries.push(Query.search('name', query));

        const menus = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.menuCollectionId,
            queries
        )

        return menus.documents;
    }catch (error) {
        throw new Error(error as string);
    }
}

export const getCategories = async () => {
    try{

        const categories = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.categoriesCollectionId,
        )

        return categories.documents;
    }catch (error) {
        throw new Error(error as string);
    }
}